# Diversão V89 · laboratório visual

Abra **index.html** diretamente em um navegador após obter a branch inteira. A página lê as imagens e o áudio por caminhos relativos do próprio jogo. Começa com o pet bebê rosa padrão e som desligado. As escolhas duram somente enquanto esta página está aberta.

| Experiência | O que experimentar |
|---|---|
| Bolhas Encantadas | Toque em cinco bolhas em qualquer ordem. O pet olha e salta, e o símbolo visível se espalha em três partículas. A próxima rodada começa ao tocar em Mais bolhas. |
| Jardim das Surpresas | Escolha a flor, o cogumelo ou a árvore pelos ícones. Toque em um vaso para plantar e novamente para regar. A gota identifica o broto que precisa de água. Toque no resultado para liberar aquele vaso. Os outros dois mantêm o estado. |
| Festa dos Amiguinhos | Toque nos retratos para convidar os amigos do Álbum. Dragãozinho salta com estrelas, Axolote balança com gotas, Fantasminha sobe com corações e Cogumelinho gira com flores. Festa! anima o grupo. |
| Espelho do pet | Compare o Original, A · Doce (bochechas e reflexo) e B · Vivo (pose inclinada, cauda levantada e piscada). Volte por Original a qualquer momento. A escolha acompanha as cenas nesta sessão. |

**Recursos.** O desenho do bebê em pet.js veio de DEFAULT_APPEARANCE, fromSave e pixelPet na base c594fce. Os cenários usam as imagens estáticas de jardim, praia e pôr do sol do jogo. Os quatro amigos e a flor usam as folhas de quatro quadros do Álbum V87. O som opcional reutiliza brincar01.mp3. Vasinhos e plantas usam pictogramas de sistema, cuja aparência varia entre dispositivos.

**Revisão visual.** Cada prancha reúne capturas reais da interface. As imagens são da área do protótipo, sem a moldura do navegador.

- [320 px](capturas/telas-320.webp) · [390 px](capturas/telas-390.webp) · [430 px](capturas/telas-430.webp)
- [Original, A e B em 390 px](capturas/espelho-390.webp)

**Validação.** Chrome Headless Shell 158.0.8127.88 com sandbox. Nas três larguras, testados toque nos cinco alvos, nova rodada voluntária, escolha de três sementes, plantio, rega, replantio, quatro convites, festa coletiva, retorno e seleção das três aparências por teclado. Nas telas capturadas, todos os botões visíveis mediram pelo menos 44 × 44 CSS px e a página coube na largura. Nenhuma exceção JavaScript observada. As capturas usam movimento reduzido. Testes adicionais verificaram flutuação em movimento normal, pausa e retomada CSS ao simular visibilitychange e estado do botão de som. A audição do efeito, Android físico e compreensão por uma criança aguardam teste humano.

**Decisões do proprietário.** As três brincadeiras e cada opção do espelho podem ser avaliadas separadamente. O laboratório permite experimentar livremente. A energia de entrada, os saves e a integração com o PWA pertencem à implementação de runtime. A referência do espelho é o bebê padrão, sem leitura de um pet pessoal.
