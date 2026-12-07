# DOM V2.8.4 — homologação final e base de produção
07/12/2026. O proprietário determinou expressamente retomar a V2.8.4 (Banho Livre), enviando o ZIP e HTML originais, em substituição à escolha anterior V2.8.5. Laboratório encerrado; V2.8.5 preservada apenas como histórico.

## Verificação atual dos arquivos originais
- ZIP: 326211 bytes, SHA-256 6d6c01ddb4211acf3c7bb39ddd81aaf46dd870f81e502b332f8b8adc6e0f31ca; blob Git ade791dddcd3bc952e24795d0645f038aa6b36e9.
- HTML: 2125619 bytes, SHA-256 ef4e83e82be9543d769787ad929a6fc55a3d6fef9f29960b25c3d04aef9e4628; blob Git fd945713f39a3b1b1693bd4e1ade60f94d1959ef.
- Ambos os SHA-256 coincidem com o relatório original da candidata. CRC PASS, uma única entrada index.html na raiz, igualdade byte a byte com HTML standalone PASS. Inspeção estática não encontrou src/href externos em script/link/img; não é novo teste de navegador.
- Objetos Git criados a partir dos bytes recebidos, com SHA de blob idêntico ao calculado localmente. Nenhuma reconstrução.

## Testes anteriores e limites
O [relatório original](../../candidatas/DOM_V2_8_4/RELATORIO.md) registra 42/42 regressões idênticas, 128/128 amostras do banho sem recorte, cinco exportações idle iguais e 17 abas em Chromium. Não reexecutados nesta homologação; Android físico não testado. GIFs/prints/auditoria anteriores não foram anexados nesta entrega; não substituir por evidência da V2.8.5.

## Próxima fase
M0 inventário e integração independente em game/, persistência isolada, preservar 17 categorias, DOM+EPI, paleta A.1.0, banho livre sem banheira, escala e exportações. Pixel Art Studio V3.4. Não alterar main, saves reais ou publicar. A próxima entrega será do jogo, não laboratório.

## Conferência remota pós-commit
Commit de arquivamento b38b1e92872dfa42602d69795952fe0792264f2a. ZIP e HTML recuperados via GitHub e comparados byte a byte com os originais (base64 canônico igual): PASS para ambos. Tamanhos e blobs Git conferidos. Main permaneceu 77e5cc26ee22ca0bc94d43a2ceaa191897666d95. Homologação documental e de integridade concluída; Android físico continua pendente.
