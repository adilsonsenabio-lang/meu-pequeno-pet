# V91 — plano de produção, gates e testes
Epic #31. Base V89.12 `695908465a2b3878c2a1408dcf9407527dc169db`. Prioridade do catálogo: P1 núcleo, P2 anexos, P3 vestuário/apresentação. Não implica trocar prioridade da V90.
| Marco | Executor | Entrega verificável | Dependência / gate |
|---|---|---|---|
| M1 | Head Coach | Bíblia, matriz das 17 etapas, inventário JSON, plano e fila | Entregue para revisão; direção inicial |
| M2 | CODEX | Manifesto de todos IDs, aliases, classes, pivôs, z-order, limites; laboratório Original/V91 em memória ou chave isolada; fixtures e testes de isolamento | M1; review técnico antes de liberar arte |
| M3 | WORK + Head Coach | Pet Core: piloto real de 3 corpos, 3 cabeças, 3 olhos, 3 bocas, 3 focinhos existentes; 3 combinações, 3 fases, preview idle/piscada/alegre | M2; aprovação artística humana obrigatória |
| M4 | WORK | Expandir núcleo P1 completo + P2 (orelhas, marcações, cabelo, pés, cauda, asas, mãos, acessórios) e P3 (roupas/sapatos) por lotes | M3 aprovado; QA por lote |
| M5 | CODEX | Criador 17 etapas no lab, thumbs e preview coerentes, ajustes, rascunho e comparação; integração experimental e fallback | M2 + respectivos assets aprovados |
| M6 | WORK + CODEX | Animações modulares completas, estados de cuidado, movimento e evolução; manter efeitos externos | Rig estável M3–M5; testes por ação |
| M7 | Head Coach + CODEX | Matriz combinatória, compatibilidade, regressões, desempenho, acessibilidade, online/offline no ambiente de teste | M4–M6; sem novas falhas frente à baseline |
| M8 | Proprietário | Android físico, aprovação de qualidade, autorização explícita de integração/publicação com plano reversível | M7; nenhuma publicação automática |
## QA obrigatório
- Teste de isolamento: guardar bytes de fixture representando save produtivo e rascunho; abrir/editar/resetar/importar no lab, recarregar, voltar e confirmar byte a byte que chaves de produção e backup de origem não mudaram; nenhum SW, cache ou bridge produtivo acionado. Testar fallback original, chaves inválidas e importação recusada. Nunca usar save real do proprietário para testar.
- Compatibilidade: todos os 209 IDs cadastrados, aliases e ausências; 16 cenários selecionáveis preservados; teste de cada opção isolada em 3 fases + cobertura pairwise de peças e casos extremos (não produto cartesiano integral). Teste de corpo/cabeça e roupa/sapato em extremos; pontos de encaixe verificados por imagem e/ou coordenadas. Registrar quantidade realmente testada, fixtures, parâmetros e falhas.
- Criador: navegar 17 etapas, voltar/avançar, escolhas por toque, scroll preservado, sliders e cores, rascunho, cancelar/confirmar sem tocar produção, preview idêntico ao personagem do lab. Visibilidade a 320/390/430 px retrato e altura curta; alvos de toque 44 px mínimo, preferir 48 px; moldura 1:1.
- Ações: cada sequência em bebê/jovem/adulto e combinações representativas (sem asas, com asas, caudas, acessórios, diferentes roupas); posição/olhar/âncora, fim de animação, visibilidade, reduced-motion, ausência de timers órfãos; carinho/confetes/balões continuam independentes.
- Medir peso dos assets, tempo de inicialização, FPS/estabilidade em dispositivo físico quando disponível; propor orçamento depois de medir baseline. Registrar métricas reais, sem inventar resultados. Regressões: node --check, testes novos específicos, npm test com comparação das falhas históricas, verify_pages.py e test:pwa somente no ambiente isolado aplicável. Não regenerar arquivos produtivos nesta fase.
## Fluxo
Issues são fila oficial. Branch por tarefa a partir de base explícita, sempre fora de main; PR referenciando #31 e marco, sem auto-merge. Relatórios [CODEX→CHATGPT] / [WORK→CHATGPT] com SHA, arquivos, testes, limitações e evidências. Head Coach revisa cada gate e autoriza dependências; nenhuma alegação de execução antes de evidência. Não usar outros repositórios nem desviar recursos da V90 sem decisão.
## Estado inicial
M1 documentação preparada; M2 é o próximo trabalho autorizado. M3 permanece bloqueado até M2. M4–M8 planejados, não iniciados. Nenhum novo sprite, laboratório ou renderer implementado no M1.
