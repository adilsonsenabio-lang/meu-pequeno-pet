# Meu Pequeno Pet — spritesheets do Álbum, prévia artística V87

Este pacote contém SOMENTE spritesheets/frames/visualização, sem mudanças no jogo ou no GitHub.

- 19 spritesheets PNG RGBA transparentes separados.
- Todos com quatro quadros, uma linha de 192 × 48 px, células de 48 × 48 px.
- `frames/` contém 76 PNGs individuais (48 × 48).
- `previews/` contém 19 GIFs para inspecionar a animação.
- `manifest.json` define ordem e duração dos frames e mantém os IDs do Álbum.
- `CATALOGO_19_SPRITESHEETS.png` mostra a comparação das sequências.

IMPORTANTE: os assets da V87 são uma versão artística para revisão. O leitor atual do Álbum usa tiras de dez quadros. Estes quatro quadros ainda exigem adaptação de leitor/timing OU exportação compatível antes de integrar. Não substitua `web/album-v73.js` diretamente.

Os arquivos vieram de duas pranchas pixel-art estilizadas geradas para o projeto, com recortes, limpeza de artefatos translúcidos e alinhamento em 48 × 48. Precisam ser aprovados visualmente em 1x e testados no jogo para verificar se os pequenos detalhes ficam legíveis. Não foram implementados novos movimentos por programação: as variações visíveis são as quatro poses desenhadas nas artes de origem.

Identificadores preservados: butterfly, ball, bubbles, kite, drum, car, rattle, book, plush, instrument, flowers, stars, rainbow, snow, gift; novos mini_dragon, axolotl, ghostling, mushroom.
