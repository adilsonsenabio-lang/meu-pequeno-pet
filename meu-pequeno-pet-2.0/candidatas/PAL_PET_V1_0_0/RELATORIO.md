# PAL-PET V1.0.0 — piloto cromático A/B
07/12/2026. CANDIDATA, NÃO HOMOLOGADA. Base DOM V2.8.2. Pedido: estudar paleta enxuta por material, contorno externo firme, brilho suave do tronco, comparar pet padrão, claro e escuro com roupa na mesma pose/cenário, medir PNGs e contraste em cor/cinza em tamanho mobile. Metas flexíveis 16 por pet e 32 por cena. Não alterar padrão antes de aprovação.
## Implementação
Captura dos seis quadros reais do idle do motor V2.8.2, com identificação de material pela ordem de desenho. Remapeamento determinístico por material e luminância, sem dithering, alpha e geometria preservados. Presets: rosa original, Neve existente, ameixa escura customizada para este teste (mesma personalização A/B, camiseta coração). As mãos novas usam a rampa da pele, com base aproximada à do tronco. Contorno compartilhado #24152F. Fundo original preservado no modo inicial; modo comparativo usa versão enxuta do mesmo cenário, mesma composição. HTML offline independente com PNGs pré-renderizados (não é integração dinâmica no editor cumulativo). A padrão ao abrir, B optativa, seis poses, cor/cinza, A/B juntos, fundo original/enxuto/claro/escuro, exportação PNG pet 576×576 e cena 334×334.
## Resultados
Quadro 1, PNGs efetivamente exportados no navegador:
| Pet | Cores A | Cores B | Cena A | Cena B |
|---|---:|---:|---:|---:|
| Rosa | 90 | 16 | 18246 | 30 |
| Neve | 87 | 16 | 18242 | 30 |
| Ameixa + camiseta | 105 | 18 | 18261 | 32 |
As contagens B se mantiveram em todos os seis quadros de cada preset. Duas cores adicionais no tecido escuro preservam a diferenciação. Contagem por RGB distinto, alpha zero excluído. Cenário original tem muitas cores por gradientes e textura.
Contraste de silhueta, mediana luminância relativa: A 11,66:1; B fundo original 10,40:1; B fundo enxuto 10,52:1. Distância OKLab ×100: 68,6 / 62,1 / 62,5. Percentil 10 do contraste: 10,38 / 9,13 / 8,72. Não são notas estéticas. A borda ainda é forte, mas contraste numérico diminuiu. Brilho tronco rosa (delta luma 0–255) 63,7 → 46,1; neve 29,6 → 16,4. Escuro tem torso parcialmente coberto pela roupa (74,8 → 61,8, amostra limitada). Comparativos coloridos e cinza inspecionados: cenário enxuto criou faixas evidentes no céu, recomenda-se avaliar pet isolado com fundo original e tratar o cenário separadamente. Não se recomenda adoção automática.
## QA
18 pares de quadros com alpha idêntico; 72 PNGs gerados via canvas e lidos externamente; contagens conferidas, exportação por botão testada; Chromium offline em 320×568 e 412×915, zero erros JS e zero solicitações HTTP externas observadas. Não testado Android físico, outros materiais ou ações; não modifica V2.8.2.
## Entrega local
HTML Meu_Pequeno_Pet_Lab_Paleta_V1_AB.html, 450676 bytes, SHA-256 cda2f6a35b91207e9a69fbb23c5fa94014603ffd17ffcadbc9f921f516c58ad1.
ZIP Meu_Pequeno_Pet_Lab_Paleta_V1_Android.zip, 315213 bytes, SHA-256 a206074efe86af9a32e6fed18be5b8c1a5800d216611b9e715938f9310082441; CRC OK, só index.html idêntico ao HTML.
Auditoria DOM_Paleta_V1_Auditoria.json SHA-256 53e735b5f584a85155f2ae9830a3e3ff30c52d321cb235c1def7c784ca28af51.
Rampas DOM_Paleta_V1_Rampas.json SHA-256 8160d93a7a8bc3d22e6cfa9adeeb4039e169890407b22956d49d8f79f1be2b41.
Comparativos Cor, Cinza, Mesmo_Cenario, prints e amostras de PNGs entregues no chat. Binários locais ainda não transferidos; aprovação futura exige arquivamento conforme AGENTS.md.
## Próximo passo
Avaliação visual pelo proprietário. Somente se aprovado, desenvolver integração por material no DOM, validar todas as 17 categorias/ações e arquivar versão homologada. V2.8.2 permanece candidata com cuidados ainda não homologados; V2.7 última release oficial.