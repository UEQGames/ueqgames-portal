# Cenários originais — prompts finais

Método: ferramenta integrada `image_gen`; geração nova, sem imagens de jogos como referência. Cada cenário foi produzido em uma chamada própria. Os PNGs selecionados foram copiados para `design/sources/` e convertidos em WebP pelo script local. Não houve uso de CLI/API externa com chave do usuário.

## Instrução comum às cinco gerações

Use case: stylized-concept. Asset: ORIGINAL cinematic environment background for UEQGames website, matching a premium immersive illustrated library interface. Highly detailed painterly realistic environment concept art, tactile stone/metal/foliage, sophisticated atmospheric lighting, wide landscape composition 16:10, architectural ornaments framing edges, center moderately dark and uncluttered to support real HTML text panels. No people, no characters, no nudity, no words, no labels, no watermarks, no logos, no interface, no screenshot. This is an original evocative portal illustration, not official game art. Render one complete environment filling the entire frame, no panels or montage.

## DOS1

Classical high fantasy, a monumental ancient stone arch and arcane golden ring opening onto a misty mountain valley, ruined columns framing both sides, moss and ivy, warm candlelight, aged gold, muted emerald and earthy stone.

## DOS2

Dramatic epic dark fantasy, soaring ruined gothic columns, a narrow brilliant magical fissure of red gold above a rugged basalt mountain path, drifting embers and distant storm clouds, deep crimson, black and antique gold. Distinct from a green classical fantasy scene.

## Subverse

Atmospheric space science fiction, inside a monumental empty observation deck of an original spacecraft, a distant ringed blue violet planet and stars beyond the window, angular brushed metal architecture, electric cyan holographic light accents without any lettering or readouts, purple and midnight blue.

## Treasure of Nadia

Tropical archaeological adventure, overgrown ancient stone temple gateway in a lush rainforest, carved geometric motifs and a weathered gold compass medallion, vines and ferns framing the sides, humid amber sun rays, deep green, rich gold and warm natural stone.

## The Genesis Order

Supernatural investigative mystery, rain soaked stone path leading to a mysterious Victorian manor at night, pale moon, hazy violet light through windows, dark branches framing both sides, subtle geometric occult engraving on stone, midnight blue deep forest green and antique gold. Distinct from a jungle temple.

## Arquivos finais

Para cada ID `dos1`, `dos2`, `subverse`, `nadia` e `genesis`:

- `public/assets/art/{id}-scene-1600.webp`
- `public/assets/art/{id}-scene-800.webp`
- `public/assets/art/{id}-poster.webp`
- `public/assets/social/{id}.jpg`

O conjunto mantém a intenção artística da Biblioteca e não afirma reproduzir locais específicos dos jogos.
