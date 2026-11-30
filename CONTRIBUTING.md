# Contributing to ArkOS

ArkOS welcomes developers, researchers, and people who switch between coding agents.

Start by reading the [protocol](spec/ArkOS-v1.md), the [Democratic Memory principles](docs/democratic-memory.md), and the repository's `.ai/` files.

## Useful first contributions

- Run the [handoff smoke benchmark](benchmarks/README.md) on your platform and report any failure.
- Describe a real cross-agent handoff with a concrete failure or success, using sanitized evidence.
- Improve the documentation or an adapter for an existing tool.
- Propose a minimal reproducible test for stale, contradictory, or incomplete memory.

Open an issue before implementing a large feature. Small fixes can go straight to a pull request.

## Local checks

Requires Node.js >=18 and Git.

```sh
npm run check
npm run smoke
npm test
node benchmarks/handoff.mjs
```

Please describe what you changed, why, how you validated it, and what remains uncertain. Do not claim tests passed unless you ran them.

Never submit access tokens, environment files, real client data, private project transcripts, or personally identifying information. Use disposable repositories and synthetic examples for public benchmarks.

Be respectful, critique ideas with evidence, and disclose relevant limitations.
