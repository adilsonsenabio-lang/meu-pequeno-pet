# DOM V2.8.3 — Harmonia final, PAL-PET A.1.0
07/12/2026. Candidata funcional; última release homologada permanece V2.7.
## Decisão do proprietário
Preferiu o visual A original ao piloto PAL-PET V1.0.0, solicitou redução de brilho sem mudança drástica e aprovou a prancha conceitual de ajuste sutil. Complemento: somente o braço precisa ficar com a cor um pouco mais parecida com o tronco. Deseja concluir o laboratório e começar o jogo independente e produção de sprites/conteúdo.
## Implementação real
Base exata V2.8.2 (HTML SHA-256 7de51fb4d031b6ebdc9945b74b1912201096aa49f181658d7f8da949fb6940de). Preserva paleta A, cenário original, atlas, silhuetas, 17 categorias, EPI, escala 60%, ações, exportações. Não adota quantização 16/32 do piloto. Suaviza somente dois níveis de brilho do tronco, conforme aprovação visual anterior: RGB 253,185,219 → 253,172,213 e 253,150,202 → 253,143,199. Complemento solicitado: harmoniza índices de pele das três famílias de braços novas com a rampa do tronco, mantendo contorno, sombras dos detalhes e garras. Mantém matiz manual e opção de desvincular cor. Não redesenha sprites nem modifica outras peças. Exemplo tom dominante felino rosa: #FDCCE4 → #FC7DC0, base do tronco #FC64B5. Distância RGB 114,13 → 27,31 (indicador de proximidade, não nota artística).
## QA executado
Chromium viewport 412×915: 117/117 pares de renderizações com alpha idêntico à base, sem recorte externo (3 famílias × 3 cores × 13 ações/instantes), 5/5 exportações idle 3456×576 idênticas byte a byte em repouso/aceno/dança/banho/sono, 2/2 verificações de override manual/desvinculação preservadas, zero erros JS ou requisições HTTP externas observados. Comparativo real antes/depois no mesmo cenário/pose, com rosa, neve e ameixa escura com camiseta (ameixa adicionada apenas às páginas de teste, não como nova paleta oficial). Inspeção visual do comparativo. Não testado Android físico. V2.8.2 cuidados ainda não homologados explicitamente; aprovação conceitual não equivale à homologação da entrega V2.8.3.
## Arquivos locais
| Arquivo | Bytes | SHA-256 |
|---|---:|---|
| Meu_Pequeno_Pet_DOM_V2_8_3_Harmonia.html | 2120164 | aac50fd873cf8475edd6f594d44711e713cffdfbd83e9f67be2bae1ac018b6e4 |
| Meu_Pequeno_Pet_DOM_V2_8_3_Android.zip | 324368 | 51aceb406292a99029aead03955d3602f1685e1059c0dfa9ceef21438364b8d0 |
ZIP CRC íntegro, apenas index.html na raiz, igual ao HTML. Comparativo e auditoria JSON entregues localmente. Binários pendentes de transferência ao GitHub. Após aprovação do laboratório final, arquivar originais conforme AGENTS.md, confirmar integridade, congelar base modular e iniciar jogo separado com inventário e reaproveitamento dos recursos do original. Sem necessidade de prolongar experimentos cromáticos.
