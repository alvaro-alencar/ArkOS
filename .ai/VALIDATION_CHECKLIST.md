# VALIDATION_CHECKLIST — ArkOS

## Instalação local

```bash
git clone https://github.com/alvaro-alencar/ArkOS.git
cd ArkOS
npm link
```

## Checagem sintática

```bash
npm run check
```

## Smoke test

```bash
npm run smoke
arkos --help
arkos --version
```

## Testes automatizados

```bash
npm test
```

## Teste de inicialização (Linux/macOS)

```bash
mkdir /tmp/arkos-test
cd /tmp/arkos-test
git init
arkos init
arkos audit
arkos status
arkos handoff
```

## Teste de inicialização (Windows)

```powershell
$dir = "$env:TEMP\arkos-test-$(Get-Random)"
New-Item -ItemType Directory -Path $dir | Out-Null
Set-Location $dir
git init
arkos init
arkos audit
arkos status
arkos handoff
```

> Cada plataforma tem seu bloco separado acima. Use o bloco correspondente ao seu SO.

## Teste de adaptadores

```bash
# Em projeto externo (fora do repo ArkOS):
npx @arksys/arkos install all
# Verificar criação de: CLAUDE.md, AGENTS.md, .cursor/rules/arkos.mdc, .github/copilot-instructions.md, .ai/ARKOS_AGENT_PROMPT.md
```

## Checklist antes de PR/release

- [ ] `npm run check` executado sem erros.
- [ ] `npm test` executado sem falhas.
- [ ] `npm run smoke` executado.
- [ ] `arkos init` testado em projeto temporário.
- [ ] `arkos audit` testado em projeto com `.ai/`.
- [ ] `arkos audit` testado em projeto sem `.ai/`.
- [ ] `arkos install all` testado em projeto externo.
- [ ] README atualizado.
- [ ] `.ai/SESSION.md` atualizado.
- [ ] `.ai/HANDOFF.md` atualizado.
- [ ] Nenhum segredo registrado na memória.

## Riscos de regressão

- [risco] Quebrar cópia recursiva do template.
- [risco] `arkos init --force` sobrescrever memória customizada.
- [risco] `arkos audit` dar falsa sensação de validação completa.
- [observado] `npx` dentro do próprio repo ArkOS no Windows: mitigado em 2026-06-17 — `bootstrap` detecta self-repo e avisa; `writeAgentPrompt` preserva arquivo existente sem `--force`.
