# Meu Pequeno Pet 2.0 | Cenários e identidade
Ninhobit Studio · Plano de trabalho para a [Epic #31](https://github.com/adilsonsenabio-lang/meu-pequeno-pet/issues/31) · 13/12/2026

Este registro é documentação experimental, não uma atualização jogável. Mantém a versão 1.0 e os cenários já aprovados. Projetos externos e seus motores, sprites e históricos ficam fora desta branch.

## Estado e ordem
1. A [direção M1](https://github.com/adilsonsenabio-lang/meu-pequeno-pet/blob/head-coach/pet2-v91-m1/design/pet2-v91/BIBLIA_ARTISTICA.md) já existe. Não duplicar a bíblia ou reabrir peças aprovadas.
2. Em paralelo com o núcleo, testar um único efeito ambiental no Jardim, em cópia isolada: água animada em camada independente sobre um fundo imóvel. Nenhuma alteração de colisões, saves, controles ou personalidade. Não substituir o Jardim atual.
3. Fechar o aceite técnico de [M2 #33](https://github.com/adilsonsenabio-lang/meu-pequeno-pet/issues/33) antes de iniciar a produção de peças do núcleo em [M3 #34](https://github.com/adilsonsenabio-lang/meu-pequeno-pet/issues/34). O piloto de cenário não libera esse marco.
4. Nome comercial 2.0: criar lista curta, fazer triagem nas lojas e pesquisa de termos idênticos e semelhantes no INPI. Não renomear pacote, repo, arte ou aplicativo antes da decisão. Triagem não equivale a liberação de marca.

## Contrato do piloto Jardim
- Palco quadrado lógico 320 × 320; manter enquadramento e escala do pet. Hi-Bit / Cozy Fantasy: clusters definidos, iluminação vinda do alto à esquerda, contorno colorido, sem halo.
- Guardar fonte original, PNG transparente e manifesto com ordem, duração e retângulo de cada quadro, pivô comum e local de composição. Não desenhar o pet, botão ou texto no atlas.
- Base da fonte imóvel; a água é a única coisa que se mexe. A volta do último quadro ao primeiro não desloca a base nem cria um salto visível. Sem brilho que dispute atenção com rosto, botões ou objetos tocáveis.
- Conferir o loop e a composição em 320, 390 e 430 px, com movimento reduzido oferecendo quadro estático. Em Android físico, comparar fluidez e leitura do pet com efeito ligado/desligado; registrar resultados, não estimar desempenho.
- Só depois de aprovação artística e confirmação no aparelho vale produzir mais cenários. Aprovação, integração, publicação e nome definitivo não fazem parte deste commit.

## Proteções
Sem alterações em `main`, `web/`, arte aprovada ou saves; sem deploy, merge ou APK. Usar apenas referências e ativos deste projeto. Evidências privadas permanecem fora do repositório público.
