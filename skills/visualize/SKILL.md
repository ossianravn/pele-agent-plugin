---
name: visualize
description: Show the user a diagram on the live Pele Board in their browser when a picture explains work better than prose, such as a plan, a process or workflow, an architecture, a data model, a state machine, a timeline, a comparison, or progress through a multi-step task. Use when the user asks to see, draw, map, chart or visualize something, or when a long explanation of structure or flow would be easier to follow as a diagram.
---

# Visualize work with the Pele Board

`show_diagram` checks Mermaid source with pele and shows it on a live page in the user's browser. It opens the
page when nobody is watching it; an open page updates by itself. The user sees the board, not your Mermaid text.

## When to draw

Draw when the reader would otherwise build the picture in their head: how parts connect, what happens in what
order, where the work stands. Skip it for a single step, a short list, or anything a sentence says as well.

One diagram should answer one question. Prefer two small diagrams over one that shows everything.

## Pick the diagram

### Flow, agents and behavior

| To show | Use |
| --- | --- |
| Steps, decisions, pipelines, migration plans, dependencies | `flowchart LR` (or `TB` when it is deep) |
| Who calls whom, request traces, webhooks, race conditions | `sequenceDiagram` |
| Handoffs across teams, roles or systems | `swimlane-beta LR` |
| Multi-agent workflows, subagents, tools and reference docs | `agentflow-beta` |
| Lifecycles, modes and state transitions | `stateDiagram-v2` |
| User or developer experience across steps (scored 1–5) | `journey` |

### Structure, code and protocols

| To show | Use |
| --- | --- |
| Services, queues and cloud topology | `architecture-beta` (or `flowchart` with `subgraph`) |
| Software architecture at system, container, component, dynamic or deployment level | `C4Context`, `C4Container`, `C4Component`, `C4Dynamic`, `C4Deployment` |
| Fixed-grid layers, components or hardware/UI regions | `block` |
| Database tables, keys and relations | `erDiagram` |
| Types, interfaces and class relations | `classDiagram` |
| File, folder or module layout | `treeView-beta` |
| Event-driven slices (UI, commands, events, processors) | `eventmodeling` |
| Actors, system boundaries and feature scope | `usecase-beta` |
| Specs, requirements and which code or tests satisfy them | `requirementDiagram` |
| Binary frames, wire headers and bit fields | `packet` |
| CLI, DSL, config or parser grammars | `railroad-ebnf-beta` (or `-abnf-beta`, `-peg-beta`, `railroad-beta`) |

### Time, work and git

| To show | Use |
| --- | --- |
| Release schedules, phases and critical path | `gantt` |
| Chronological milestones or incident timelines | `timeline` |
| Work items grouped by status column | `kanban` |
| Branches, merges and release trains | `gitGraph` |

### Analysis, decisions and numbers

| To show | Use |
| --- | --- |
| Ideas, concepts or module maps around a topic | `mindmap` |
| Root causes of a bug, outage or flaky test suite | `ishikawa-beta` |
| Triage of open problems by uncertainty (clear to chaotic) | `cynefin-beta` |
| Build-vs-buy, dependency maturity and evolution | `wardley-beta` |
| Shared ownership, scope overlaps or intersections | `venn-beta` |
| Two-axis trade-offs (effort vs fit, risk vs impact) | `quadrantChart` |
| Multi-axis option scores (3+ dimensions) | `radar-beta` |
| Part-to-whole shares | `pie` |
| Trends, benchmarks, latency or bar/line metrics | `xychart` |
| Volume, cost, token or traffic flows between stages | `sankey` |
| Hierarchical size or budget breakdowns (bundle, LOC, CI) | `treemap-beta` |

Read [pele diagram types](references/pele-diagrams.md) before using any type ending in `-beta`, or `C4*`,
`block`, `eventmodeling`, `kanban`, `packet`, `requirementDiagram`, `sankey`, `journey` or `xychart`.

## Show progress on a living diagram

For work with several steps, show the plan once and update it in place as steps finish: call `show_diagram`
again with the same `id`. Update at milestones, not on every tool call.

Mark flowchart and state nodes with these classes; the board colors them for light and dark mode:

```mermaid
flowchart LR
  A[Audit events]:::done --> B[Switch consumers]:::active --> C[Replay history]:::blocked --> D[Remove old queue]:::todo
```

In a state diagram, use `class NodeId done`. Do not add `classDef` or `style` for these four classes; fixed
colors ignore the user's theme.

## Write source that reads well

- Labels of one to four words. Put detail in the `caption`, not in the boxes.
- Fifteen nodes or fewer. Group related nodes with `subgraph`.
- Quote labels that contain punctuation: `A["Retry (3x)"]`. Use `<br>` for a line break.
- Give the diagram a `title` that names what it shows, and a `caption` only when there is a conclusion to draw.

## After calling the tool

If it returns an error, fix the source at the reported line and call it again; the user never saw the broken
version. On success, tell the user in one line what is on the board, for example "The rollout plan is on the
board." Do not paste the Mermaid source into the chat unless they ask for it.

The board runs on the user's machine at a `127.0.0.1` address. In a remote or cloud session the user's browser
cannot reach it; describe the structure in text instead. Use `remove_diagram` when a diagram no longer reflects
the work.
