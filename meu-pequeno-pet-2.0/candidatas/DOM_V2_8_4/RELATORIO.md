# DOM V2.8.4 — Banho livre
07/12/2026. Candidata, aguardando homologação. Base: V2.8.3, SHA-256 HTML aac50fd873cf8475edd6f594d44711e713cffdfbd83e9f67be2bae1ac018b6e4.
## Pedido e decisão
Proprietário pediu banho sem banheira, mais à vontade, com Pixel Art Studio V3.4. Escolha experimental: chuva de bolhas, pet de pé e livre, molhar, ensaboar alternadamente, enxaguar, sacudir e sorrir. Não altera o sono, os demais gestos, a anatomia provisória nem PAL-PET A.1.0. Banheira antiga permanece no código histórico, não é desenhada na nova ação.
## Implementação
16 momentos temporizados, 4,8 s; reutiliza atlas de braços e expressões. Água, espuma, bolhas, ondulações e brilho final em camada de efeitos pixelados, ancorados no pet. Sem novas sprites anatômicas, sem recipiente. Auto-start e retorno ao idle. Paleta de efeitos: #4594BE #78C9E8 #D9F6FF #F7FCFF #82B6D7, mais tons de bolha/espuma herdados. Não há física de deslocamento, interação por toque ou sistema de necessidades nesta demonstração.
## QA efetivamente executado
Chromium 412×915 e 320×568: 42/42 renderizações de outras ações iguais à V2.8.3 (3 famílias × 14 casos); 128/128 quadros do banho sem recorte externo (4 estilos de braço incluindo ausência × 2 paletas × 16 fases, pet claro com roupa); compositor livre ativo em todos; 5/5 exportações idle 3456×576 idênticas e estado temporal pausado preservado; início automático e retorno ao idle verificados; 17 abas, zero erros JS ou requisições externas observados. Inspeção visual da prancha e prévia mobile. Android físico não testado. ZIP CRC OK, somente index.html, igual ao HTML.
## Entrega local
| Arquivo | Bytes | SHA-256 |
|---|---:|---|
| Meu_Pequeno_Pet_DOM_V2_8_4_Banho_Livre.html | 2125619 | ef4e83e82be9543d769787ad929a6fc55a3d6fef9f29960b25c3d04aef9e4628 |
| Meu_Pequeno_Pet_DOM_V2_8_4_Android.zip | 326211 | 6d6c01ddb4211acf3c7bb39ddd81aaf46dd870f81e502b332f8b8adc6e0f31ca |
GIF, quadros, prints e auditoria JSON locais; binários ainda não enviados. Arquivar originais após aprovação conforme AGENTS.md. Última release integralmente arquivada segue V2.7.
## Próximo passo
Avaliar banho livre. Após homologação e arquivamento verificado, congelar a base modular e iniciar o jogo independente, reutilizando os recursos aplicáveis do original. Não prolongar experimentos desnecessários.
