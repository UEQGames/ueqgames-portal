# SEO e publicação

## Endereço confirmado

Repositório reservado para esta entrega: `ueqgames-portal`, confirmado pelo autor durante a implementação. Não foi criado ou alterado nenhum repositório remoto.

Destino preparado: **https://ueqgames.github.io/ueqgames-portal/**.

`config/site.mjs` centraliza a origem e a base. O Actions usa os valores de `actions/configure-pages`, permitindo um domínio próprio no futuro. O modo de desenvolvimento usa localhost na porta 4330 e base `/`.

## GitHub Desktop e Actions

Depois da aprovação final, crie um repositório independente no GitHub Desktop usando **esta pasta** como raiz e o nome `ueqgames-portal`. Não use a pasta `site` da Biblioteca, nem o pacote editorial inteiro. Não inclua `node_modules`, `.playwright-browsers`, `dist`, PNGs de origem ou materiais privados.

Faça commit/push quando desejar publicar. Em Settings → Pages, escolha GitHub Actions como fonte. O workflow `.github/workflows/deploy.yml` instala por lockfile, constrói, verifica os arquivos e envia somente `dist`. Esta tarefa não executou push ou publicação.

## Metadados

- `lang="pt-BR"`, título e descrição próprios por página.
- Canonical absoluto na base correta, sem parâmetros de destaque.
- Open Graph e Twitter Cards com JPEG 1200×630 próprio, favicon e cor de tema.
- WebSite, WebPage/CollectionPage, CreativeWork e BreadcrumbList conforme o conteúdo real. Não são declarados preços, reviews, números de download, avaliações ou vínculos oficiais.
- Links HTML para os cinco projetos, com conteúdo essencial disponível sem JavaScript.
- Sitemap com início e cinco projetos, excluindo 404, query strings e arquivos de distribuição. A 404 tem `noindex,follow`.
- Site monolíngue; não há alternates/hreflang artificiais.

Práticas consultadas: [Google Search Essentials](https://developers.google.com/search/docs/essentials) e [Astro no GitHub Pages](https://docs.astro.build/en/guides/deploy/github/). A infraestrutura não garante indexação; a decisão é dos buscadores.

## Google e Bing

Depois de publicar e conferir HTTP 200, cadastre a propriedade **https://ueqgames.github.io/ueqgames-portal/** no Google Search Console (Prefixo do URL) e no Bing Webmaster Tools.

Envie somente o índice: **https://ueqgames.github.io/ueqgames-portal/sitemap-index.xml**. Ele aponta para **https://ueqgames.github.io/ueqgames-portal/sitemap.xml**.

A verificação de propriedade, envio e inspeção de URLs exigem acesso às contas do autor. Não foram executados nesta entrega. Caso seja fornecido arquivo de verificação real, coloque-o em `public/` e publique conforme as instruções do buscador; não invente códigos.

O `robots.txt` do projeto informa seu sitemap sem regras globais de bloqueio. O arquivo efetivamente consultado por buscadores fica na raiz `https://ueqgames.github.io/robots.txt`, compartilhada com outros projetos. Nenhum arquivo dessa raiz foi modificado. Verifique as regras existentes antes de qualquer alteração; o cadastro direto do sitemap não exige modificar outros sites.

## Testes

```powershell
npm run build
node scripts/serve-static.mjs
```

Em outro terminal:

```powershell
npm run test:browser
```

O teste de comparação usa ainda um servidor somente de leitura da Biblioteca em `http://127.0.0.1:4331/`. Para uma cópia distribuída sem o projeto original, essa comparação é opcional; os testes do portal precisam apenas de sua própria prévia. Firefox de teste pode ser instalado localmente com `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers` e `npx playwright install firefox`. O teste usa também Edge e Chrome instalados.
