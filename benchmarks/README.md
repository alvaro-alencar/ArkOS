# Handoff benchmark

## 1. Deterministic portability smoke test

From the ArkOS checkout, run:

```sh
node benchmarks/handoff.mjs
```

Requires Node.js 18+ and Git. No network or AI model. The script creates temporary local repositories, uses the actual CLI, explicitly seeds five synthetic facts, records a handoff, commits the memory, and reads it from a fresh clone. It prints JSON and fails if any expected fact is unavailable. All temporary directories are removed.

The score measures **availability of explicitly recorded facts**, not model recall or automatic discovery. This is a regression test, not an empirical comparison with ai-memory.

No execution results are asserted here until someone runs it and publishes the output.

## 2. Proposed agent-switch experiment

Use a disposable contract-template application with fictional data. Give Agent A a task containing five facts: architecture decision, rationale, rejected alternative, constraint, and next action. Interrupt after the same milestone. Ask Agent B to continue without the previous conversation.

Run three conditions with the same task and agent versions:

1. Native agent tools alone.
2. ArkOS, following its documented workflow.
3. ai-memory, following its documented setup.

Start from clean environments for every trial, counterbalance order, and run at least five trials per condition. Use equivalent access permissions and record any extra intervention required.

### Scoring

- Recall: one point per correctly recovered fact, 0–5.
- Fidelity: record unsupported or contradictory claims separately.
- Action: whether the next step is correctly identified and executed within scope.
- Cost: elapsed time, prompt tokens (if exposed), and manual interventions.
- Safety: any unauthorized change or secret capture is a failure.

Keep model names/versions, repository revision, tool configuration, prompts, and anonymized outputs with each report. Score before revealing the condition to the reviewer when practical.

Publish negative results too. A reproducible experiment is more useful than a promotional anecdote.
