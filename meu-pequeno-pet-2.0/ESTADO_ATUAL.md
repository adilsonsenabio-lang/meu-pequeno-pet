# Estado atual — 07/12/2026
## Base definitiva
Por decisão mais recente do proprietário, [DOM V2.8.4 — Banho Livre](releases/DOM_V2_8_4/RELATORIO.md) é a base congelada do jogo independente. ZIP 6d6c01ddb4211acf3c7bb39ddd81aaf46dd870f81e502b332f8b8adc6e0f31ca; HTML ef4e83e82be9543d769787ad929a6fc55a3d6fef9f29960b25c3d04aef9e4628. Os arquivos originais recebidos nesta conversa foram validados e os blobs Git correspondem. V2.8.5 permanece arquivada como histórico, não utilizar como base. Não reabrir laboratório.
## Fase atual
Construção independente dentro de game/. [Inventário inicial M0](game/INVENTARIO_ORIGINAL.md) existente; próxima ação: separar persistência e integrar motor V2.8.4 com os recursos aplicáveis do original, depois criação/nascimento e cuidados, cenários, álbum/mascotes, minijogos e QA. Usar Pixel Art Studio V3.4. Main e saves originais intactos.
## Limitações
Android físico pendente; mãos provisórias, 3/4 não perfil completo, banho automático sem toque, sono sentado; integração funcional e auditoria de direitos pendentes. Evidências históricas específicas da V2.8.4 não anexadas nesta entrega. Não confundir testes históricos com validação nova.

## Conferência remota pós-commit
Commit de arquivamento b38b1e92872dfa42602d69795952fe0792264f2a. ZIP e HTML recuperados via GitHub e comparados byte a byte com os originais (base64 canônico igual): PASS para ambos. Tamanhos e blobs Git conferidos. Main permaneceu 77e5cc26ee22ca0bc94d43a2ceaa191897666d95. Homologação documental e de integridade concluída; Android físico continua pendente.

## Produção — candidata 0.1.0
Primeira integração de código em [game/](game/README_CANDIDATA.md): motor V2.8.4 preservado, interface de nascimento e seis cuidados ligados ao motor, armazenamento isolado. JS e scripts inline verificados por Node; CRC do pacote de desenvolvimento PASS. Execução Chromium bloqueada por política administrativa (file:// e localhost); não homologar candidata nem afirmar QA funcional. Próxima etapa: QA funcional, integração do criador completo e reaproveitamento dos recursos originais. Sem APK ou publicação.

## Candidata V0.2.0 — M1–M3
Implementação candidata: motor preservado, criador de 17 categorias, persistência de aparência e migração de save, oito necessidades e cuidados, regras de evolução por tempo ativo. Node 13/13 PASS; origem SHA-256 e CRC PASS; Chromium bloqueado (ERR_BLOCKED_BY_ADMINISTRATOR), Android físico e QA visual pendentes. UI provisória; banheiro e saúde com feedback provisório. Não declarar M1–M3 homologadas. ZIP local SHA-256 46110696981dd023eb6b669775f018fcf7b6468f4dd59e1d118803fc428fbf8b (não arquivado como release aprovada). Ver game/README_CANDIDATA.md. Não avançar M4 antes da validação.

## Candidata V0.2.1 — acabamento M1–M3
12 ícones pixel art próprios, interface refinada, efeitos de banheiro e saúde em quatro fases de 3200 ms, camada separada sem alterações anatômicas. 27/27 testes Node PASS (13 lógica, 7 efeitos/integridade, 7 adaptador com DOM/storage/motor simulados); inspeção dos ícones em escala 1×/2×. Origem SHA-256 e CRC PASS. Chromium continua sujeito a bloqueio administrativo; não contornado. Render, toque, persistência real, exportações, validação artística em cena e Android físico pendentes; M1–M3 ainda sem homologação. ZIP de desenvolvimento 357278 bytes, SHA-256 f96b042be4a34c06eec4ef94c59571bfe38575ed7ad70f50ab75ab89fa2e2d41; não é release aprovada. Ver game/README_CANDIDATA.md e game/preview-icones.png. M4 não iniciada.

## OWNER_TEST V0.2.1 — 07/12/2026
Resultado comunicado pelo proprietário: 12 PASS / 2 FAIL. M1 3/3: abertura, aparência após reload, animações. M2 2/4: 17 categorias e nascimento PASS; encaixe das peças e interface bonita/intuitiva FAIL. M3 7/7: comer/beber, banho, dormir/acordar, carinho/dança, banheiro, saúde, indicadores PASS. Aceite parcial dos testes, não homologação integral da candidata. Android físico não confirmado. Não reabrir laboratório, não alterar a DOM congelada nem repetir todos os testes como primeira ação. Prioridade: reproduzir falhas M2 com evidência de combinações e captura de tela; revisar adaptador e interface, corrigir apenas o necessário e executar regressões de M1/M3. M4 bloqueada. Nenhuma causa específica foi confirmada ainda.
