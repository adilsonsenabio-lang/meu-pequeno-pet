# M0 — Inventário inicial do jogo original
Fonte: árvore recursiva main no commit 77e5cc26ee22ca0bc94d43a2ceaa191897666d95. 1233 arquivos, 77.061.806 bytes de blobs (não tamanho de APK); lista completa retornada, não truncada. Inventário por caminhos, não inspeção individual de todas as imagens.

| Grupo | Arquivos | Bytes | Estratégia |
|---|---:|---:|---|
| web/assets/scenes | 39 | 16794478 | preservar cenário GIF/PNG/miniatura e escala |
| web/addons | 35 | 33514296 | revisar licenças e separar familiar/comercial |
| web/assets/sprites | 719 | 2881975 | inventariar por função, motor DOM substitui anatomia antiga, preservar demais sprites aplicáveis |
| web/assets_audios | 48 | 13134832 | reutilizar áudio aplicável, verificar direitos |
| web/assets/album-v73 e album-v87 | 89 | 221826 | reaproveitar coleção/objetos e comportamento |
| artes_aprovadas | 52 | 4281084 | fontes para evolução artística, não duplicar indiscriminadamente no APK |
| assets-src | 2 | 3162406 | fontes, não runtime por padrão |
| tests | 79 | 257437 | avaliar baseline e migrar testes por contrato |

Código identificado: web/core.js (necessidades/estado), web/storage.js e native-storage.js, web/app.js (orquestração), web/creator-session.js, web/atelier.js, web/world.js, web/scene-v63-player.js, web/album-v73.js, web/diversao-v89.js, web/pixel-pet.js e pet-frame-engine.js (adaptar para DOM), UI v88/v89, PWA e cache. Fonte original é web/ e deploy em main: não editar nem publicar. Não assumir que todos os 8 minijogos desejados já existem na main; verificar implementação.

## Arquitetura proposta
Jogo separado dentro de game/, estado e chave de armazenamento próprios, motor DOM congelado referenciado por hash, interface infantil com ícones, recursos do original reaproveitados por manifesto de proveniência. Não copiar o save do original. Desenvolvimento incremental: criação/nascimento e cuidados; cenários e eventos; álbum e mascotes; minijogos; progressão e comercial; teste físico. Arte: preservar A e proporções, efeitos separados, PNG alpha, nearest-neighbor. Revisar conteúdos de terceiros e familiares antes de distribuir. M0 não é homologação de jogo jogável.

## Base de produção ratificada
DOM V2.8.4, Banho Livre, conforme decisão mais recente do proprietário e release verificada. Não importar o banho mágico V2.8.5. M0 inventário inicial já registrado; integração ainda pendente.
