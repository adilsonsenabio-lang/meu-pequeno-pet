# Pacotes de arte aprovados para avaliação — Meu Pequeno Pet

**NÃO É UMA INTEGRAÇÃO.** Apenas material artístico versionado para revisão pelo Head Coach/proprietário. Nenhum arquivo de `web/`, rotina de build, menu ou `main` deve ser modificado ao revisar este PR. Não fazer merge nem publicar sem autorização do proprietário.

## Álbum V87
- `album_v87/spritesheets/`: 19 PNGs RGBA transparentes independentes; cada um tem **192 × 48 pixels**, 4 células **48 × 48** em uma única linha.
- `album_v87/manifest.json`: nomes, animações, durações em milissegundos, pivô e IDs persistidos.
- 15 itens legados: `butterfly`, `ball`, `bubbles`, `kite`, `drum`, `car`, `rattle`, `book`, `plush`, `instrument`, `flowers`, `stars`, `rainbow`, `snow`, `gift`. Novos: `mini_dragon`, `axolotl`, `ghostling`, `mushroom`.
- A lógica atual do jogo usa 10 quadros por item; **não substituir spritesheets legadas** sem atualização e teste do leitor.
- Arte aprovada visualmente pelo proprietário; ainda não testada integrada ao jogo.

## Ícones V88.1 — aceitação provisória
- 16 ícones para ações de cuidado, seleção e navegação; nomes em português iguais aos IDs de arquivos.
- `idle_48/` e `idle_96/`: PNGs estáticos de 48 × 48 e 96 × 96 px.
- `clique_48/`: spritesheets de **288 × 48 px** (6 células 48 × 48).
- `clique_96/`: spritesheets de **576 × 96 px** (6 células 96 × 96).
- O clique deve reproduzir uma vez por cerca de 595 ms e **voltar à imagem idle**; o primeiro e o último quadro coincidem.
- `icon-click-v88.js` e `.css` são **apenas exemplos auxiliares de implementação**, não estão habilitados no jogo.
- V88.1 corrige halos externos e pixels transparentes residuais observados em V88; o usuário aceitou esta versão *por enquanto*, sem considerá-la perfeição artística definitiva.
- A revisão técnica posterior ainda deverá testar contraste, clique, foco, mobile (320/390/430), fallback, redução de movimento e não interferência nos handlers dos botões.

## Escopo do PR
Somente novos arquivos em `artes_aprovadas/`, sem integração, build ou publicação. Revisar com o Head Coach. Os identificadores antigos e saves não podem ser alterados neste PR.

## Validação
- Verificar SHA-256 pelo arquivo `SHA256.txt`.
- PNGs têm tamanho e modo RGBA verificados nos fontes.
- Movimentação do clique e do Álbum deve ser inspecionada em jogo **apenas quando o proprietário autorizar a integração**.
