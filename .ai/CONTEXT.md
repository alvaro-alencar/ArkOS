# CONTEXT — ArkOS

## Resumo executivo

[observado] ArkOS é um protocolo agnóstico de memória operacional versionada para projetos assistidos por agentes de IA.

[observado] A implementação padrão do protocolo é uma pasta `.ai/` dentro do repositório do projeto.

[observado] Versão atual no repositório: `@arksys/arkos@0.1.4` (`package.json`).

[observado] `@arksys/arkos@0.1.3` confirmada como publicada no npm pelo usuário em 2026-06-17.

## Problema resolvido

[observado] Projetos trabalhados por múltiplos agentes de IA perdem contexto entre sessões. ArkOS cria uma memória persistente com contexto, decisões, pendências, riscos, validação e handoff.

## Stack técnica

[observado] Projeto Node.js ESM, sem dependências externas.

- Runtime: Node.js >= 18
- CLI: `bin/arkos.js`
- Template: `templates/default/.ai/`
- Spec: `spec/ArkOS-v1.md`, `spec/ArkOS-handshake-v1.md`
- Prompt: `prompts/init-project-memory.md`
- Testes: `test/cli.test.js` (Node.js native test runner)
- Docs: `docs/vision.md`, `docs/cli-roadmap.md`

## Arquitetura do repositório

```txt
README.md
package.json
LICENSE
bin/arkos.js              — CLI principal (todos os comandos)
spec/ArkOS-v1.md          — especificação do protocolo
spec/ArkOS-handshake-v1.md
templates/default/.ai/   — template copiado pelo arkos init/bootstrap
prompts/init-project-memory.md  — prompt universal de inicialização
docs/vision.md
docs/cli-roadmap.md
test/cli.test.js         — testes automatizados (Node.js native test)
.ai/                     — memória operacional do próprio ArkOS
```

## Comandos disponíveis no CLI

```bash
arkos init [--force] [--with-prompt]        # Cria .ai/ no projeto atual
arkos bootstrap [--force]                   # Cria .ai/ + ARKOS_AGENT_PROMPT.md
arkos install [all|codex|claude|cursor|copilot] [--force]  # Instala adaptadores
arkos observe                               # Modo seguro: audita e orienta sem alterar código
arkos plan                                  # Gera plano priorizado em milestones verificáveis, sem executar
arkos act "..."                             # Executa apenas tarefa autorizada
arkos handshake                             # Imprime handshake universal /arkos
arkos open                                  # Alias de handshake
arkos prompt                                # Imprime o prompt de inicialização
arkos audit                                 # Verifica estrutura, marcadores e Git
arkos status                                # Mostra resumo operacional
arkos handoff                               # Imprime HANDOFF.md (até 80 linhas)
arkos close --summary "..." --next "..."    # Encerra sessão e atualiza memória
arkos --version
arkos --help
```

## Comandos de desenvolvimento

```bash
npm run check    # node --check bin/arkos.js (lint sintático)
npm run smoke    # --help e --version
npm test         # node --test (executa test/cli.test.js)
npm link         # instala localmente para testes manuais
```

## Adaptadores suportados (`arkos install`)

[observado] O comando `arkos install` cria arquivos de instrução para ferramentas de IA:

| Adaptador | Arquivo criado                        |
|-----------|--------------------------------------|
| `codex`   | `AGENTS.md`                          |
| `claude`  | `CLAUDE.md`                          |
| `cursor`  | `.cursor/rules/arkos.mdc`             |
| `copilot` | `.github/copilot-instructions.md`    |
| `all`     | todos os quatro acima                |

[observado] `arkos install` também cria `.ai/` (se ausente) e `.ai/ARKOS_AGENT_PROMPT.md`.

## Fluxo recomendado (projetos externos)

```bash
npx @arksys/arkos install all
# Depois abrir Codex / Claude Code / Cursor / Copilot no projeto
# Ao encerrar sessão:
arkos close --summary "o que foi feito" --next "próximo passo"
```

## Padrões

- [observado] Código sem dependências externas para manter portabilidade.
- [observado] README em inglês e versão em português brasileiro; documentação técnica existente em português.
- [observado] Memória separa fatos, inferências, riscos, decisões e pendências.
- [observado] ESM puro (type: "module" no package.json).

## Riscos estruturais

- [risco] `arkos audit` valida estrutura e marcadores, mas não faz auditoria semântica profunda.
- [risco] `arkos init --force` pode sobrescrever conteúdo relevante.
- [risco] `npx @arksys/arkos` dentro do próprio repo ArkOS no Windows: pode resolver para o pacote local pelo nome idêntico no package.json (ver TODO.md — bug registrado).
- [risco] `VALIDATION_CHECKLIST.md` usa `/tmp/` (Unix-only) — não funciona no Windows sem ajuste.

## Próximas expansões

- [pendência] Corrigir bug de `npx` dentro do próprio repo no Windows.
- [pendência] Corrigir VALIDATION_CHECKLIST.md para Windows.
- [pendência] Criar exemplos reais em `examples/`.
- [pendência] Criar validador semântico da memória.
- [pendência] Melhorar `arkos audit` para detectar arquivos gerados mas não commitados.

[decisao] Posicionamento público: Democratic Memory, memória operacional portável e governada. Não implica recursos de captura automática ou superioridade empírica.
