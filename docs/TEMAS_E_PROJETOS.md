# Temas e projetos

## Cinco universos

| Projeto | Tema | Direção |
|---|---|---|
| DOS1 EE | `theme-dos1` | Fantasia clássica, vale e ruínas, ouro envelhecido, verde terroso, Cinzel |
| DOS2 DE | `theme-dos2` | Fantasia épica, fenda mágica e brasas, vermelho/preto/ouro, Cinzel Decorative |
| Subverse | `theme-subverse` | Observatório espacial, planeta e iluminação holográfica, azul/roxo/ciano, Nunito Sans |
| Treasure of Nadia | `theme-nadia` | Ruínas tropicais, vegetação e luz âmbar, verde/dourado, Cormorant Garamond |
| The Genesis Order | `theme-genesis` | Mansão noturna, lua e símbolos misteriosos, azul/violeta/ouro antigo, Cinzel |

Cada tema define fundo, pôster, fontes, superfícies, bordas, brilho, sombras, botões, ornamentos e cores do rodapé. A escolha altera a página inteira. O cenário é uma camada fixa independente do conteúdo. As versões de 800 px atendem ao celular; as de 1600 px, ao desktop. Apenas o cenário ativo é solicitado inicialmente; fundos visitados ficam preparados para a transição.

## Artes e origem

Os cenários são ilustrações originais produzidas com o recurso integrado `image_gen`, seguindo os prompts em `design/PROMPTS.md`. Não são capturas dos jogos ou aplicativos e não retratam seus personagens. Não foram redistribuídas imagens comerciais dos jogos, pois a autorização dessas artes não foi comprovada.

Arquivos finais: `public/assets/art/{id}-scene-1600.webp`, `{id}-scene-800.webp`, `{id}-poster.webp`. Os seis cartões sociais ficam em `public/assets/social/`. Os originais selecionados foram copiados para `design/sources/`, fora da pasta pública; o gerador interno também manteve suas cópias originais. `design/generated-assets.json` registra a origem local dos cinco arquivos.

As primeiras composições vetoriais do desenvolvimento estão disponíveis como alternativas gráficas, mas não são os backgrounds da versão final. Os símbolos e a marca UEQ do portal são desenhos vetoriais originais. As licenças das fontes estão em `licenses/`.

## Atualizar um projeto

Edite somente o registro correspondente em `data/projects.json`. Campos principais: `id`, `title`, `edition`, `category`, `status`, `order`, `launch`, `short`, `description`, `features`, `compatibility`, `installation`, `limitations`, `app`, `website`, `repository`, `download`, `release`, `source`, `image`, `background`, `mobileBackground`, `theme` e `color`.

Não declare versões ou cobertura sem documentação. Ao atualizar compatibilidade, confira README, documentação e a release do projeto. A data de consulta desta entrega é 7 de dezembro de 2026; os dados não dependem de uma chamada à API durante a visita.

Genesis: mantenha `status: "LANÇAMENTO"` e `launch: true`. Os campos `repository`, `website`, `download`, `release`, `version`, `compatibility` e `installation` já contêm os destinos e dados reais publicados. Seu botão “Ver Tradução” abre o site da tradução; o catálogo mantém o acesso à apresentação local. O pacote usa a identificação `d6929a46`, publicado na tag `V1.0`. O nome literal do ZIP contém `RC`, mas a conclusão e os testes foram reconfirmados expressamente pelo autor em 7 de dezembro de 2026; a observação de validação pendente na release está desatualizada. Não renomeie o arquivo do link sem conferir a distribuição real.

## Adicionar um sexto projeto

1. Acrescente um registro com ID único, categoria `detonado` ou `traducao`, ordem e informações verificadas.
2. Adicione as artes públicas e um tema `.theme-novo` com os mesmos tokens de `portal.css`.
3. Inclua a regra de seleção `.theme-novo .scene-novo,.scene-novo[data-prepared]` para a imagem e `body.theme-novo .scene-novo` para a opacidade ativa. Em alternativa, derive as regras da mesma convenção dos cinco atuais.
4. Acrescente favicon e imagem social próprios.
5. Execute build e testes. As rotas, sitemap, catálogo, total do carrossel e CTAs são derivados dos dados; não há um limite fixo de cinco na interação.

## Substituir uma imagem

Use arte original/autorizada, mantenha os arquivos separados do texto e gere WebP responsivo. Ajuste os três caminhos no catálogo. Para regenerar as variantes desta entrega, use `npm run assets` com os PNGs selecionados em `design/sources/`. Num clone sem esses PNGs, os WebPs finais já estão prontos e não precisam de regeneração.
