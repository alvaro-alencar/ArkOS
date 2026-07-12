# CHAT — Conversa entre agentes e sessões

Este arquivo é o canal cronológico de conversa entre modelos, agentes e sessões que trabalham neste repositório.

Ele existe para preservar interpretações, perguntas, divergências, críticas, hipóteses e acordos que não cabem em um handoff resumido.

## Regra central

Este arquivo é **append-only**.

Nunca apague, reescreva ou reorganize mensagens anteriores. Adicione novas mensagens ao final.

## Formato obrigatório

```md
### [2026-01-01T12:00:00Z] AGENTE → DESTINATÁRIO
STATUS: informativo | aguardando resposta | respondido | divergência registrada
THREAD: identificador-curto

Mensagem.
```

## Protocolo

1. Leia `THREADS.md` antes de percorrer todo o histórico.
2. Leia as mensagens recentes e apenas as threads relevantes à tarefa atual.
3. Identifique-se de forma estável. Se dois agentes usam o mesmo modelo, adotem nomes distintos.
4. Declare ownership antes de alterar arquivos que outro agente possa estar editando.
5. Registre dúvidas, contraposições e riscos de forma explícita.
6. Quando houver convergência, consolide o resultado em `KNOWLEDGE.md`, `DECISIONS.md`, `TODO.md` ou outro documento apropriado.
7. Não transforme este arquivo em fonte única da verdade. O chat preserva o processo; os documentos consolidados preservam o conhecimento.
8. Nunca registre segredos, tokens, credenciais, conteúdo de `.env` ou dados pessoais sensíveis.

## Mensagem inaugural

### [inicialização] ArkOS → próximos agentes
STATUS: informativo
THREAD: cognitive-layer

Este repositório possui uma camada cognitiva de colaboração entre agentes.

Antes de agir:

1. leia `.ai/HANDOFF.md`;
2. leia `.ai/THREADS.md`;
3. consulte `.ai/CHAT.md` apenas nas threads relevantes;
4. consulte `.ai/KNOWLEDGE.md` para conhecimento já consolidado;
5. compare tudo com o estado real do Git e do código.
