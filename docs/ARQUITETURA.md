# Arquitetura

Este projeto é uma cópia adaptada e independente da implementação final da Biblioteca do Autor disponível em `../site` no ambiente da tarefa. Não é um site novo montado a partir de uma referência visual genérica.

## Reaproveitamento efetivo

- Os quatro módulos `global.css`, `illustrated.css`, `readability.css` e `refinement.css` foram copiados do projeto aprovado. Mantêm geometria, responsividade, foco, botões, painéis, capas/pôsteres, carrossel, ornamentos e a solução do fundo fixo com rodapé no fluxo normal.
- `Ornament.astro`, `Icon.astro` e `Frame.astro` são cópias dos componentes originais. Ornament e Icon são utilizados na interface; Frame fica disponível para extensões.
- O bloco de interação de `Home.astro` foi extraído do arquivo real da Biblioteca e adaptado a cinco projetos: mesmos controles manuais, setas do teclado, gesto horizontal, foco, anúncio acessível, `prefers-reduced-motion`, query persistente e fallback sem JavaScript.
- `Base.astro` preserva a divisão em cenário independente, cabeçalho, conteúdo e rodapé. A marca, os links e o grafo SEO foram adaptados para a UEQGames.
- Astro estático, fontes locais com licenças, wrapper CLI sem telemetria global, verificação do build e workflow Pages seguem a arquitetura original.

`reports/library-baseline.json` registra hashes dos arquivos versionados da Biblioteca antes da cópia. A verificação final registra se houve alteração. O projeto não precisa desse diretório para executar, construir ou publicar.

## Organização

```text
data/projects.json             catálogo configurável e links
src/content/portal.ts          rotas, categorias e funções de assets
src/layouts/Base.astro         cenário global, navegação, SEO e rodapé
src/components/Home.astro      hero manual e duas categorias
src/components/ProjectArt.astro
src/components/ProjectCards.astro
src/components/ProjectActions.astro
src/styles/portal.css          camada de adaptação aos cinco temas
src/pages/projetos/[id].astro  apresentação, compatibilidade e distribuição
public/assets/                somente recursos públicos do portal
scripts/                      geração, build e testes
```

As dependências instaladas nesta entrega são cópias físicas, não symlinks ou junctions para a Biblioteca. Um clone novo instala tudo com `npm ci`. Nenhuma dependência de execução aponta para `../site`.

## Decisões

- Um projeto em destaque, seleção manual e sem autoplay, preservando a Biblioteca aprovada.
- Sem banco de dados, login, administração ou API obrigatória. Os dados estão no build.
- As seis páginas indexáveis existem em HTML: início e cinco apresentações úteis. A 404 é separada e `noindex`.
- Genesis mantém `LANÇAMENTO`. Campos externos nulos não geram âncoras vazias, botões falsos nem destinos inventados.
- Downloads externos não são espelhados. Os leitores são orientados a conferir a compatibilidade no projeto original.
