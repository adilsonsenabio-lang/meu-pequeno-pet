# PET 2.0 — V91 | Bíblia artística e contrato de produção M1

Estado: **M1 — direção inicial definida; piloto artístico ainda não aprovado.**
Origem: solicitação do proprietário em 02/12/2026. Epic #31.
Baseline imutável: V89.12, commit `695908465a2b3878c2a1408dcf9407527dc169db`. Repositório exclusivo meu-pequeno-pet.
Esta documentação não modifica a versão publicada nem declara produção artística concluída.

## 1. Intenção
Criar um personagem modular original, encantador, de leitura imediata para uma criança de 4 anos. Remake real das formas e peças, não filtros, troca de paleta ou duas variantes cosméticas do PR #13. Preservar a liberdade de criar combinações próprias, os cuidados e evolução, e oferecer comparação explícita Original/V91 no laboratório. Não usar moldes de outros projetos nem reproduzir personagens licenciados.

## 2. Identidade visual — especificação inicial, sujeita ao piloto
- Cute Modern Pixel Art / Hi-Bit / Cozy Fantasy, 2D frontal com leitura de profundidade pelo sombreamento. Formas arredondadas em degraus limpos, não blocos retangulares repetidos. Silhueta reconhecível mesmo sem cor.
- Volume com 3–5 tons coerentes por material; luz superior esquerda, sombras inferiores direitas; contornos escuros coloridos, não preto puro; brilho localizado, sem halo branco, gradiente borrado ou anti-alias involuntário. Paleta de acento legível em cenários claros e escuros.
- Cabeça dominante e corpo compacto no bebê, transição gradual para jovem/adulto. As diferenças entre famílias de corpo/cabeça devem ser geométricas e visíveis. Não fixar uma espécie, orelha, cauda, cor ou sexo: a criança escolhe.
- Olhos expressivos com pupila e reflexos ancorados, expressões legíveis sem depender de texto. Não substituir os IDs de expressões/opções atuais. Bocas originais, sem filtro de cor. Acessórios não devem cobrir olhos involuntariamente; roupas não devem esconder mãos nem encaixes.
- Composição com acessórios independentes, pescoço sem frestas, extremidades simétricas quando aplicável, contato pé/solo firme. Sombras, confetes, balões e os cinco efeitos V89.11 continuam camadas externas; não os desenhar dentro do pet.
- Evitar mudanças aleatórias de forma durante movimentos. Cada frame deve respeitar pivô, paleta, identidade, escala e sequência; qualidade e continuidade acima de quantidade. Não impor 20 frames/128 px do outro jogo.

## 3. Contrato de coordenadas
Fonte atual: web/pixel-pet.js usa palco lógico 200×200, SVG modular com crispEdges; pet-frame-engine.js anima grupos. Manter esse espaço lógico como interface de compatibilidade inicial. Arte pode ser PNG RGBA com máscaras/paletas ou caminhos pixel-perfect originais, decisão técnica M2 mediante piloto. Exportar PNG transparente para inspeção, fontes editáveis, manifesto, âncora, caixa útil, camadas, estado e identificação de cada peça. Proibir atlas achatado único por combinação.
Pivôs existentes a auditar: corpo (100,185), rotação cabeça (100,113), cauda (133,150), asas (55,128) no motor; escala de cauda (132,150), orelhas (100,74), olhos (100,88), focinho (100,108), boca (100,125), acessório (100,97). São referências atuais, não novas medidas artísticas definitivas. Cabeça atual aplica escala por fase 1/.9/.78, lift -14/-17/-21; sombra atual y190/192 + offset pés. Medir e documentar desvios antes de trocar geometria.
Manter contrato de moldura 1:1, escala e base responsiva definidos em web/v84-26-layout.css; não ampliar pet para esconder problemas de qualidade. Validar peças em tamanho real no celular e zoom de inspeção 1x/2x.

## 4. Composição e movimentos
Ordem atual: sombra → cauda → asas → pescoço → corpo/roupa/mãos → pés/sapatos → cabeça (orelhas, forma, marcações, cabelo, olhos, focinho, boca, acessório e sobreposições de cuidado). Auditar z-order antes de modificar; preservar classes e atributos de integração ou fornecer adaptador explícito.
Motor atual: PET_FRAMES, FRAME_MOTION, FRAME_FPS=10, grupos .pet-pose, .atelier-head, .atelier-tail, .pixel-wing-pose, .atelier-eyes, .atelier-eyes-shut, .atelier-eating-mouth. Não assumir que todas as ações são só spritesheets: existem movimentos CSS, gaze e eventos em app.js. Inventariar idle, olhar/piscar, locomoção, salto, voo/pouso, sono/acordar, comer/beber, banho, banheiro, carinho, brincar, saúde, acenar, nascimento e evolução, incluindo cancelamento/visibilidade.
Primeiro piloto: repouso, piscada/olhar e expressão alegre, 3 combinações e 3 fases por combinação. Ações completas na fase própria; preservar lógica e efeitos existentes. Nenhuma promessa de desempenho sem medir.

## 5. Segurança e compatibilidade
- Laboratório fora de web/ inicialmente em design/pet2-v91/lab/; sem publicação Pages ou service worker de produção. Não registrar SW nem chamar mirrorNativeValue, removeNativeValue ou rotinas de migração do runtime produtivo.
- Storage próprio de teste, por exemplo meu-pequeno-pet.lab.v91.save.v1 e rascunho próprio, ou somente memória. Nunca chamar resetSave/loadSave/persist sobre a chave produtiva; nunca limpar localStorage. Importação só de fixtures ou cópia explícita do backup, validada e não modificada na origem; sem exportar automaticamente por cima do save real. Fallback original demonstrável.
- VERSION=1 e IDs legados devem continuar válidos; não mudar schema, regras de ganho/desgaste, saúde, energia mínima, evolução, tempo de sono, interações, álbum, minijogos ou cenários aprovados. Nenhum deploy ou merge em main até autorização explícita.
- V90 continua em frente independente (#15/#24); PR #27 de interface legada deve ser revisado separadamente. Não reaproveitar branches obsoletas cegamente.
- Não criar pagamentos, compras, timers compulsivos ou punições; comunicação visual suave e voluntária.

## 6. Aprovação do primeiro pacote
Entregar arte realmente nova de corpo/cabeça/olhos/boca/focinho, variantes coerentes, fontes, manifestos, composição modular editável, comparação com o original usando os mesmos IDs/cores, capturas reais 320/390/430, combinações extremas e evidência de continuidade. Gate humano: o proprietário deve reconhecer um remake real, não um recolor. Se falhar, revisar piloto; não ampliar catálogo. Sem alegar aprovação artística ou testes físicos antes de ocorrerem.


## 7. Regra permanente e transversal — Deformação Orgânica Modular V91
Obrigatória em toda peça que permita personalização de formato: tronco, cabeça, orelhas, mãos, pés/patas, focinho, asas, cauda, cabelo, pelagens, roupas e demais componentes pertinentes. Não se limita ao tronco. Escala uniforme é válida para tamanho geral; alteração de anatomia, volume, largura ou comprimento não deve ser simulada apenas esticando/comprimindo uma imagem. Projetar silhuetas anatômicas de referência específicas de cada peça, com morph por contornos/malha ou variantes intermediárias renderizadas, conforme testes. Preservar identidade, contorno, clusters de pixel art, iluminação e sombras coerentes; recalcular âncoras, sobreposições e encaixes dependentes. Ex.: bochechas da cabeça ganham volume sem alargar olhos; orelhas alongam naturalmente preservando base; patas ganham volume sem deformar dedos. Validar extremos, estados intermediários e animações em escala real no Android antes de aprovar cada peça; reprovar distorções artificiais, perda de nitidez e encaixes incorretos. Referência atual: Tronco V3, cuja nitidez foi aprovada pelo proprietário; deformação anatômica ainda pendente. A regra prevalece sobre ajustes antigos por escala não uniforme quando usados para alterar formato. Não gerar produção em massa antes da validação. Aplicar a todos os executores e revisões do Pet 2.0. Sem alteração do jogo publicado.
