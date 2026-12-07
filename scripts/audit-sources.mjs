import {readFile,writeFile,mkdir} from 'node:fs/promises';
const projects=JSON.parse(await readFile('data/projects.json','utf8'));await mkdir('reports',{recursive:true});
const urls=new Set(projects.flatMap(p=>[p.repository,p.app,p.website,p.source,p.download,p.release]).filter(Boolean));const result=[];
for(const url of urls){try{const r=await fetch(url,{method:'HEAD',signal:AbortSignal.timeout(20000)});result.push({url,status:r.status,finalURL:r.url.split('?')[0],redirected:r.redirected});}catch(error){result.push({url,error:String(error)});}}
await writeFile('reports/external-links.json',JSON.stringify({checkedAt:new Date().toISOString(),method:'HEAD only; no game/installer was downloaded',results:result},null,2));
for(const p of projects.filter(p=>p.app)){const r=await fetch(p.app);const html=await r.text();console.log(`${p.id}: HTTP ${r.status}; HTML ${html.length} caracteres; termos encontrados: ${['build','conquista','progresso','rota','mapa'].filter(word=>html.toLowerCase().includes(word)).join(', ')}`);}
console.log(`${result.length} links externos verificados; ${result.filter(r=>r.status>=400||r.error).length} limitações de acesso.`);
