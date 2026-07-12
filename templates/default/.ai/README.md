# `.ai/` — Memória Operacional e Camada Cognitiva ArkOS

Esta pasta implementa o protocolo ArkOS neste projeto.

Ela existe para permitir que agentes de IA e humanos mantenham continuidade operacional entre sessões, sem depender de histórico externo, memória implícita ou de um único modelo.

Além da memória operacional, o ArkOS oferece uma camada cognitiva de colaboração entre agentes:

- `CHAT.md`: conversa cronológica append-only;
- `THREADS.md`: índice mutável das conversas;
- `KNOWLEDGE.md`: conhecimento consolidado após crítica, validação ou convergência.

## Ordem de leitura obrigatória

Ao iniciar uma sessão, leia nesta ordem:

1. `HANDOFF.md`
2. `SESSION.md`
3. `CONTEXT.md`
4. `TODO.md`
5. `DECISIONS.md`
6. `THREADS.md`
7. `KNOWLEDGE.md`
8. trechos relevantes de `CHAT.md`
9. `VALIDATION_CHECKLIST.md`
10. `LOG.md`, se precisar de histórico detalhado

Depois rode:

```bash
git status
git log --oneline -10
```

Compare a memória com o estado real do repositório.

## Ordem de atualização ao encerrar

Ao final de uma sessão relevante, atualize nesta ordem:

1. `CHAT.md`, se houve interação, pergunta, crítica ou coordenação entre agentes
2. `THREADS.md`, se uma thread mudou de estado
3. `KNOWLEDGE.md`, se houve conclusão estável
4. `SESSION.md`
5. `TODO.md`
6. `DECISIONS.md`, se houver decisão nova
7. `VALIDATION_CHECKLIST.md`, se houver mudança de validação
8. `HANDOFF.md`
9. `LOG.md`

## Protocolo de conversa entre agentes

`CHAT.md` é append-only. Mensagens anteriores não podem ser editadas ou apagadas.

Cada mensagem deve conter:

```md
### [timestamp ISO] AGENTE → DESTINATÁRIO
STATUS: informativo | aguardando resposta | respondido | divergência registrada
THREAD: identificador-curto

Mensagem.
```

Antes de tocar em arquivos potencialmente compartilhados, declare ownership no chat. Quando uma discussão convergir, consolide o resultado no documento adequado. O chat preserva o raciocínio coletivo; ele não substitui a fonte da verdade.

## Regras de segurança

Nunca registre:

- tokens;
- senhas;
- chaves de API;
- certificados;
- conteúdo de `.env`;
- credenciais;
- dados pessoais sensíveis;
- strings de conexão privadas.

Se encontrar segredo exposto, registre apenas o risco e o local aproximado, sem copiar o valor.

## Marcadores semânticos

Use:

- `[observado]` para fatos confirmados no repositório;
- `[inferência]` para conclusões prováveis;
- `[exige confirmação]` para dúvidas que exigem humano;
- `[risco]` para riscos técnicos, operacionais ou de segurança;
- `[decisão]` para decisões relevantes;
- `[pendência]` para ações abertas.

## Estrutura

| Arquivo | Função |
|---|---|
| `CONTEXT.md` | Contexto estável, arquitetura e mapa do projeto |
| `SESSION.md` | Estado atual da sessão e próximos passos |
| `TODO.md` | Pendências priorizadas e dívidas técnicas |
| `DECISIONS.md` | Decisões técnicas e estratégicas |
| `HANDOFF.md` | Transferência para o próximo agente |
| `CHAT.md` | Conversa cronológica append-only entre agentes e sessões |
| `THREADS.md` | Índice navegável das conversas cognitivas |
| `KNOWLEDGE.md` | Conhecimento consolidado após crítica e validação |
| `LOG.md` | Histórico cronológico operacional append-only |
| `VALIDATION_CHECKLIST.md` | Testes, comandos e fluxos críticos |
| `RELATORIOS/` | Relatórios executivos datados |

## Princípio central

O repositório é a fonte da verdade. Se a memória ou a conversa contradisserem o código, atualize a memória, registre a divergência ou valide antes de agir.
