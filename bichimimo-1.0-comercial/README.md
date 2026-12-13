# Bichimimo 1.0 Comercial — código de referência do APK
Ninhobit Studio · recuperação em 13/12/2026.

Fonte: `Bichimimo-1.0-Comercial-Teste.apk`, SHA-256 `a7d71500b86b4e43154265139f765c685e6fb5f3b670edcf691c4914ee33efd6`.
As cópias em `codigo/` preservam os bytes do pacote instalado. Esta pasta
não é um projeto Android assinável e não é um site publicado. Não substitui
o diretório `web/` da main.

## Onde mexer
- `index.html`: entrada do jogo e carregamento dos módulos.
- `album-v73.js`, `album-v87.js`, CSS do álbum: catálogo e apresentação.
- `app.js`: comportamento das interações e registro do aceno.
- `pet-frame-engine.js`, `pet-frames.js`, `pixel-pet.js`,
  `pixel-motion.css`: quadros, renderização e movimento.
- `interactions.js`, `storage.js`, `native-storage.js`: integração e saves
  existentes; não usar saves reais como fixtures.

## Como reproduzir a base completa
Extraia `assets/public/` de sua cópia do APK verificado para uma pasta separada,
preservando os caminhos; sirva a pasta na origem local, não em GitHub Pages.
O manifesto `manifesto-apk.json` cataloga todos os 1.140 arquivos web do APK,
inclusive mídias, sem reenviar mídia, instalador, binários nativos ou assinatura
ao repositório público. `manifesto-codigo.json` identifica as 13 cópias nesta pasta.
Não misturar com a edição Familiar, com a V2 ou com o DOM.
A comparação com a main mostra que o HTML, app.js e pixel-pet.js divergem;
o álbum e pet-frame-engine.js coincidem nos arquivos verificados.
