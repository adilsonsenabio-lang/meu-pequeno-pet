# MEU PEQUENO PET — DIVERSÃO V89: laboratório de brincadeiras
**Direção criativa preliminar do Head Coach · 1 dez 2026 · Aprovação pendente do proprietário**

## Intenção
Substituir a navegação complicada da antiga aba **Diversão** por brincadeiras táteis, intuitivas, variadas e diretamente conectadas ao pet. O jogo é para criança de quatro anos que ainda não depende de leitura. Uma boa interação tem resposta imediata visível, um pequeno ciclo completo, liberdade de repetir/sair e participação do pet. Recompensa = alegria, expressão e criação, **não** pressão de tempo, streak, ranking, loot box ou tela compulsiva.

O que preservei da auditoria real de `main`:
- O pet nasce, cresce e é customizável; `web/app.js` tem `diversaoPages()`, `renderActivityPanel()`, `openDiversao()`, `launchActivity()` e `finishActivity()`. Os minijogos antigos e seus IDs permanecem internamente até migração segura.
- A aba atual separa **Brinquedos, Surpresas, Atividades** em múltiplas páginas; algumas atividades são simples alvos de três toques ou sequência de ícones. Precisamos de brincadeiras com consequências visuais no mundo.
- Energia: `canPlay(save)` exige 30% para iniciar minijogo. **Mostrar a aba é permitido com menos energia**; exibir mensagem clara e botão de descanso para tentar mais tarde, sem parecer travado.
- Preservar ÁLBUM V87, os quatro amigos novos, 13 cenários, gráficos/aparência customizável do pet, todos os IDs e `save.version=1`, PWA offline, alvos maiores para Android 320/390/430.

## Nova aba: 1 tela, 3 portas grandes
Cada porta é um cartão ilustrado com nome curto (sem leitura obrigatória), cena animada em baixa intensidade, reação do pet ao tocar e botão de voltar único. No alto: pet como anfitrião da diversão. No rodapé: "Voltar" sempre fácil. Botões de acesso devem responder mesmo se a energia estiver baixa, com orientação de sono apenas na tentativa de começar.

### A. 🫧 Bolhas Encantadas — prioridade 1
**Entrada:** pet encontra bolhas coloridas. Aparecem inicialmente 4–6 bolhas grandes, com posições e tempos suavemente diferentes; nenhuma corrida contra relógio.

**Toque:** a bolha estoura com 3–5 partículas brilhantes em pixels e som curto opcional; o pet aponta os olhos para o toque, dá um pulinho ou estende a patinha. Bolhas menores podem conter uma estrelinha ou borboleta **visível antes de tocar**, sem esquema de recompensa aleatória compulsiva.

**Ciclo:** depois de várias bolhas, floresce uma pequena chuva alegre; a criança escolhe "Mais bolhas" ou "Sair". Sem pontuação punitiva, nenhuma perda se interromper.

**Aceite:** tocar em bolha diferente gera microvariação; tocar fora não causa erro; resposta perceptível imediata; cabem toques grossos no celular; `prefers-reduced-motion` desliga flutuação mas preserva bolhas clicáveis.

### B. 🌱 Jardim das Surpresas — prioridade 2
**Entrada:** 3 vasinhos vazios e um regador grande. Uma sementinha dança devagar; o pet acompanha.

**Toques/gestos:** escolher sementinha → tocar no vaso → molhar com um único toque (arrastar é **opcional**, não obrigatório) → brota uma flor, cogumelinho ou miniárvore com 2–4 quadros de crescimento. Pet cheira, celebra, procura uma joaninha.

**Variação:** três aparências distintas, sem aleatoriedade frustrante. A criança pode plantar de novo livremente; deixar jardim no meio não atrapalha saves.

**Aceite:** sequência compreensível por imagens, sem tutorial escrito longo; animação suave; gestos funcionam com touch e teclado; botões para regar e replantar.

### C. 🎉 Festa dos Amiguinhos — prioridade 3
**Entrada:** quatro mascotes já integrados no Álbum — Dragãozinho, Axolote, Fantasminha e Cogumelinho — em roda com o pet.

**Interação:** tocar cada amigo desencadeia gesto próprio: dragão sopra confetes brilhantes sem fogo perigoso, axolote faz gotinhas, fantasminha flutua e dá "oi", cogumelinho gira e brota flores; o pet retribui cada ação e pode dar as mãos/acenar. Botão central "Festa!" faz uma celebração coletiva breve.

**Ciclo:** livre, sem botão de vitória. A mesma brincadeira tem pequenas mudanças de pose/posição para não parecer repetida.

**Aceite:** spritesheets autênticas (4 quadros V87 ou novas aprovadas), efeito não obscurece o pet e não duplica elementos dos cenários. Se sprite extra estiver indisponível, apontar placeholder e não declarar arte concluída.

## Backlog adicional, somente após qualidade das três
**Caça às Estrelinhas:** seguir brilho suave pelo cenário; achar, decorar e celebrar, sem cronômetro. **Ateliê de Fantasias Rápidas:** experimentar acessórios leves durante a brincadeira, sem gravar mudanças reais da aparência até confirmação.

## Pet 2.0: beleza sem trocar de identidade
**Regra emocional:** manter o pet atual como opção padrão. O dono já gosta dele. O remake é somente beauty pass opcional, com comparativo A/B e retorno por um toque.
- **Proposta A "Doce Polido"**: mesma silhueta, olhos e estrela do peito; limpeza de pixels, contorno mais regular, reflexos pequenos, bochechas suaves, expressões mais vivas. Não alterar editor de peças.
- **Proposta B "Mais Vivo"**: a mesma base, mas olhos piscam sutilmente, cabeça inclina e o corpo respira no idle; animação de comemoração (salto baixo, bochechas coradas), não adicionar braços/pernas fixos nem mudar DNA do pet.
- Aprovação separada para A, B ou **manter pet atual**. Nunca alterar aparência dos saves existentes sem teste ou consentimento.

## Direção gráfica/técnica
**Cute Modern Pixel Art / Hi-Bit**, fundo pastel com contraste; bordas nítidas, sprites RGBA pixel perfect, 3D desnecessário; *feedback suave e imaginativo*, não partículas cobrindo a tela; desenhos com silhueta forte no tamanho real do celular. Acessibilidade: 44×44 px mínimos de alvo, sem depender de texto, animação reduzida, estados de foco/pressed, som mudo como opção, offline completo.

Cada minijogo precisa de **arquivo efetivo e demonstração testável**, com captura real e limitação reconhecida. Não chamar documentação de jogo. Reusar status/ciclo `flow`/cancelamento da aplicação, sem timers órfãos ou mudança destrutiva no save; preservar progressão bebê→adulto, cuidado e economia de bateria. Quando criança sair, retornar à tela anterior preservando pet e cenário.

## Aprovação prevista
- **Aceitar/recusar separadamente** cada um dos três minijogos.
- **Aceitar/recusar** Pet 2.0 A e B, ou manter original.
- Integrar e publicar em `main` só **após o proprietário aprovar** as propostas e confirmar funcionalidade de preview. Nenhuma alteração de produção nesta fase.
- Fila: [WORK #10](https://github.com/adilsonsenabio-lang/meu-pequeno-pet/issues/10) arte/UX e [CODEX #11](https://github.com/adilsonsenabio-lang/meu-pequeno-pet/issues/11) implementação/testes. Branches independentes; não conflitar com arte da V88.4 ou PR #1 antigo.
