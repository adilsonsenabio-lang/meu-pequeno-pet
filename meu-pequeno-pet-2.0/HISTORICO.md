# Histórico técnico — recuperação inicial do chat
Registro retrospectivo das decisões e entregas relatadas na conversa; não constitui confirmação independente de integridade dos arquivos. O acervo recuperado está em [CATALOGO.md](CATALOGO.md); as exceções de formato estão no [inventário retrospectivo](INVENTARIO_RETROSPECTIVO.md).

| Versão | Evolução | Homologação registrada |
|---|---|---|
| V1.18.4 | Chapéus, encaixe proporcional, aberturas para chifres, franja adaptativa volumosa | Aprovada |
| V1.19 | 17 categorias, paletas corporais, DOM + EPI | Aprovada |
| V2.0 | Canvas 288×288, unidade de pixel e proporções preservadas | Base evoluída |
| V2.1 | Zoom facial considera chapéus e chifres nos seis quadros | Aprovada |
| V2.2 | Cache e limites internos de peças, proteção do chão | Aprovada |
| V2.3 | Motor modular, idle vivo, aceno e dança | Base evoluída |
| V2.4–2.4.2 | Aceno expressivo, pulso independente, correção visual; base do proprietário com zoom 60% e exportação 576 px; início automático | Base evoluída |
| V2.4.3–2.4.4 | Editor compacto, telas 320×568, exportação idle independente da ação | V2.4.4 aprovada |
| V2.5 | Caminhada frontal e salto/pouso | Aprovada |
| V2.6–2.6.1 | Corrida, cauda e asas sincronizadas; orientação 3/4 experimental | Corrida V2.6.1 aprovada |
| V2.6.2 | Caminhada direcional 3/4 com profundidade e passadas refinadas | Aprovada |
| V2.7 | Comer e beber, objetos provisórios | Aprovada em 07/12/2026 |

| V2.8 | Dormir, despertar e banho; reuso da banheira histórica | Candidata, aguardando aprovação |

## Decisões do proprietário
- Não integrar o 2.0 ao original; criar jogo separado reaproveitando tudo que for aplicável.
- Preservar as 17 categorias e sprites aprovadas; não redesenhar mãos para corrigir orientação. Três dedos.
- Chapéus não encolhem por causa do cabelo; franja adaptativa acompanha aba, cabelo original retorna ao remover. Chifres saem por aberturas; coroa/tiara mantêm volume.
- Priorizar animações expressivas: mão protagonista no aceno, duas oscilações; asas e cauda discretas. Na corrida, asas e cauda acompanham ritmo das passadas.
- Preservar a escala de 60% e exportações maiores da versão corrigida pelo proprietário.
- Ações selecionadas começam imediatamente; editor compacto; exportar idle sempre igual para o mesmo pet, sem interromper a prévia.
- Cada aprovação futura exige arquivamento do ZIP real, relatório, resumo técnico e contexto no GitHub.

## Encerramento do laboratório — 07/12/2026
- V2.8.1–2.8.4: refinamentos de sono/banho, mãos provisórias, paleta A suavizada, braços harmonizados, retirada da banheira.
- V2.8.5: banho mágico com nuvem companheira e oito sprites, aprovada explicitamente; ZIP/HTML originais arquivados. Base congelada. Fase seguinte: jogo independente.

## Retificação da base — 07/12/2026
- O proprietário escolheu continuar com V2.8.4 e forneceu o ZIP e HTML originais. Ambos coincidem com os SHA-256 da candidata, CRC e igualdade de HTML PASS. V2.8.4 é a base definitiva; V2.8.5 permanece histórica, sem ser usada no jogo. Laboratório encerrado.

## Início de produção — 07/12/2026
- Candidata 0.1.0 de código: shell de jogo, motor DOM V2.8.4, nascimento, cuidados iniciais e chave de save própria. Validação estática PASS, teste de navegador bloqueado. Não é nova versão de laboratório nem homologação.

## Produção V0.2.0 — 07/12/2026
- M1–M3: criador 17 categorias e configuração persistente; regras de oito cuidados adaptadas do original, evolução de estado e migração. 13/13 testes Node PASS. Browser bloqueado; aceite e arte final pendentes. Sem alteração à DOM congelada ou main.

## Produção V0.2.1 — 07/12/2026
- Acabamento M1–M3: sprites de interface 24×24 RGBA, feedback de higiene e saúde independente do motor, melhorias de ergonomia. 27/27 testes Node PASS, incluindo integração simulada, não navegador. QA real e aprovação pendentes. Base congelada e main preservadas.

## OWNER_TEST V0.2.1 — 07/12/2026
Resultado comunicado pelo proprietário: 12 PASS / 2 FAIL. M1 3/3: abertura, aparência após reload, animações. M2 2/4: 17 categorias e nascimento PASS; encaixe das peças e interface bonita/intuitiva FAIL. M3 7/7: comer/beber, banho, dormir/acordar, carinho/dança, banheiro, saúde, indicadores PASS. Aceite parcial dos testes, não homologação integral da candidata. Android físico não confirmado. Não reabrir laboratório, não alterar a DOM congelada nem repetir todos os testes como primeira ação. Prioridade: reproduzir falhas M2 com evidência de combinações e captura de tela; revisar adaptador e interface, corrigir apenas o necessário e executar regressões de M1/M3. M4 bloqueada. Nenhuma causa específica foi confirmada ainda.

## Candidata V0.2.2 — encaixes M2 e área de renderização
Correção de orelhas laterais sob cabelo, chifres à frente do cabelo antes de chapéus, topete de ave elevado, canvas de execução 432×432 com escala por pixel e linha de chão preservadas, posição de cenário independente do buffer. Exportações 576×576 e 3456×576 inalteradas; limites anatômicos e bordas físicas do cenário permanecem. DOM congelada intacta. Node: 27/27 regressões, geometria 540 orelhas/540 chifres/90 topetes/223 pixels de sobreposição PASS, teste de buffer/âncora/exportações PASS simulado. Cobertura central do topete já era completa na métrica anterior, elevação verificada em crown, sem prova visual de melhoria. Não foi executado novo teste de navegador ou Android físico. Interface geral ainda pendente; M2 não homologada; M4 bloqueada. ZIP de desenvolvimento 363439 bytes, SHA-256 62e67b6989d2cc784f45bd6266af604c7f913852c94c29642c0bf3807bbb749b, CRC PASS. Não é release homologada.

## Candidata V0.2.3 — membros e viewport
Proprietário solicita padrão de membros mais longos e relata save anterior/área visual menor. Braços 115%, pernas 120%, migração única dos comprimentos exatamente 100% (outros preservados), versão visível. Espaço para pernas estendidas por elevação relativa de tronco/cabeça sem diminuir corpo; âncora e buffer 432 preservados, viewport ampliado. 27/27 regressões Node e testes geométricos anteriores PASS; teste específico de atlas inicial (braço 26→30 px, perna 30→36 px), reset e migração PASS. Não implica todos os sprites finais ou QA navegador. ZIP 372141 bytes SHA-256 bc65b62fa24930fb29e1b7dd2de9d8887b98bfa4cd47f3c62aebffd99e34b6b3, CRC PASS. M2 e M4 mantêm status anterior, sem homologação ou publicação. DOM congelada intacta.

## Nova direção anatômica aprovada — 07/12/2026
O proprietário aprovou a prancha conceitual rosa com três famílias completas (felina, humanoide e dragão) e explicitamente determinou preservar todo o Meu Pequeno Pet 2.0 produzido até V0.2.3, usando o novo molde. Trata-se de substituição artística incremental dentro de M2, não reinício de projeto, laboratório ou nova base de engenharia. Preservar M1/M3, as 17 categorias, lógica de cuidado e save, encaixes existentes, DOM+EPI, escala/âncora e contratos de exportação. Reconstruir cabeça e tronco comuns, braços/mãos de três dedos e pernas/pés coerentes com cada família; manter contorno, volume, expressão e reflexos da referência. Revalidar acessórios e animações, e preservar dados personalizados por migração não destrutiva. Não confundir aprovação da prancha com homologação de sprites, integração ou candidata. Referência binária e reconstrução modular ainda pendentes de registro/entrega nesta etapa. M4 permanece bloqueada; main e DOM V2.8.4 congelada intocadas.

## Reprovação artística V0.3.0 — 07/12/2026
O proprietário reprovou a implementação visual da V0.3.0 ao compará-la com a prancha das três criaturas rosa (felina, humanoide, dragão). V0.2.3 permanece base de engenharia preservada. Regra obrigatória: o motor se adapta à arte, nunca a arte se sacrifica para caber no motor. Nova fase exclusivamente estática, sem integração até aprovação explícita. Fonte exata enviada pelo proprietário: Três Criaturinhas Rosa_ Felina, Humanoide e Dragão.webp, SHA-256 6820a30932f4444a4689eb7421d863bf750dbbc3e0b90d61f041949b03f76fe1. Extração de RGB na resolução original com máscara binária de transparência; 3 mestres em canvas 480x830, 12 camadas por família, 36 peças. Remontagem RGBA offline idêntica aos mestres extraídos: 0 pixels divergentes para cada família. Áreas ocultas provisórias, braços/mãos e pernas/pés contínuos; não é atlas lógico final, nem validação de articulações, deformações ou animações. ZIP local de validação estática SHA-256 7ad6a58f5e7a8fefde21e896ad02b0e20e2c6ced157ffa681d8a240be87ed78b, CRC PASS. HTML autossuficiente de visualização, sintaxe JS PASS; execução do navegador não testada. Arte binária entregue localmente, não arquivada no GitHub como release. Não reabrir desenvolvimento de animações antes do aceite estático. M4 bloqueada. Sem alteração do jogo, DOM congelada, main ou saves.

## Sprint 1 — Felina C01.1 aprovado artisticamente (07/12/2026)
Tronco frontal C01.1 200×275 RGBA aprovado explicitamente pelo proprietário. Arquivos originais e auditoria em [releases/FELINA_C01_1/RELATORIO.md](releases/FELINA_C01_1/RELATORIO.md). CRC, identidade do HTML e blobs conferidos; sem modificar os ZIPs. Membros V3, pescoço e pivôs provisórios; montagem diagnóstica ainda não idêntica. Próxima etapa: braços e mãos nativos da Felina, preservando C01.1. Sem homologação da família, integração ou M4. V0.2.3 e DOM congelada preservadas.
