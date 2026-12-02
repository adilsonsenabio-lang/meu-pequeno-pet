# Integração do Álbum V87 e dos ícones V88.1 — Meu Pequeno Pet

**Origem artística:** PR #5, branch `art/album-v87-icones-v88-1-aprovados`, SHA de entrega `10c83555a8ae97d6bdbf29502ebdfb4f6c3dd7e8`.

**Estado desta entrega:** integração de código e assets em branch isolada; **não houve merge em main nem publicação**. O proprietário autorizou executar a integração, mas o QA em navegador/Android e de save real ainda precisa ser feito antes de publicação.

## O que foi integrado

- **Álbum V87:** 19 folhas PNG RGBA de 192×48 (4 quadros de 48×48), em `web/assets/album-v87/`.
- **Ícones V88.1:** 16 PNGs idle 48×48 e 16 folhas de clique PNG RGBA 288×48, em `web/assets/ui-v88/`.
- `web/album-v87.js` lista 15 IDs antigos + 4 novos e renderiza as folhas da V87.
- `web/album-v87.css` anima quatro poses no ciclo total de 990 ms, com tempo relativo aproximado ao manifesto.
- `web/ui-v88.js` injeta apenas camadas visuais nos botões existentes, escuta os cliques sem cancelar seus handlers e retorna ao idle em cerca de 605 ms; observa botões dinâmicos.
- `web/ui-v88.css` apresenta seis quadros em 595 ms e respeita movimento reduzido.
- `web/app.js` troca o render do Álbum, mantém o arrasto, posicionamento, interação e exclusão existentes, preserva `save.decorations[].kind` e passa a mostrar 19 itens.
- `web/index.html` carrega os módulos e as folhas, com nova versão de query para atualização online.
- `tests/album-v87-ui-v88.test.mjs` acrescenta auditoria de IDs, arquivo PNG, tamanho, RGBA e vínculos não destrutivos.

**Nenhuma alteração:** progressão, necessidades, cenas 320×320, dados de save, chave de armazenamento, pet principal ou rotinas de publicação.

## Verificação efetivamente feita por inspeção do GitHub

- Conferidos 19 arquivos do Álbum, 16 ícones parados e 16 folhas de clique na árvore da branch.
- Conferidos cabeçalhos PNG: V87 = 192×48, V88 idle = 48×48, V88 clique = 288×48, tipo PNG RGBA 6.
- Inspecionadas as duas prévias visuais entregues no PR #5, com leitura reconhecível e paleta estilística coerente.
- Conferidas referências de carregamento e ID de cada arquivo, sem itens ausentes.

## Testes exigidos antes de liberar main

```sh
node --check web/app.js
node --check web/album-v87.js
node --check web/ui-v88.js
node --test tests/album-v87-ui-v88.test.mjs
npm test
python3 scripts/update_sw.py
python3 scripts/verify_pages.py
npm run test:pwa
npm run dev
```

Após abrir no navegador, testar em 320, 390 e 430 px: abrir Álbum, tocar e arrastar qualquer item para o cenário, adicionar duas unidades, interagir, remover, mudar de cômodo, salvar e reabrir dados antigos; testar Comida/Água/Banho/Banheiro/Sono/Carinho/Diversão e navegação, ícone idle após toque, teclado/acessibilidade, modo reduzido, pausa, Android e offline. A suíte histórica tem falhas conhecidas anteriores; comparar baseline, não atribuir regressão sem isolar causa.

**SW/PWA:** o pipeline de GitHub Pages já executa `scripts/update_sw.py` automaticamente antes de publicar. Como main não foi alterada, o cache da versão pública não foi atualizado; fazer este passo nos testes locais.

**Critério para publicar:** PR revisado, testes registrados, cenários e saves preservados e decisão do proprietário. Não realizar merge ou deploy com QA pendente.
