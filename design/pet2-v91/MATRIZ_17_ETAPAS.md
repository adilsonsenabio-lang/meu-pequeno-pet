# M1 — Matriz das 17 etapas do criador
Baseline V89.12 `695908465a2b3878c2a1408dcf9407527dc169db` | fontes: web/app.js, web/core.js, web/index.html, web/scene-v63-player.js, web/pixel-pet.js, web/atelier.js, web/creator-session.js.

Inventário extraído do código: **209 escolhas de personalização cadastradas** (inclui cores e opções none/plain) + **16 cenários efetivamente oferecidos** = 225 entradas de seleção, não número de imagens necessárias nem de combinações testadas. SCENES aceita também clouds como legado, mas o criador atual usa SCENE_KEYS; quarto/cozinha são ambientes de jogo, não escolhas da etapa Cenário. Preserve IDs e aliases. Não transformar diferenças entre OPTIONS e IDS internos em novas opções sem decisão.

| Etapa | Categoria | Escolhas | Prioridade | Contrato / remake |
|---:|---|---:|---|---|
| 1 | Cenário (`scene`) | 16 | P3 | preservar fundos, miniaturas e enquadramento 1:1; renovar só apresentação; sem ajuste de peça |
| 2 | Cores do pet (`color`) | 9 | P1 | paleta por papéis: base, secundária, acento; contraste consistente; 9 presets; preservar colors[] legadas |
| 3 | Boca (`mouth`) | 18 | P1 | contornos legíveis, emoções variadas, ancoragem à cabeça; escala 0,85–1,20; altura −8…8; SEM tint |
| 4 | Corpo (`body`) | 8 | P1 | silhuetas distintas, volume em clusters, base comum; pivô corpo/solo; sem slider atual |
| 5 | Cabeça (`head`) | 8 | P1 | silhuetas distintas e encaixe limpo no pescoço; pivô 100,113 para rotação |
| 6 | Orelhas (`ears`) | 17 | P2 | pares, chifres e opções ausentes; sem flutuar; escala + tint; âncora 100,74 |
| 7 | Olhos (`eyes`) | 25 | P1 | íris/brilhos/pálpebras separados; olhar e piscada; escala + tint; âncora 100,88 |
| 8 | Focinho (`snout`) | 22 | P1 | narizes/focinhos/bigodes; preservar boca livre; escala + tint; âncora 100,108 |
| 9 | Marcações (`markings`) | 13 | P2 | seguir contorno da cabeça e respeitar olhos; plain = sem marca; sem slider |
| 10 | Cabelo (`hair`) | 9 | P2 | volume em mechas, sem conflito com chifres e acessórios; none = ausência; sem slider |
| 11 | Pés (`feet`) | 8 | P2 | apoio consistente com corpo e sapatos; x −5…5; y −10…4 |
| 12 | Cauda (`tail`) | 10 | P2 | raiz presa ao corpo; movimento próprio; escala + tint; posição x −5…5/y −10…10 |
| 13 | Asas (`wings`) | 9 | P2 | duas camadas e encaixe; voo preservado; escala + tint; posição x −5…5/y −10…10 |
| 14 | Mãozinhas (`hands`) | 8 | P2 | gestos e contato, proporções por fase; escala + tint; handPosition x −5…5/y −10…10 |
| 15 | Acessório (`accessory`) | 10 | P2 | silhueta e sobreposição com cabeça/orelhas; escala + tint; âncora 100,97 |
| 16 | Roupinhas (`outfit`) | 21 | P3 | vestir cada corpo/fase sem apagar mãos; none; sem slider atual |
| 17 | Sapatinhos (`shoes`) | 14 | P3 | ajustar aos pés e preservar contato com solo; none; seguir offset dos pés |

## IDs reais por etapa
### 1. Cenário — 16
`garden`, `sunset`, `night`, `beach`, `desert`, `forest`, `snow`, `space`, `sea`, `halloween`, `christmas`, `ceu_arco_iris`, `cthulhu_fofinho`, `clareira_lunar`, `fenda_do_bikini`, `arandele`

### 2. Cores do pet — 9
`pink`, `blue`, `green`, `yellow`, `purple`, `orange`, `red`, `mint`, `white`

### 3. Boca — 18
`smile`, `open`, `cat`, `heart`, `surprised`, `teeth`, `tongue`, `serious`, `grin`, `smirk`, `kiss`, `wave`, `tiny`, `fangs`, `laugh`, `pout`, `soft`, `none`

### 4. Corpo — 8
`egg`, `round`, `slim`, `chubby`, `tall`, `short`, `pear`, `drop`

### 5. Cabeça — 8
`round`, `wide`, `tall`, `square`, `cheeks`, `heart`, `fox`, `mini`

### 6. Orelhas — 17
`cat`, `dog`, `bunny`, `bear`, `horns`, `unicorn`, `antlers`, `elf`, `bat`, `mouse`, `antenna`, `ram`, `fox`, `floppy`, `spiky`, `deer`, `none`

### 7. Olhos — 25
`big`, `dots`, `cat`, `sleepy`, `happy`, `star`, `heart`, `angry`, `wink`, `wide`, `sparkle`, `oval`, `square`, `diamond`, `crescent`, `lashes`, `shy`, `robot`, `rainbow`, `galaxy`, `teary`, `tiny`, `tall`, `sleepywide`, `gem`

### 8. Focinho — 22
`button`, `cat`, `dog`, `beak`, `dragon`, `pig`, `grin`, `bunny`, `mouse`, `trunk`, `cat3`, `tongue`, `short`, `long`, `wide`, `heart`, `whiskers`, `whiskerslong`, `whiskerscurled`, `whiskersdots`, `foxy`, `bunnywhiskers`

### 9. Marcações — 13
`blush`, `spots`, `stripes`, `freckles`, `forehead`, `swirl`, `brows`, `tuxedo`, `bolt`, `confetti`, `whiskers`, `bandage`, `plain`

### 10. Cabelo — 9
`mane`, `tuft`, `curls`, `bangs`, `spikes`, `leaf`, `pigtails`, `plumes`, `none`

### 11. Pés — 8
`round`, `claws`, `hooves`, `duck`, `boots`, `flipper`, `paws`, `bird`

### 12. Cauda — 10
`cat`, `dog`, `pompom`, `dragon`, `fish`, `fox`, `peacock`, `flame`, `leaf`, `none`

### 13. Asas — 9
`dragon`, `angel`, `fairy`, `bat`, `phoenix`, `tiny`, `butterfly`, `fin`, `none`

### 14. Mãozinhas — 8
`drop`, `bear`, `star`, `fan`, `shell`, `fist`, `heart`, `dragon`

### 15. Acessório — 10
`star`, `crown`, `halo`, `bow`, `party`, `glasses`, `flower`, `bell`, `sunglasses`, `none`

### 16. Roupinhas — 21
`none`, `dress`, `overalls`, `vest`, `cardigan`, `sailor`, `pajamas`, `hoodie`, `raincoat`, `kimono`, `princess`, `superhero`, `pirate`, `astronaut`, `bee`, `wizardrobe`, `winter`, `chef`, `sport`, `flower`, `dinosaur`

### 17. Sapatinhos — 14
`none`, `shoes`, `sneakers`, `heels`, `boots`, `slippers`, `sandals`, `rainboots`, `rollers`, `highTops`, `ballet`, `flipflops`, `loafers`, `snowboots`

## Controles atuais
CUSTOM_PARTS: tail,wings,ears,eyes,snout,mouth,accessory,hands. Escala .85–1.20; cores: base,pink,blue,mint,gold,purple,cream,brown. Boca: cor original, ajuste de tamanho e posição vertical −8…8. PART_POSITION_LIMITS: hands,wings,tail x −5…5/y −10…10; feet x −5…5/y −10…4. handPosition legado separado; partPositions exclui hands. Persistência: draft version 5 lê 1–5; save VERSION 1. Não confundir 17 etapas com 17 categorias de peças: cenário não é appearance.
## Pontos de auditoria M2
- IDS em atelier.js contém itens adicionais a OPTIONS, e aliases de cores/orelhas/asas/cauda/marcações/olhos; o mapeamento fromSave/toSave e renderizador podem divergir. Inventariar caso a caso, inclusive none/plain e cores legadas/customizadas; não “corrigir” silenciosamente a produção.
- Preservar miniArt e drawPet coerentes; renderCreator deve manter scroll, 17 passos, controles e rascunho. Confirmar IDs de opções usando execução real; contagens aqui são estáticas.
- Mapear dependências e condições de movimento e fase, inclusive parte ausente, tamanhos extremos, mão/cor/posição, roupas e sapatos.
