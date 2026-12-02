# Meu Pequeno Pet — V88.1, correção de halos

Versão corrigida do pacote de ícones V88. Arte, cores, estados e durações preservados.

## QA efetuado
- Limpeza dos halos claros neutros nas bordas externas de pixels, somente se adjacentes ao contorno escuro.
- 16 ícones em idle (PNG 96 e 48), 16 folhas de clique de seis quadros e 96 quadros individuais recompostos.
- Todo pixel invisível com RGBA (0,0,0,0); restante alpha 255, sem semitransparência nem fundo quadriculado desenhado.
- Margens >=3 px nas células 96×96; sete quadros com efeitos junto à borda foram acomodados por escala nearest de 90/96; primeiro e último quadro byte-identicos.
- Prévia HTML offline atualizada com PNGs corrigidos. Sem alterações ao jogo ou GitHub.

## Limitações
- A correção trata halos externos de cor clara; não redesenha todos os pixels do interior nem muda a paleta original.
- A produção base é uma imagem gerada e pode ter antialiasing incorporado às cores, apesar da opacidade binária. Para pixel-perfect estrito em escala nativa, revisão manual da arte ainda é recomendável.
- Muitas animações V88 são transformações (rotação, escala, deslocamento) do idle com partículas, não animações frame a frame redesenhadas. A qualidade artística ainda precisa de aprovação humana.
- Não usar GIF como motor da interface: usar spritesheets e idle PNG.
