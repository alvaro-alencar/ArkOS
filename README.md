# ArkOS

**Democratic Memory for AI coding agents.**

[English](README.md) | [Português](README.pt-BR.md) | [Protocol](spec/ArkOS-v1.md) | [Contribute](CONTRIBUTING.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![npm](https://img.shields.io/npm/v/%40arksys%2Farkos)](https://www.npmjs.com/package/@arksys/arkos)

> Git remembers the code. ArkOS remembers the work.

Switch from Claude Code to Codex, Cursor, or another agent without making a single vendor the owner of your project's decisions.

ArkOS is an open, repository-native operational memory protocol and a dependency-free Node.js CLI. It makes context, decisions, unresolved tasks, handoffs, and validation criteria ordinary versioned files that humans and agents can inspect together.

## Why Democratic Memory?

A project's operational knowledge should not belong exclusively to one model, machine, or conversation. The repository should carry its own context.

- **Portable:** Markdown and Git, with no required memory server.
- **Inspectable:** decisions, uncertainty, risks, and pending work are explicit.
- **Governed:** observe first, plan next, act only within authorized scope.
- **Interoperable:** instruction adapters for Codex, Claude Code, Cursor, and GitHub Copilot.

Read the [Democratic Memory principles](docs/democratic-memory.md). These are project design principles, not a claim of inventing agent memory.

## Try it in a disposable Git repository

Requires Node.js 18+ and Git. The following uses a local checkout of ArkOS, so it does not depend on the npm registry.

```sh
git clone https://github.com/alvaro-alencar/ArkOS.git
cd ArkOS
npm test
npm link
cd ..
mkdir arkos-demo
cd arkos-demo
git init
arkos install all
arkos audit
arkos observe
```

For npm installation, check registry availability with `npm view @arksys/arkos version` before running `npx @arksys/arkos install all`.

Now open an AI coding agent in the demo project. Ask it to observe the repository and populate the memory. When a session ends:

```sh
arkos close --summary "Recorded the architecture decision" --next "Validate the implementation"
arkos handoff
```

Review the generated files and commit the memory with your normal Git workflow when authorized. Open a different agent in the same repository and ask it to recover the decision and next action without supplying the previous conversation.

The CLI generates instructions and files; it does not itself run a language model or enforce agent permissions.

## The memory model

```text
project/
  .ai/
    CONTEXT.md               stable project context
    SESSION.md               current state
    DECISIONS.md             decisions and their rationale
    TODO.md                  outstanding work
    HANDOFF.md               what the next agent needs
    LOG.md                   chronological history
    VALIDATION_CHECKLIST.md  checks and risks
```

| Mode | Purpose |
| --- | --- |
| OBSERVE | Read and reconcile memory with Git; no production changes. |
| PLAN | Define small, verifiable milestones and rollback paths. |
| ACT | Carry out explicitly authorized work. |
| CLOSE | Write a session summary, handoff, and log entry. |

## Evidence, not hype

- [Run the reproducible handoff smoke benchmark](benchmarks/README.md).
- [Compare repository-native memory with ai-memory](docs/comparison.md).
- [Inspect ArkOS's own operational memory](.ai/README.md).
- [Read the protocol and handshake](spec/ArkOS-handshake-v1.md).

The smoke benchmark checks persistence from a source repository to a fresh Git clone. It does not measure agent reasoning, accuracy, token savings, or superiority over other tools. Those need controlled trials.

## Development

```sh
npm run check
npm run smoke
npm test
node benchmarks/handoff.mjs
```

Current source version: 0.1.4. Early-stage project. Automatic transcript capture, semantic retrieval, and centralized multi-user synchronization are not part of the current protocol implementation.

## Help make agent memory portable

We welcome reproducible bug reports, real-world handoff reports with sensitive details removed, adapter improvements, and comparative benchmark results.

Start with [CONTRIBUTING.md](CONTRIBUTING.md) or [open an issue](https://github.com/alvaro-alencar/ArkOS/issues/new/choose).

MIT licensed. Maintained by [Alvaro Alencar](https://github.com/alvaro-alencar).
