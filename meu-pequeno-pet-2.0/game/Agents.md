# Meu Pequeno Pet 2.0 — candidata de desenvolvimento V0.2.2
Base homologada DOM V2.8.4; não modificar arte, paletas, âncoras ou scripts inline da origem. Pixel Art Studio V3.4: qualidade de pose e intenção, contornos nítidos, alpha real, pixel-perfect, inspeção no cenário. Trabalhar na branch meu-pequeno-pet-2.0 e pasta meu-pequeno-pet-2.0/game; preservar main e saves reais. Navegação: index.html carrega game.css, care-core.js, ui-art.js, care-fx.js, head-fit.js, game.js. O jogo tem criação/edição e oito cuidados. Save exclusivo ninobit.meu-pequeno-pet-2.0.save.v1; migração controlada. Efeitos novos são camada de feedback separada do motor. Testes: node test-care.cjs, node test-fx.cjs, node test-adapter.cjs (mocks, não navegador). Registrar aprovação explícita e arquivo binário conforme AGENTS.md do repositório. Teste real em navegador mobile e Android, QA visual antes da aprovação. Não publicar, nem avançar M4 sem aceite.

Encaixes M2: orelhas laterais atrás do cabelo; chifres na frente do cabelo, atrás do chapéu, respeitar aberturas; topete de ave elevado. Teste node test-head-fit.cjs.

Canvas de execução 432×432, escala visual e âncora de chão preservadas; exportações continuam 576×576/3456×576. Não reduzir anatomia nem recentralizar pet para ajustar o buffer.

V0.2.3: padrões de comprimento 115/120, migração única somente dos antigos valores 100, preservar save e âncora. Área visível independente da escala. Não homologar sem OWNER_TEST.
