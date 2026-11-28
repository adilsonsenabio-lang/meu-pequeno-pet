# Revisão visual do Álbum — proposta V85

## Base analisada
- Jogo na branch main, V84.29.
- 15 IDs anteriores: borboleta + 14 itens do módulo album-v73.js.
- Os 14 sprites antigos são tiras PNG de 480×48 px (10 poses de 48×48) e continuam acessíveis.
- save.decorations[].kind registra o ID; não renomear ou excluir IDs existentes sem migração testada.
- Todos os itens podem ser usados como decoração; este trabalho não muda desbloqueios ou saves.

## Auditoria dos itens existentes
| ID | Nome | Decisão nesta etapa | Razão |
|---|---|---|---|
| butterfly | Borboleta | Preservar | Animação própria, sem regressão |
| ball | Coelhinho | Preservar | Mascote conhecido |
| bubbles | Nuvem fofinha | Preservar | Elemento expressivo |
| kite | Varinha mágica | Preservar | Objeto mágico distinto |
| drum | Castelo encantado | Redesenhado V85 | Torre e portão mais legíveis |
| car | Unicórnio | Preservar | Mascote já existente |
| rattle | Fadinha | Preservar | Mascote já existente |
| book | Lua sonolenta | Preservar | Elemento noturno |
| plush | Ursinho | Preservar | Mascote afetivo |
| instrument | Casinha de passarinho | Redesenhado V85 | Telhado, abertura e passarinho destacados |
| flowers | Florzinha | Preservar | Elemento de jardim |
| stars | Estrelinha | Preservar | Boa leitura em miniatura |
| rainbow | Arco-íris feliz | Preservar | Conecta ao cenário de mesmo tema |
| snow | Cristal mágico | Preservar | Decoração sazonal |
| gift | Baú de tesouros | Redesenhado V85 | Volume e tampa animada |

## Novos mascotes
- mini_dragon: dragãozinho turquesa com asas, cauda e piscada.
- axolotl: axolote rosado com cauda e pulinho.
- ghostling: fantasminha lilás simpático com flutuação.
- mushroom: cogumelinho rosa com pulinho.

Os novos SVGs têm desenho original em pixels no viewBox 64×64. Não alteram o pet principal.

## UI e segurança
- Álbum dividido em duas áreas: Mascotes e Objetos e magia.
- Nomes visíveis sob figuras e cores próprias por categoria.
- Mantido o toque e arrasto para colocar objetos no mundo.
- Mantidas as chaves legadas e as regras atuais de save.
- Respeita preferência de movimento reduzido.

## Verificações antes do merge
- node --test tests/album-v85.test.mjs
- npm test e comparação com baseline histórica
- python3 scripts/update_sw.py; python3 scripts/verify_pages.py
- Testar abrir Álbum, arrastar, colocar duas unidades, remover, interagir, salvar e reabrir com save antigo.
- Testar 320, 390 e 430 px, tela reduzida e navegação por toque.
- Revisão visual em 1× e movimento: os assets estão em fase de proposta e não são considerados aprovados automaticamente.

O trabalho está isolado na branch de revisão, sem mudar main.
