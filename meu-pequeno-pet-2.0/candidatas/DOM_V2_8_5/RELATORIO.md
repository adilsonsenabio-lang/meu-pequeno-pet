# DOM V2.8.5 — Banho mágico com nuvem companheira
07/12/2026. Candidata aguardando homologação. Base V2.8.4 HTML SHA-256 ef4e83e82be9543d769787ad929a6fc55a3d6fef9f29960b25c3d04aef9e4628.
## Pedido
Banho sem banheira mais criativo e de qualidade, sprites novas com Pixel Art Studio V3.4 integradas ao laboratório, para encerrar a fase experimental.
## Implementação
Atlas original gerado para esta etapa, tratado em PNG RGBA com alpha binário, nearest-neighbor, 24 cores compartilhadas, oito células 64×64 (256×128). Quatro expressões da nuvem, espuma, bolha, gota e respingo. Nuvem chega pelo lado, flutua sobre pet, reage, chove, acompanha lavagem, enxágua e se despede. Efeitos separados, ancorados às dimensões atuais; usa posições alternativas para cabeças altas. Sem banheira; preserva sprites anatômicas, paleta A.1.0, 17 categorias, escala 60%, EPI e todas as outras ações. 16 fases, 4,8 s, início automático e retorno ao idle. Não altera necessidades ou interação por toque. GIF/quadros do canvas em fundo de diagnóstico; print mobile no cenário real.
## Testes executados
Chromium 412×915 e 320×568: 42/42 renderizações das outras ações idênticas à V2.8.4; 128/128 quadros de banho com compositor mágico ativo, sem pixels na borda do canvas (4 modelos de braço incluindo ausência, 2 paletas, 16 fases); 5/5 exports idle 3456×576 idênticos byte a byte e estado pausado preservado; auto-start e retorno ao idle; 17 abas, 0 erros JS e 0 requisições HTTP externas observadas. Inspeção dos quadros e print real. ZIP CRC OK e único index.html igual ao HTML. Não testado Android físico nem todos os extremos de personalização. A qualidade artística depende de aprovação do proprietário.
## Arquivos locais
| Arquivo | Bytes | SHA-256 |
|---|---:|---|
| Meu_Pequeno_Pet_DOM_V2_8_5_Banho_Magico.html | 2147105 | f9b48522f302fb07781429d9cf3393c1b64834478aadb62a3d9dce56dfd19703 |
| Meu_Pequeno_Pet_DOM_V2_8_5_Android.zip | 346348 | 6fe323f11cfea853dcb3877d1881f13b1985aa94a9229afad1ad8bd19f8621dc |
| DOM_V2_8_5_Banho_Atlas.png | 13130 | 81fc510774ee183defcd5a95243b1c5413ede6c0e7b1e2142c441a5c8b113807 |
| DOM_V2_8_5_Atlas.json | 1848 | fb7aafd244058e3a47f3cbd7ba07f9aecb7585d1534628115caa5918b9f45a0d |
| DOM_V2_8_5_Auditoria.json | 2112 | 93b14772384c81e40d9475b88c732359986151de26295d3eab6214470f7a67b9 |
GIF, quadros e prints entregues localmente. Binários não transferidos ao GitHub nesta candidata; arquivar originais conforme AGENTS.md após aprovação. Última release integralmente arquivada segue V2.7.
## Próximo passo
Homologação pelo proprietário, arquivamento verificado, congelar laboratório e começar o jogo independente com reaproveitamento dos recursos aplicáveis do original.
## Validação complementar da entrega exata
Reexecutada sobre o HTML/ZIP acima: 78/78 comparações de ações anteriores (3 famílias, 13 modos, 2 instantes), 128/128 amostras do banho (incluindo pet com roupa e chapéu), cinco exportações idênticas e 17 abas. GIF capturado na interface real em 48 amostras de 100 ms (não significa 48 poses independentes). Auditoria complementar local: DOM_V2_8_5_Auditoria.json, 2375 bytes, SHA-256 d3aed5c4b81339f5dd4774b466aeebe9a64b43613ee78f72a2cab7b94eed1546. GIF real SHA-256 75b94b07cdabe7e818dc07aff4f3f7d3ab8ab45684abd995ad6fec2ea5ffc6fe. HTML e ZIP continuam com os hashes originais, CRC e igualdade reconfirmados. Sem Android físico.