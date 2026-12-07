
import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {join,relative,extname} from 'node:path';
import {parseHTML} from 'linkedom';
import assert from 'node:assert/strict';
import {site,base} from '../config/site.mjs';

async function walk(dir){
  const out=[];
  for(const e of await readdir(dir,{withFileTypes:true})){
    out.push(...(e.isDirectory()?await walk(join(dir,e.name)):[join(dir,e.name)]));
  }
  return out;
}

const files=await walk('dist');
const projects=JSON.parse(await readFile('data/projects.json','utf8'));

// Os arquivos de verificacao do Google ficam na raiz publica, ao lado de index.html.
// Nao sao paginas editoriais e nao devem passar pela auditoria de SEO do portal.
const googleVerificationPattern=/^google[a-zA-Z0-9_-]+\.html$/;
const isGoogleVerification=file=>googleVerificationPattern.test(relative('dist',file).replaceAll('\\','/'));
const verificationFiles=files.filter(isGoogleVerification);
const html=files.filter(f=>f.endsWith('.html')&&!isGoogleVerification(f));

assert.equal(html.length,projects.length+2,'Quantidade inesperada de paginas HTML do portal');

// Mantem a protecao contra arquivos de distribuicao indevidos.
assert.ok(!files.some(f=>/\.pdf$|\.zip$|\.pak$|payload|FONTES_PRIVADAS/i.test(f)),'Sem livros, instaladores ou arquivos comerciais');

// Nao alteramos os arquivos do Google; apenas confirmamos que estao presentes
// e possuem conteudo. O arquivo verdadeiro deve ser fornecido pelo Search Console.
for(const file of verificationFiles){
  const content=await readFile(file);
  assert.ok(content.length>0,`Arquivo de verificacao vazio: ${file}`);
}

let links=0;
for(const file of html){
  const {document}=parseHTML(await readFile(file,'utf8'));
  const path=base+'/'+relative('dist',file).replaceAll('\\','/').replace(/index\.html$/,'');
  assert.equal(document.querySelectorAll('h1').length,1);
  assert.equal(document.querySelector('link[rel="canonical"]').href,new URL(path,site).href);
  assert.equal(document.documentElement.lang,'pt-BR');
  assert.ok(document.title&&document.querySelector('meta[name="description"]').content);
  const is404=file.endsWith('404.html');
  assert.equal(!!document.querySelector('meta[name="robots"]'),is404);
  if(!is404){
    const graph=JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
    assert.equal(graph['@context'],'https://schema.org');
    assert.ok(graph['@graph'].some(n=>n['@type']==='WebSite'));
  }
  for(const el of document.querySelectorAll('img'))assert.ok(el.hasAttribute('alt'));
  for(const el of document.querySelectorAll('[href],[src]')){
    for(const value of [el.getAttribute('href'),el.getAttribute('src')].filter(Boolean)){
      if(/^(https?:|mailto:|data:|#)/.test(value))continue;
      assert.ok(value.startsWith(base+'/'),value);
      const url=decodeURIComponent(value.split(/[?#]/)[0].slice(base.length));
      const target=join('dist',url);
      assert.ok(files.includes(extname(target)?target:join(target,'index.html')),`${file}: ${value}`);
      links++;
    }
  }
  assert.ok(!document.body.textContent.includes('Francisco Ungaro Neto'),'Identidade editorial adaptada');
}

const sitemap=await readFile('dist/sitemap.xml','utf8');
assert.equal((sitemap.match(/<loc>/g)||[]).length,projects.length+1);
assert.ok(!/404|localhost|\.pdf/.test(sitemap));
assert.ok(sitemap.includes(new URL(base+'/',site).href));
assert.ok((await readFile('dist/sitemap-index.xml','utf8')).includes(new URL(base+'/sitemap.xml',site).href));
assert.equal(projects.find(p=>p.id==='genesis').status,'LANÇAMENTO');
assert.ok(projects.find(p=>p.id==='genesis').download.startsWith('https://github.com/UEQGames/traducao_ptbr_the_genesis_order/releases/download/'));
assert.ok(projects.find(p=>p.id==='genesis').website);

await mkdir('reports',{recursive:true});
await writeFile('reports/build.json',JSON.stringify({
  status:'passed',pages:html.length,googleVerificationFiles:verificationFiles.length,
  links,projects:projects.length,site,base,privateFiles:0
},null,2));
console.log(`Build verificado: ${projects.length} projetos, ${html.length} paginas, ${verificationFiles.length} arquivo(s) de verificacao do Google e ${links} links locais. Sem arquivos privados.`);
