# Agents.md — Álbum Meu Pequeno Pet, pacote artístico V87

Este pacote é exclusivamente de arte. Não contém mudanças de mecânicas, HTML/CSS/JS do jogo ou commits no GitHub.

## Padrão aprovado e exportação
- Pixel art chibi retrô estilizado: silhuetas nítidas, contornos escuros, cores suaves, expressões fáceis de ler e detalhes sem ruído.
- Cada item do Álbum fica em um PNG RGBA separado com 4 frames de 48×48 em uma linha, total 192×48 px.
- Fundo totalmente transparente, pixels de alpha 0 ou 255. Sem fundo branco ou halos semitransparentes.
- `spritesheets/` fornece os 19 PNGs; `frames/` fornece os PNGs separados; `previews/` fornece prévias GIF; `manifest.json` traz nomes, IDs e tempos por quadro.
- Preservar IDs atuais: butterfly, ball, bubbles, kite, drum, car, rattle, book, plush, instrument, flowers, stars, rainbow, snow, gift.
- Novos IDs: mini_dragon, axolotl, ghostling, mushroom.

## Integração futura — NÃO executar ainda
- O Álbum atual usa um leitor de spritesheets com 10 células em linha. Não substituir os arquivos antigos pelas tiras de 4 quadros sem adaptar o leitor e o CSS.
- Preservar o comportamento de pegar no Álbum, arrastar e soltar no mundo, animações, reação do PET e `save.decorations[].kind`; não alterar o formato dos saves existentes.
- Antes de integrar, conferir o tamanho visual dos desenhos em 48 px, o loop 4→1, o comportamento em telas 320/390/430, a persistência e as interações.
- Os arquivos são uma proposta artística revisada tecnicamente, não declaração de aprovação visual final do usuário.
