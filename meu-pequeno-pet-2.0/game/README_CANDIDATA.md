# Candidata V0.2.3 — proporções e área visível

- Padrão dos braços 115%, pernas 120%; controles de comprimento e restauração respeitam novos valores. Migração única do save anterior: valores de comprimento exatamente 100% são tratados como padrão antigo; outros valores ficam intactos. Nome, necessidades, nascimento e demais peças preservados. Sem exclusão de save.
- A antiga linha de chão 142 limitava o comprimento das pernas; módulo de produção acrescenta o espaço necessário elevando tronco/cabeça em conjunto em relação aos pés, sem redimensioná-los. Âncora de cenário e escala por pixel preservadas. Canvas interno continua 432×432, área visível ampliada; exportação canônica 576×576 e idle 3456×576 mantidas. Limites físicos e anatômicos não são infinitos.
- Cabeçalho exibe V0.2.3. Interface geral M2 ainda pendente.

## QA
27/27 regressões Node, teste anterior de encaixes (540 orelhas, 540 chifres, 90 topetes), buffer/âncora simulado PASS; novo teste da migração, reset e geometria dos atlas originais PASS (amostra de braço inicial 26→30 px, perna 30→36 px; tronco invariável, chão respeitado). Não é medição de todos os atlas ou animações finais. Browser/Android e aceitação visual pendentes. M4 bloqueada.

## Histórico anterior
# Meu Pequeno Pet 2.0 — candidata V0.2.2 (encaixes M2)

## Correções solicitadas após OWNER_TEST V0.2.1 (12/14)
- Orelhas normais: âncora lateral no crânio, abaixo do cabelo, com oclusão natural; sem modificar os sprites.
- Chifres: âncora anterior preservada, seção exposta desenhada depois do cabelo e antes do chapéu, raiz protegida pelo crânio; preserva o algoritmo original de aberturas do chapéu.
- Topete de ave: elevação automática em pixels inteiros com otimização de contato/cobertura da coroa, sem substituir a arte. Ajuste manual continua disponível.
- Alterações isoladas em head-fit.js; HTML base permanece byte a byte preservado quando removidos os includes da produção.

## Área de renderização
- Canvas de prévia 432×432 (2,25× a área anterior), mesma escala por pixel, mesma linha de chão e posição horizontal inicial. Exportações canônicas 576×576 e 3456×576 preservadas. API de âncora no cenário independente do tamanho do buffer; não desloca automaticamente o pet. O cenário continua delimitando o que é visível, e os limites anatômicos internos homologados permanecem. Não é promessa de dimensões infinitas nem de locomocão implementada.

## Validação
- Node 27/27 regressões anteriores PASS; teste adicional da geometria real indexada (não navegador) verificou 540 montagens de orelhas laterais com contato e área exposta, 540 âncoras de chifres idênticas, 90 topetes com cobertura da faixa central da coroa, 223/223 pixels de chifres em sobreposição ao cabelo frontal em combinação representativa. A cobertura central do topete já era completa na métrica anterior; a elevação foi confirmada nas amostras crown, não melhoria visual medida. Teste adicional de buffer/escala/âncora e dimensões de exportação PASS em Node com DOM simulado. Não equivale à validação visual de todas as combinações nem de chapéus no navegador.
- Interface geral ainda não reformulada nesta entrega focada nos encaixes. M2 não homologada; M4 bloqueada. OWNER_TEST: testar os três encaixes, inclusive sem cabelo, com cabelo longo e com chapéu; comparar topete antes/depois nos seis quadros e em tamanhos diferentes; verificar aparência após reload. Android físico pendente.

## Registro anterior (V0.2.1)
# Meu Pequeno Pet 2.0 — candidata V0.2.1 (acabamento M1–M3)
Base DOM V2.8.4, SHA-256 do HTML ef4e83e82be9543d769787ad929a6fc55a3d6fef9f29960b25c3d04aef9e4628. Derivação exclusivamente por inclusão de game.css, care-core.js, ui-art.js, care-fx.js e game.js; arte e scripts inline originais preservados. Não é APK; abra index.html em navegador/servidor local autorizado. Não consulta salvamento do original.

## Alterações
- UI Cozy pixel: 12 sprites originais de 24×24 RGBA, sem interpolação, rampas suaves de rosa, azul, verde, dourado e lavanda; substituição de emojis nos controles e indicadores, paleta própria sem modificar o pet. Nome do pet, barras e porcentagens, contraste e rótulos; prévia ampliada, controles roláveis e ação de nascimento fixa; 17 categorias conservadas. O sprite de sono muda para sol ao acordar.
- Banheiro: 4 fases, 3200 ms, sanitário → água → sabonete/água → confirmação. Saúde: 4 fases, 3200 ms, kit → carinho → recuperação → confirmação. São camadas de feedback de UI, não animações anatômicas do pet, nem representação de eliminação ou injeção. Os cuidados originais continuam com animações do motor onde disponíveis. Crédito único ao fim; interrupção antes do fim não credita. Sem novos áudios.
- Direção artística Pixel Art Studio V3.4; sprites inspecionados em 1× e 2× sobre fundos claro e escuro. Aprovabilidade artística da tela completa ainda pendente.

## QA executado nesta entrega
- Node: 13/13 casos da lógica de cuidados, 7/7 casos da camada de efeitos/integridade PNG/origem, 7/7 casos do adaptador com DOM, localStorage e motor simulados (27/27 no total). Não confundir simulação com renderização ou toque reais. Testes: node test-care.cjs; node test-fx.cjs; node test-adapter.cjs.
- Origem DOM: SHA-256 HTML e ZIP igual ao homologado, CRC íntegro, HTML do ZIP idêntico, scripts JS com sintaxe válida. Prévia dos ícones é prancha de arte, não captura de jogo.
- Bloqueio: política administrativa Chromium URLBlocklist '*' impede navegação local (já observada na V0.2.0), sem outro navegador instalado para execução real. Não alterada nem contornada. Pendentes: render/canvas real, ergonomia 320×568 e 412×915, touch, persistência real e exportações/QA visual de cena; Android físico. Não considerar M1–M3 homologadas até aceite do proprietário. M4 não iniciada.

## OWNER_TEST sugerido
1. Abrir index.html em servidor local autorizado (por exemplo, `python -m http.server 8000` na pasta extraída e abrir http://localhost:8000 em seu computador).
2. Verificar prévia, navegar pelas 17 categorias, combinar cabelo/chifres/chapéu, nomear e nascer. Fechar e reabrir; confirmar aparência e nome.
3. Executar os oito cuidados, confirmar as quatro fases do banheiro e da saúde, sem ação duplicada; dormir/acordar; confirmar retorno ao idle. Verificar se nenhum efeito encobre rosto ou recorta o pet.
4. Redimensionar para 320×568 e 412×915; conferir toque, rolagem, contraste e botão de nascimento, além de Android físico. Enviar observações para correções. Não publicar.
