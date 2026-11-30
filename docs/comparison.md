# ArkOS and ai-memory: different layers of agent continuity

A documentation-based comparison, inspected 2026-11-29. No head-to-head performance tests have been run. Features can change; consult the linked upstream documentation.

| Dimension | ArkOS v0.1.4 source | ai-memory |
| --- | --- | --- |
| Primary design | Repository-native operational protocol and CLI | Shared long-term agent-memory service |
| Durable representation | Structured Markdown in the project | Git-backed Markdown wiki |
| Session capture | Explicit agent/human updates and close command | Lifecycle hooks and consolidation |
| Retrieval | Read named files and reconcile with Git | Search index, entities, links, optional vectors |
| Cross-machine sharing | Git workflow and project access | Shared self-hosted server |
| Handoff | Explicit versioned file | Typed handoffs with ownership and claim-once semantics |
| Operational authority | OBSERVE / PLAN / ACT / CLOSE instructions | Memory and handoff services; see upstream rules and workstreams |
| Dependencies | Node.js and Git for recommended workflow | Native binary and configured service/hooks |

Both approaches support human-readable memory and cross-agent continuity. ArkOS favors explicit project ownership, a small dependency footprint, and reviewable operational decisions. ai-memory documents substantially more automatic capture and retrieval. These mechanisms may be complementary.

Neither architecture alone proves better recall, security, or productivity. We will not use stars, commits, or code volume as a proxy for quality.

Sources: [ArkOS specification](../spec/ArkOS-v1.md), [ArkOS handshake](../spec/ArkOS-handshake-v1.md), [ai-memory README](https://github.com/akitaonrails/ai-memory), [ai-memory architecture](https://github.com/akitaonrails/ai-memory/blob/main/docs/ARCHITECTURE.md).

## Proposed fair comparison

Use the same disposable task, agent versions, prompts, permissions, and time limit. Randomize trial order. Compare native agent memory alone, ArkOS, and ai-memory. Publish the configuration, anonymized outputs, raw scores, and failure cases. Do not publish transcripts from private projects.

[Benchmark protocol and rubric](../benchmarks/README.md).
