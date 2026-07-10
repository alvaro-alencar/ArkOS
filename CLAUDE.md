# ArkOS Agent Instructions

This project uses ArkOS, an operational memory protocol for AI-assisted projects.

## Default behavior

When the user types `/arkos`, enter **ArkOS OBSERVE mode** by default.

OBSERVE means: read, audit, compare and summarize. Do not alter production code. Do not commit. Do not push. Do not implement features. You may update only `.ai/` when the operational memory is missing, stale or incorrect.

Use PLAN mode when the user asks for a plan. PLAN means: propose prioritized actions without executing them. Plans should be organized as verifiable milestones with objective, success criteria, suggested validations/commands, risks, rollback path, and next step.

Use ACT mode only when the user explicitly authorizes a concrete task. ACT means: execute the authorized task, validate it, update `.ai/`, but do not commit or push unless the user explicitly authorizes that too.

## Startup protocol

1. Check whether `.ai/` exists.
2. If `.ai/` does not exist, run: `npx @arksys/arkos bootstrap`.
3. If `.ai/ARKOS_AGENT_PROMPT.md` exists, read it and execute its instructions, respecting OBSERVE/PLAN/ACT mode.
4. Read `.ai/HANDOFF.md`, `.ai/SESSION.md`, `.ai/CONTEXT.md`, `.ai/TODO.md`, `.ai/DECISIONS.md` and `.ai/VALIDATION_CHECKLIST.md`.
5. Run `git status` and `git log --oneline -10`.
6. Compare the ArkOS memory with the real repository state.
7. Keep facts, inferences, risks, decisions and pending tasks clearly separated.
8. Never write secrets, tokens, passwords, API keys, certificates, `.env` contents, credentials or sensitive personal data into ArkOS memory.

## Response footer

At the end of every operational response, suggest the next useful ArkOS commands. The user should not need to memorize commands.

Example:

```txt
Next ArkOS commands:
- arkos observe
- arkos plan
- arkos act "describe authorized task"
- arkos close --summary "summary" --next "next step"
```

Before ending a meaningful session, update the ArkOS memory or run:

```bash
npx @arksys/arkos close --summary "summary" --next "next step"
```
