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
