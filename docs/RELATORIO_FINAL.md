# UEQGames — relatório final

Entrega local de 7 de dezembro de 2026. Repositório destinado ao novo portal: **ueqgames-portal**, confirmado pelo autor nesta conversa. Nenhum push, publicação, criação de repositório remoto ou modificação dos cinco projetos originais foi realizado.

## Resultado

Portal Astro independente com cinco universos completos, carrossel manual, fundo fixo, navegação por teclado/toque, duas categorias, cinco páginas de projeto, rodapé integrado, responsividade e SEO para publicação em subdiretório. A consulta essencial funciona sem JavaScript.

Os cinco projetos têm o mesmo espaço no destaque e no catálogo. The Genesis Order aparece como **LANÇAMENTO**, nunca como “Em breve” ou “Em desenvolvimento”. Após o autor informar seu repositório e site publicados, o portal passou a incluir o acesso direto ao site da tradução, ao GitHub e ao pacote real. Sua apresentação local também reúne compatibilidade e instruções verificadas.

## Biblioteca preservada e efetivamente reutilizada

A origem foi o checkout aprovado da Biblioteca, commit `dfa8c77e9936558e0b3ed5a118a0f55c5df8905a`. O componente Home local foi comparado com a versão padrão do repositório público: o blob `09f8869101fd62616416e300e83b0f4c15d0adbf` coincidiu.

Quatro estilos, componentes de ornamentos/ícones, fontes com licenças, geometria da apresentação, padrão de botões, composição do hero, responsividade, fundo fixo e fluxo do rodapé foram copiados. O script do carrossel foi extraído do componente real e adaptado de três livros para cinco projetos. Foram mantidos seleção manual, foco, anúncio acessível, setas, gesto horizontal e persistência na URL.

A verificação final por SHA-256 confirmou **181 arquivos versionados idênticos** na Biblioteca. Seu repositório continuou com `git status` limpo. Os demais repositórios foram apenas consultados por ferramentas GET; a auditoria de links usou HEAD e GET, sem baixar instaladores ou modificar conteúdo.

Evidências: `reports/library-baseline.json` e `reports/library-integrity.json`. A Biblioteca não é dependência de execução ou build do portal. As dependências locais são cópias físicas; uma nova instalação usa `npm ci`.

## Comparação visual

As duas aplicações foram abertas em servidores locais separados, com viewports de **1440×1000** e **390×844**. As capturas foram inspecionadas visualmente, incluindo os cinco temas do portal, páginas de projeto e versão móvel. Não se tratou somente de revisão de código.

![Biblioteca e portal no mesmo viewport](comparacao-desktop.png)

Arquivos completos: `reports/screenshots/library-1440.png`, `library-390.png`, `portal-comparison-390.png` e `portal-{id}-{largura}.png`.

### Diferenças necessárias

- Marca do autor e seletor de idioma foram substituídos por UEQGames e navegação para Detonados, Traduções, Projetos e GitHub; o novo portal é PT-BR.
- Capas de livros foram adaptadas para pôsteres gráficos de cada universo. As artes são originais, não capturas dos aplicativos ou artes oficiais dos jogos.
- Sinopse/compra/amostras viraram apresentação, recursos verificados, compatibilidade, instruções e distribuição. Não há carrinho, preço ou venda de livros.
- O catálogo mantém os materiais, tipografia e molduras da Biblioteca, agora organizado em duas categorias com cinco projetos.
- O carrossel ganhou empilhamento em grid para reservar a altura do maior conteúdo. Slides inativos ficam invisíveis, `inert` e com `aria-hidden`; controles e foco mantêm o comportamento original. Isso evita saltos de altura sem usar rodapé absoluto ou alturas do documento artificiais.
- Cores, títulos, sombras, ornamentos, botões, superfícies e rodapé acompanham o universo selecionado, além da imagem de fundo.

## Conteúdo verificado

| Projeto | Fonte e conclusão |
|---|---|
| DOS1 EE | README e aplicativo publicado: rotas, objetivos, builds, conquistas, mapas, busca, Modo Rota e progresso local com exportação/importação. Não foram inventadas coordenadas ou consequências não confirmadas. |
| DOS2 DE | README e aplicativo: 192 etapas e 97 conquistas documentadas, objetivos, rotas, builds, mapas, acompanhamento e exportação/importação de progresso. |
| Subverse | README, compatibilidade e release `v2.1.0`: pacote 2.1 FINAL para Windows, testado na edição GOG; instalação `.pak`, resíduos pequenos e limitações de caixas de texto informados. |
| Treasure of Nadia | README, compatibilidade e release `v1.0.0`: patches delta, verificação SHA-256, backup, rollback e desinstalação; compatibilidade por hashes, sem promessa de suporte universal. |
| The Genesis Order | README, site e release V1.0 verificados após publicação: pacote d6929a46 para Windows, diálogos/interface/tutoriais e 39 imagens traduzidas; patches delta para 297 arquivos, SHA-256, backup e restauração. O autor confirmou tradução concluída e testada e esclareceu que a nota antiga de validação pendente na release está desatualizada. |

READMEs e seus identificadores: `docs/FONTES.json`. `reports/external-links.json` registra os destinos externos, incluindo os cinco links publicados de Genesis (site, repositório, README, release e download), consultados sem baixar os binários. Os dois detonados e o site de Genesis também responderam HTTP 200.

## Testes executados

| Verificação | Resultado |
|---|---|
| Build de produção | Aprovado: 7 páginas HTML, 5 projetos, 197 referências locais |
| Conteúdo privado/comercial | Nenhum PDF, ZIP, PAK ou instalador no build |
| Carrossel | Cinco temas, CTAs sincronizados, estado após recarregar e ausência de autoplay |
| Teclado e toque | Setas, Enter, foco e gesto horizontal aprovados |
| Responsividade | 320, 390, 768, 1024 e 1440 px sem corte horizontal |
| Fundo e rodapé | Cenário imóvel durante a rolagem; sem vazio adicional após rodapé |
| Acessibilidade automatizada | Sem violações detectadas no escopo axe/WCAG testado para os cinco temas e páginas em desktop/celular |
| JavaScript desabilitado | Cinco destaques e links essenciais acessíveis; controles inativos ocultos |
| Movimento reduzido | Transições desativadas conforme preferência |
| Navegadores | Edge, Chrome e Firefox aprovados |
| Console e recursos | Sem erro de JavaScript nem recurso local ausente |
| SEO/HTTP | Seis URLs indexáveis 200, canonical próprio sem query, títulos/descrições únicos, hierarquia, lang, JSON-LD, imagens sociais, índice e sitemap; URL inexistente responde 404 com noindex |
| Preservação da Biblioteca | 181 arquivos idênticos por SHA-256 |

O Firefox exigiu permissão para inicializar seu perfil temporário no ambiente restrito da tarefa; após isso, a bateria final passou também nesse navegador. As primeiras tentativas de inicialização não foram tratadas como aprovação. Os testes de celular são viewports e gestos simulados, não um laboratório de dispositivos físicos. Os testes automatizados de acessibilidade não substituem uma avaliação humana completa.

Relatórios finais: `reports/build.json`, `browser.json`, `seo.json`, `external-links.json` e `library-integrity.json`.

## SEO e distribuição

Destino preparado: `https://ueqgames.github.io/ueqgames-portal/`. Sitemaps gerados automaticamente: `sitemap-index.xml` e `sitemap.xml`. O índice contém o urlset com início e cinco apresentações; 404, parâmetros e arquivos não fazem parte dele.

O workflow é independente, usa Node 24, `npm ci`, configuração Pages, build/verificação e publica somente `dist`. Está preparado para o fluxo GitHub Desktop + Actions do autor, mas não foi executada uma publicação nesta tarefa.

Consulte `SEO_PUBLICACAO.md` para cadastrar o prefixo exato no Google e Bing e enviar apenas o índice de sitemap. Acesso às contas, comprovação de propriedade, envio dos sitemaps e indexação não foram realizados. Não há garantia de classificação, tráfego ou indexação.

## Limitações e próximos dados necessários

1. The Genesis Order já está integrado aos destinos públicos reais. O arquivo da release ainda tem `RC` no nome, preservado literalmente no download; a tradução concluída e testada foi confirmada pelo autor. Mudanças futuras na release precisam ser refletidas no catálogo.
2. As informações das traduções refletem a documentação consultada nesta entrega. Novas builds dos jogos exigem rechecagem, sem assumir compatibilidade.
3. Os cenários foram gerados como arte original do portal. Não são imagens oficiais nem garantem fidelidade a locais específicos dos jogos. Os prompts finais, o método e os caminhos estão em `design/PROMPTS.md`.
4. Safari/iOS físico e métricas reais de usuários não foram medidos. Não foram adicionados analytics, login ou serviços externos obrigatórios.
5. Publicar somente após a revisão final do autor. Nenhum projeto original precisa ser alterado para que o portal funcione.
