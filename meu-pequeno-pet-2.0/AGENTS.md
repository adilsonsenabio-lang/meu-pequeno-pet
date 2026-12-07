# Meu Pequeno Pet 2.0 — protocolo obrigatório
Autorizado pelo proprietário em 06/12/2026.

## Escopo
Jogo independente para Android, não substituir nem modificar o Meu Pequeno Pet original. Reutilizar integralmente os recursos aplicáveis do original e do remake, mediante inventário e validação. Trabalhar somente na branch meu-pequeno-pet-2.0 e na pasta meu-pequeno-pet-2.0. Não alterar main, outros jogos ou automações sem autorização.

## Regra de homologação e registro
A cada nova aprovação explícita do proprietário, ANTES de iniciar a próxima etapa:
1. Identificar exatamente a versão aprovada e recuperar o ZIP ORIGINAL entregue e aprovado. Não reconstruir ou substituir silenciosamente.
2. Validar ZIP: somente index.html na raiz, HTML autossuficiente e CRC íntegro. Registrar tamanho e SHA-256.
3. Arquivar o ZIP binário real em releases/DOM_Vx_y_z/ (não usar link sandbox, arquivo vazio ou base64 textual como substituto).
4. Na mesma pasta, registrar RELATORIO.md (mudanças, decisões, critérios, resultados reais, evidências, regressões, limitações, aprovação do proprietário, versão anterior e próximos passos). Incluir relatório JSON, prints/GIFs quando disponíveis e aplicáveis. Separar alegações históricas de testes efetivamente executados.
5. Atualizar ESTADO_ATUAL.md, HISTORICO.md e README.md conforme necessário. Registrar arquivos e hashes, commit e pendências. Preservar versões anteriores; não sobrescrever.
6. Conferir os arquivos no GitHub e, quando possível, recuperar o ZIP e confirmar hash. Informar links e commit ao proprietário. Se o envio binário falhar, declarar PENDENTE; não afirmar arquivamento nem avançar silenciosamente. Resolver o bloqueio ou obter autorização para prosseguir.
7. Candidatas não homologadas não entram no catálogo de aprovadas; podem ser registradas separadamente em ESTADO_ATUAL.md.

## Continuidade em novo chat
Ler AGENTS.md, ESTADO_ATUAL.md, HISTORICO.md e o RELATORIO.md da última versão aprovada. Recuperar o ZIP correspondente, validar hash, confirmar o ponto de retomada e trabalhar em uma nova cópia. Não pedir ao proprietário para repetir instruções já registradas.

## Contratos técnicos atuais
DOM + EPI, 17 categorias homologadas; canvas lógico 288×288, pixel art nearest-neighbor, escala normal 60%, exportação PNG 576×576 e idle de seis quadros 3456×576 independente de ação ativa. ZIP de teste Android somente index.html na raiz; este AGENTS.md permanece fora do ZIP. Editor compacto com pet e 17 abas acessíveis inclusive em 320×568. Ações começam automaticamente quando selecionadas; ações finitas retornam ao idle. Preservar franja adaptativa, encaixes de chapéus/chifres, 3 dedos nos modelos de mão, paletas, âncoras e artes homologadas. Pixel Art Studio V3.4: qualidade, intenção, continuidade, economia de quadros e movimentos secundários adequados. Não modificar arte aprovada sem autorização. Testar regressões, exportações e combinações representativas; distinguir Chromium de Android físico. Nunca declarar aprovação artística sem proprietário.

## Privacidade
Repositório público: registrar apenas contexto técnico relevante, decisões e instruções de projeto. Não copiar chats completos, dados pessoais, segredos ou credenciais.

## Nova direção anatômica aprovada — 07/12/2026
O proprietário aprovou a prancha conceitual rosa com três famílias completas (felina, humanoide e dragão) e explicitamente determinou preservar todo o Meu Pequeno Pet 2.0 produzido até V0.2.3, usando o novo molde. Trata-se de substituição artística incremental dentro de M2, não reinício de projeto, laboratório ou nova base de engenharia. Preservar M1/M3, as 17 categorias, lógica de cuidado e save, encaixes existentes, DOM+EPI, escala/âncora e contratos de exportação. Reconstruir cabeça e tronco comuns, braços/mãos de três dedos e pernas/pés coerentes com cada família; manter contorno, volume, expressão e reflexos da referência. Revalidar acessórios e animações, e preservar dados personalizados por migração não destrutiva. Não confundir aprovação da prancha com homologação de sprites, integração ou candidata. Referência binária e reconstrução modular ainda pendentes de registro/entrega nesta etapa. M4 permanece bloqueada; main e DOM V2.8.4 congelada intocadas.
