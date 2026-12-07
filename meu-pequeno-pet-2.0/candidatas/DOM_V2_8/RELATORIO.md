# DOM V2.8 — Dormir, despertar e banho
**CANDIDATA — não homologada.** Base exata: HTML V2.7 homologado, SHA-256 339241fc4da1094be9ce0ab2e9ec075c304533ecd39d8e003ae003c7b268fc7b, verificado localmente. Produção em 07/12/2026.
## Entrega local no chat
| Arquivo | Bytes | SHA-256 |
|---|---:|---|
| Meu_Pequeno_Pet_DOM_V2_8_Android.zip | 318165 | bcbaec199a70ec53bfff20d22546f5eb77ec18d3187116e6c5a73f10ee89777e |
| Meu_Pequeno_Pet_DOM_V2_8_Cuidados.html | 1999992 | df84e0a61739015e9fa0214e167f5b425eae8346336b652598347673616836fc |
CRC OK; ZIP só com index.html na raiz, igual ao HTML. ZIP e HTML entregues no chat, ainda não transferidos para esta pasta; recuperar os originais pelos hashes na próxima homologação, não reconstruir silenciosamente.
## Mudanças
- Dormir: aproximação do repouso em 900 ms, olhos fechados, postura sentada/agachada, respiração em loop de 2,9 s, símbolos de sono. Permanece dormindo até seleção de outra ação. 7 poses temporizadas incluindo entrada.
- Despertar: 2,1 s, bocejo, olhos abrindo, mãos e tronco retornando à postura habitual, 7 poses, retorna automaticamente ao idle.
- Banho: 4,8 s, 16 momentos temporizados. Reuso da arte histórica sprite_sheet_de_banheira_kawaii_em_pixel_art.png, recorte da cuba, alpha limpo e nearest-neighbor, camadas traseira/frontal, braços alternados, água e bolhas junto ao corpo, entrada à direita e saída à esquerda no espaço local do editor. Sem física de mundo.
- Preservadas 17 categorias, EPI, canvas 288, escala 60%, editor compacto, ações anteriores e exportação idle de 3456×576.
## Testes efetivamente executados
Chromium: 33/33 comparações das ações anteriores idênticas à base exata; 7/7 exportações idle idênticas (repouso + dois momentos de cada nova ação), 120 renderizações em quatro combinações sem contato com bordas, 0 erros JS observados, 17 abas, auto-start e retorno ao idle verificados; sono permanece ativo. Telas 320×568 e 412×915. Inspeção de quadros de sono, despertar e banho; correção das hastes cortadas da banheira. JSON de auditoria junto ao relatório.
## Limitações
Sono sentado, não deitado; banheira e efeitos demonstrativos, sem necessidades, quarto ou banheiro do jogo original; sem Android físico. Inspeção visual não equivale a aprovação pelo proprietário. GIFs e prints locais entregues no chat, não arquivados aqui ainda. Após aprovação, arquivar binários exatos e evidências conforme AGENTS.md antes de avançar para expressões emocionais.
