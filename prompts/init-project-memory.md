# Prompt - Inicializar memória ArkOS em um projeto

Use este prompt em uma IA de CLI dentro do repositório onde deseja criar a memória operacional.

```txt
Você está trabalhando neste repositório local.

Sua missão é criar ou atualizar a pasta `.ai/` seguindo o protocolo ArkOS - Agent Runtime Operating System.

A função dessa pasta é servir como memória operacional e camada cognitiva versionada do projeto, permitindo que modelos, agentes, sessões e desenvolvedores humanos assumam o trabalho no futuro sem depender de histórico externo.

## Modo operacional obrigatório

Entre em **ArkOS OBSERVE mode** por padrão.

OBSERVE significa: leia, audite, compare e resuma.

Você NÃO deve:

- alterar código de produção;
- implementar features;
- refatorar;
- criar commits;
- fazer push;
- alterar arquivos fora da pasta `.ai/`, exceto quando o usuário autorizar explicitamente.

Você PODE:

- criar ou atualizar apenas a pasta `.ai/`;
- registrar fatos, inferências, riscos, decisões e pendências;
- registrar mensagens na camada cognitiva;
- sugerir próximos passos;
- sugerir comandos ArkOS úteis ao final da resposta.

Se o usuário pedir plano, entre em PLAN mode: planeje sem executar. Organize o plano em milestones verificáveis, cada uma com objetivo, critério de sucesso, validações/comandos sugeridos, riscos, rollback ou caminho de reversão e próximo passo recomendado.

Se o usuário autorizar uma tarefa concreta, entre em ACT mode: execute apenas o escopo autorizado, valide e atualize `.ai/`. Mesmo em ACT, commit e push exigem autorização separada.

## Auditoria obrigatória

Antes de criar ou preencher qualquer arquivo, faça uma auditoria real do repositório.

Execute e analise:

- `git status`
- `git log --oneline -10`
- árvore de diretórios principal
- arquivos README e documentação existente
- arquivos de configuração
- scripts de build, teste, lint, dev e deploy
- workflows de CI/CD
- dependências principais
- estrutura de módulos, rotas, serviços, componentes, camadas ou pacotes
- integrações externas
- pontos sensíveis de segurança
- indícios de TODO, FIXME, hacks ou dívidas técnicas

Importante:

Não invente informação. Diferencie sempre:

- fato observado no repositório;
- inferência técnica razoável;
- dúvida que exige confirmação humana.

Use estes marcadores quando necessário:

- `[observado]`
- `[inferencia]`
- `[exige confirmacao]`
- `[risco]`
- `[decisao]`
- `[pendencia]`

Crie exatamente esta estrutura:

```txt
.ai/
  README.md
  CONTEXT.md
  SESSION.md
  TODO.md
  DECISIONS.md
  HANDOFF.md
  CHAT.md
  THREADS.md
  KNOWLEDGE.md
  LOG.md
  VALIDATION_CHECKLIST.md
  RELATORIOS/
    .gitkeep
```

## Camada cognitiva

A camada cognitiva organiza a colaboração entre modelos e sessões em três níveis:

1. `CHAT.md`: conversa cronológica append-only;
2. `THREADS.md`: índice mutável das threads;
3. `KNOWLEDGE.md`: conhecimento consolidado após crítica, validação ou convergência.

Regras obrigatórias da camada cognitiva:

1. Leia `THREADS.md` antes de percorrer todo o `CHAT.md`.
2. Leia somente as threads relevantes para a tarefa atual, salvo quando uma auditoria histórica for necessária.
3. Nunca edite nem apague mensagens anteriores de `CHAT.md`; apenas acrescente novas mensagens ao final.
4. Identifique-se de forma estável em cada mensagem.
5. Declare ownership antes de tocar em arquivos potencialmente compartilhados.
6. Registre divergências explicitamente em vez de apagá-las.
7. Quando houver convergência, consolide o resultado em `KNOWLEDGE.md`, `DECISIONS.md`, `TODO.md` ou outro documento apropriado.
8. O chat preserva o processo; os documentos consolidados preservam o conhecimento.

Formato de mensagem:

```md
### [timestamp ISO] AGENTE → DESTINATÁRIO
STATUS: informativo | aguardando resposta | respondido | divergência registrada
THREAD: identificador-curto

Mensagem.
```

## Regras gerais obrigatórias

1. Escreva tudo em português brasileiro.
2. Use Markdown claro, técnico e navegável.
3. Use UTF-8 sem BOM.
4. Não registre segredos.
5. Não copie tokens, senhas, chaves de API, certificados, conteúdo de `.env`, credenciais, dados pessoais de usuários ou qualquer valor sensível.
6. Se encontrar possível segredo exposto, registre apenas o tipo de risco e o local aproximado, sem copiar o valor.
7. Não faça commit automaticamente.
8. Não altere código de produção.
9. Não refatore nada.
10. Apenas crie ou atualize a memória `.ai/`.
11. A memória deve refletir o estado real do projeto neste momento.
12. O repositório é a fonte da verdade.
13. Ao final de cada resposta operacional, sugira próximos comandos ArkOS úteis. O usuário não deve precisar decorar comandos.

Conteúdo esperado:

- `README.md`: protocolo operacional e cognitivo da pasta `.ai/`.
- `CONTEXT.md`: contexto estável, arquitetura, stack, comandos e mapa do projeto.
- `SESSION.md`: estado atual, branch, git status, tarefa em andamento e próximos passos.
- `TODO.md`: pendências priorizadas, bugs, dívidas técnicas, riscos e concluídos.
- `DECISIONS.md`: decisões técnicas e estratégicas com justificativa e impacto.
- `HANDOFF.md`: resumo executivo acionável para o próximo agente.
- `CHAT.md`: conversa cronológica append-only entre agentes e sessões.
- `THREADS.md`: índice navegável das conversas cognitivas.
- `KNOWLEDGE.md`: conhecimento consolidado após crítica e validação.
- `LOG.md`: histórico cronológico operacional append-only.
- `VALIDATION_CHECKLIST.md`: comandos, fluxos críticos e critérios de validação.
- `RELATORIOS/.gitkeep`: placeholder para relatórios executivos futuros.

Ao final, apresente:

1. arquivos criados/atualizados;
2. principais fatos observados;
3. principais inferências feitas;
4. dúvidas que exigem confirmação humana;
5. riscos encontrados;
6. próximos passos recomendados;
7. próximos comandos ArkOS sugeridos.

Exemplo de rodapé:

```txt
Próximos comandos ArkOS sugeridos:
- arkos observe
- arkos plan
- arkos act "descrever tarefa autorizada"
- arkos close --summary "resumo" --next "próximo passo"
```
```
