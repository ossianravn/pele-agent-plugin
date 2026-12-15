<p align="center">
  <img src="docs/banner.jpg" alt="Pele Board: live diagrams for Claude Code, Codex, Antigravity and Gemini CLI" width="100%">
</p>

<p align="center">
  <strong>See what your coding agent is thinking.</strong><br>
  It draws plans, processes, architecture and metrics as diagrams on a live page in your browser,<br>
  and updates them as the work moves on.
</p>

<p align="center">
  <a href="#claude-code"><img alt="Claude Code" src="https://img.shields.io/badge/Claude_Code-plugin-d97757"></a> <a href="#codex"><img alt="Codex" src="https://img.shields.io/badge/Codex-plugin-10a37f"></a> <a href="#antigravity-agy"><img alt="Antigravity" src="https://img.shields.io/badge/Antigravity-plugin-4285f4"></a> <a href="#gemini-cli"><img alt="Gemini CLI" src="https://img.shields.io/badge/Gemini_CLI-extension-8e75b2"></a> <a href="https://pele.run"><img alt="Rendered by pele" src="https://img.shields.io/badge/rendered_by-pele-e8590c"></a> <img alt="Node.js 20 or later" src="https://img.shields.io/badge/node-%E2%89%A520-5fa04e"> <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-blue"></a>
</p>

<p align="center">
  <a href="#install">Install</a> · <a href="#daily-dev-tasks-with-agents">Daily dev tasks</a> · <a href="#examples">Examples</a> · <a href="#what-it-can-draw">What it can draw</a> · <a href="#how-it-works">How it works</a> · <a href="#privacy">Privacy</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/board-dark.png">
  <img alt="The Pele Board in a browser. A sidebar lists three diagrams for the billing-service project. The main view shows a migration plan whose finished steps are green, the current step blue, a blocked step red and the last step dashed." src="docs/board-light.png">
</picture>

## Why

Agents explain structure in paragraphs: which service calls which, what happens after a step fails, how far a
migration has got. You rebuild the picture in your head. Pele Board lets the agent show you the picture instead.

- **Diagrams that never arrive broken.** The agent writes Mermaid; pele checks it before you see it, and any error
  goes back to the agent with its line and column so it can fix it.
- **Progress you can glance at.** For longer tasks the agent keeps one diagram up to date. Finished steps turn
  green, the current step blue, blocked steps red.
- **A page that keeps up by itself.** No reloading, no files to open. Every diagram from the session stays one
  click away in the sidebar.

<p align="center">
  <img src="docs/live-update.gif" alt="A migration plan on the board advancing step by step: each step turns from dashed to blue to green as the agent updates the diagram, and the caption above it changes with each update." width="100%">
</p>

## Install

You need [Node.js](https://nodejs.org) 20 or later (check with `node --version`) and Claude Code, Codex,
Antigravity (`agy`) or Gemini CLI running on your own computer. No account or API key is needed.

### Claude Code

In Claude Code, submit:

```text
/plugin marketplace add ossianravn/pele-agent-plugin
```

Then submit:

```text
/plugin install pele-board@pele-board
```

Restart Claude Code. Run `/plugin` and check that **pele-board** is listed as enabled.

<details>
<summary>From a terminal instead</summary>

```sh
claude plugin marketplace add ossianravn/pele-agent-plugin
claude plugin install pele-board@pele-board
```

</details>

### Codex

In a terminal, run:

```sh
codex plugin marketplace add ossianravn/pele-agent-plugin
codex plugin add pele-board@pele-board
```

Start a new Codex session. Run `codex mcp list` and check that **pele-board** is listed as enabled.

### Antigravity (agy)

In a terminal, run:

```sh
agy plugin install https://github.com/ossianravn/pele-agent-plugin/tree/main/plugin
```

Start a new Antigravity session (CLI, App or IDE). Run `agy plugin list` and check that **pele-board** is listed
as enabled with the `visualize` skill and `pele-board` MCP server.

<details>
<summary>From a local clone or workspace folder</summary>

```sh
# Install globally from a local clone
agy plugin install ./plugin

# Or copy plugin/ into .agents/plugins/pele-board/ inside one repo for workspace-only use
```

</details>

### Gemini CLI

In a terminal, run:

```sh
gemini extensions install https://github.com/ossianravn/pele-agent-plugin
```

Restart Gemini CLI. Run `/extensions list` (or `gemini extensions list`) and check that **pele-board** is enabled.

<details>
<summary>From a local clone</summary>

```sh
gemini extensions link .
```

</details>

## First use

Ask for a picture of something in your project:

```text
Show me a diagram of how a request moves through this app.
```

The board opens in your browser with the diagram. For longer work, ask the agent to track it:

```text
Plan the migration as a diagram on the Pele Board and update it as you finish each step.
```

On the board you can:

- pick any diagram from the session in the sidebar; the view follows the newest update until you pick an older
  one, and a dot marks diagrams that changed since you looked
- zoom and pan large diagrams with the buttons, a pinch, or Ctrl/⌘ and the scroll wheel
- copy a diagram's Mermaid source, or download it as an SVG or a high-resolution PNG in the current light or dark colors

The board belongs to one agent session. When the session ends, the open page keeps showing the last diagrams and
says it is offline.

## Daily dev tasks with agents

Most daily agent sessions fall into the same handful of engineering tasks. Ask in plain words; the `visualize`
skill picks the diagram type that matches the question:

| Daily task | What you ask the agent | Diagrams it picks |
| --- | --- | --- |
| **Orient in a repo or PR** | "Where does webhook code live?", "How does a request flow through this service?", "Draw our schema" | `treeView-beta`, `sequenceDiagram`, `architecture-beta`, `C4*`, `erDiagram`, `classDiagram` |
| **Plan and track work** | "Plan this migration and update it as you go", "Show how your subagents will split this", "Track open tasks" | `flowchart` (`done`/`active`/`blocked`/`todo`), `agentflow-beta`, `kanban`, `gantt`, `timeline`, `gitGraph` |
| **Debug and triage** | "Why does double-clicking charge twice?", "Map why E2E is flaky", "What states can a job enter?" | `sequenceDiagram`, `ishikawa-beta`, `stateDiagram-v2`, `swimlane-beta`, `cynefin-beta` |
| **Benchmark and decide** | "Where does our CI time go?", "Chart p50/p95 latency", "Compare queue options", "Build vs buy" | `treemap-beta`, `xychart`, `sankey`, `quadrantChart`, `radar-beta`, `wardley-beta`, `venn-beta`, `pie` |
| **Document specs and syntax** | "Draw the query parser grammar", "Map requirements to tests", "Sketch event flow or wire format" | `railroad-ebnf-beta`, `requirementDiagram`, `usecase-beta`, `eventmodeling`, `packet`, `block`, `journey`, `mindmap` |

## Examples

The first example is a real Claude Code run on this repository. The others show what the board displays for daily
engineering and agent workflows.

[Tour a codebase](#get-a-tour-of-a-codebase) · [Map a repo](#orient-yourself-in-an-unfamiliar-repo) · [Check service blast radius](#check-service-blast-radius-before-merging) · [Debug a race condition](#debug-a-race-condition) · [Map a data model](#map-a-data-model) · [Explain an on-call process](#explain-a-process-across-people-and-systems) · [Model a lifecycle](#model-a-lifecycle) · [Track a refactor board](#track-a-refactor-on-a-task-board) · [Plan a release](#plan-a-release) · [Find where CI time goes](#find-where-ci-time-goes) · [Benchmark a fix](#benchmark-latency-before-and-after-a-fix) · [Weigh options](#weigh-options) · [Find the root cause](#find-the-root-cause) · [Document a syntax grammar](#document-a-query-or-cli-grammar) · [Check a multi-agent plan](#check-how-the-agent-will-split-up-the-work)

### Get a tour of a codebase

> Give me a tour of how this codebase works, as a diagram.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/codebase-tour-dark.png">
  <img alt="What happens on show_diagram: The server renders every diagram with pele before the page sees it, so the agent gets syntax errors and the user never sees a broken diagram. Diagrams live only in memory, served on 127.0.0.1." src="docs/examples/codebase-tour-light.png" width="680">
</picture>

**What happens on show_diagram.** The server renders every diagram with pele before the page sees it, so the agent gets syntax errors and the user never sees a broken diagram. Diagrams live only in memory, served on 127.0.0.1.

<sub>A real Claude Code run on this repository: it read the source and drew this, plus a second diagram of the build, in one turn.</sub>

<details>
<summary>Mermaid source</summary>

```text
sequenceDiagram
  participant A as Agent
  participant S as server.ts (MCP tools)
  participant D as diagram.ts
  participant B as board.ts (HTTP + SSE)
  participant P as Browser (board.js)
  A->>S: show_diagram(title, source, id)
  S->>D: checkDiagram(source)
  D->>D: pele render()
  alt Mermaid error
    D-->>S: code, line, column
    S-->>A: isError with a fix hint
  else Valid
    D-->>S: diagram type
    S->>B: upsert (revision + 1)
    B--)P: SSE upsert to open pages
    S->>B: reveal()
    opt Nobody watching
      B--)P: open default browser
      P->>B: GET /events
      B-->>P: snapshot of all diagrams
    end
    S-->>A: url, revision, viewers
  end
  P->>P: pele.mount or update
```

</details>

### Orient yourself in an unfamiliar repo

> I haven't touched the billing repo in months. Map out where the webhook, invoice and retry code lives.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/repo-map-dark.png">
  <img alt="Billing service layout: Stripe signature verification and idempotency live in src/webhooks/stripe.ts, covered by tests/webhooks.test.ts; retries are separated in queue.ts." src="docs/examples/repo-map-light.png">
</picture>

**Billing service layout.** Stripe signature verification and idempotency live in `src/webhooks/stripe.ts`, covered by `tests/webhooks.test.ts`; dead-letter retries are isolated in `queue.ts`.

<details>
<summary>Mermaid source</summary>

```text
treeView-beta
  billing-service/
    src/
      webhooks/
        stripe.ts :::highlight ## signature check and idempotency
        queue.ts ## dead-letter retries
      invoices/
        builder.ts
        pdf.ts
      db/
        migrations/
    tests/
      webhooks.test.ts :::highlight
```

</details>

### Check service blast radius before merging

> Before we merge the webhooks PR, draw the services and queues involved so I can see what touches Postgres.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/service-topology-dark.png">
  <img alt="Billing topology: Both synchronous orders and retried Stripe webhooks write to Postgres; the webhook worker isolates spikes behind Retry Queue." src="docs/examples/service-topology-light.png">
</picture>

**Billing topology.** Both synchronous orders and retried Stripe webhooks write to Postgres; the webhook worker buffers spikes through Retry Queue before hitting the database.

<details>
<summary>Mermaid source</summary>

```text
architecture-beta
  group edge(cloud)[Edge]
    service gateway(internet)[API Gateway] in edge
    service stripe(cloud)[Stripe] in edge
  group billing(server)[Billing]
    service orders(server)[Orders API] in billing
    service webhooks(server)[Webhook Worker] in billing
  group data(database)[Storage]
    service db(database)[Postgres] in data
    service queue(disk)[Retry Queue] in data

  gateway:R --> L:orders
  stripe:R --> L:webhooks
  orders:R --> L:db
  webhooks:R --> L:queue
  queue:T --> B:db

  align row gateway orders db
  align row stripe webhooks queue
  align column gateway stripe
  align column orders webhooks
  align column db queue
```

</details>

### Debug a race condition

> Some customers get charged twice when they double-click Pay. Find out why and show me.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/race-condition-dark.png">
  <img alt="Why a double click charges twice: Both requests read the order as unpaid before either marks it paid. An idempotency key on the charge, or a row lock on the order, closes the gap." src="docs/examples/race-condition-light.png" width="680">
</picture>

**Why a double click charges twice.** Both requests read the order as unpaid before either marks it paid. An idempotency key on the charge, or a row lock on the order, closes the gap.

<details>
<summary>Mermaid source</summary>

```text
sequenceDiagram
  actor C as Customer
  participant API as Checkout API
  participant DB as Orders DB
  participant S as Stripe
  C->>API: POST /pay (click 1)
  C->>API: POST /pay (click 2)
  par Request 1
    API->>DB: SELECT status
    DB-->>API: unpaid
    API->>S: Create charge
    S-->>API: ch_1 succeeded
  and Request 2
    API->>DB: SELECT status
    DB-->>API: unpaid
    API->>S: Create charge
    S-->>API: ch_2 succeeded
  end
  API->>DB: UPDATE status = paid (twice)
  Note over API,S: No idempotency key, so Stripe sees two charges
```

</details>

### Map a data model

> What does our orders schema look like? Read the migrations and draw it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/data-model-dark.png">
  <img alt="Orders schema: An order belongs to one customer and has one or more line items. Refunds attach to payments, not to orders." src="docs/examples/data-model-light.png" width="680">
</picture>

**Orders schema.** An order belongs to one customer and has one or more line items. Refunds attach to payments, not to orders.

<details>
<summary>Mermaid source</summary>

```text
erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ LINE_ITEM : contains
  PRODUCT ||--o{ LINE_ITEM : "sold as"
  ORDER ||--o{ PAYMENT : "paid by"
  PAYMENT ||--o{ REFUND : "refunded by"
  CUSTOMER {
    uuid id PK
    string email UK
    string name
  }
  ORDER {
    uuid id PK
    uuid customer_id FK
    string status
    timestamptz placed_at
  }
  LINE_ITEM {
    uuid order_id PK, FK
    uuid product_id PK, FK
    int quantity
    int unit_price_cents
  }
  PRODUCT {
    uuid id PK
    string sku UK
    string title
  }
  PAYMENT {
    uuid id PK
    uuid order_id FK
    string stripe_charge_id UK
    int amount_cents
  }
  REFUND {
    uuid id PK
    uuid payment_id FK
    int amount_cents
  }
```

</details>

### Explain a process across people and systems

> Read the on-call runbook and show me who does what when a production alert fires.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/incident-process-dark.png">
  <img alt="Incident response: The on-call engineer owns the incident from page to postmortem. Support only talks to customers once impact is confirmed." src="docs/examples/incident-process-light.png">
</picture>

**Incident response.** The on-call engineer owns the incident from page to postmortem. Support only talks to customers once impact is confirmed.

<details>
<summary>Mermaid source</summary>

```text
swimlane-beta LR
  subgraph Monitoring
    alert[Alert fires]
    page[Page on-call]
  end
  subgraph oncall[On-call engineer]
    ack[Acknowledge]
    triage{Customer impact?}
    fix[Mitigate]
    review[Write postmortem]
  end
  subgraph Support
    status[Post status page]
    notify[Update customers]
  end
  alert --> page --> ack --> triage
  triage -->|Yes| status --> fix
  triage -->|No| fix
  fix --> notify --> review
```

</details>

### Model a lifecycle

> What states can a subscription be in, and what moves it between them?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/lifecycle-dark.png">
  <img alt="Subscription lifecycle: Failed payments retry for 14 days inside Past due before the subscription is cancelled. A successful retry returns it to Active." src="docs/examples/lifecycle-light.png" width="680">
</picture>

**Subscription lifecycle.** Failed payments retry for 14 days inside Past due before the subscription is cancelled. A successful retry returns it to Active.

<details>
<summary>Mermaid source</summary>

```text
stateDiagram-v2
  state "Past due" as PastDue
  [*] --> Trialing
  Trialing --> Active : first payment
  Trialing --> Cancelled : trial ends unpaid
  Active --> PastDue : payment fails
  state PastDue {
    [*] --> Retrying
    Retrying --> Retrying : retry in 3 days
    Retrying --> Exhausted : after 14 days
  }
  PastDue --> Active : retry succeeds
  PastDue --> Cancelled : retries exhausted
  Active --> Cancelled : customer cancels
  Cancelled --> [*]
```

</details>

### Track a refactor on a task board

> Break the TypeScript strict-mode migration into a board by status and keep it updated as you finish each module.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/sprint-board-dark.png">
  <img alt="Strict-mode migration board: Shared types are done, auth middleware is in progress with the agent, webhook retry jitter is in review, and billing strict null checks are next." src="docs/examples/sprint-board-light.png">
</picture>

**Strict-mode migration board.** Shared types are done, auth middleware is in progress, webhook retry jitter is in review, and strict null checks in billing are queued next.

<details>
<summary>Mermaid source</summary>

```text
kanban
  todo[Queued]
    t1[Strict null checks in billing]@{ ticket: ENG-214, priority: 'High' }
    t2[Remove legacy v1 routes]@{ ticket: ENG-219, priority: 'Low' }
  active[In progress]
    t3[Migrate auth middleware]@{ ticket: ENG-208, assigned: 'agent', priority: 'High' }
  review[In review]
    t4[Fix webhook retry jitter]@{ ticket: ENG-204, assigned: 'maya' }
  done[Done]
    t5[Enable strict mode in shared]@{ ticket: ENG-201 }
```

</details>

### Plan a release

> Turn the open issues for 2.0 into a schedule. We have two engineers and want to ship by mid-November.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/release-plan-dark.png">
  <img alt="Release 2.0 schedule: The API migration is the critical path: the SDK and the docs both wait for it, so a slip there moves the launch." src="docs/examples/release-plan-light.png">
</picture>

**Release 2.0 schedule.** The API migration is the critical path: the SDK and the docs both wait for it, so a slip there moves the launch.

<details>
<summary>Mermaid source</summary>

```text
gantt
  dateFormat YYYY-MM-DD
  axisFormat %b %d
  section API
    Auth v2            :done, auth, 2026-10-12, 6d
    API migration      :active, api, after auth, 10d
  section Clients
    SDK update         :sdk, after api, 5d
    Dashboard changes  :dash, 2026-10-19, 9d
  section Launch
    Docs and changelog :docs, after api, 4d
    Beta               :beta, after sdk, 4d
    Launch 2.0         :crit, milestone, after beta, 0d
```

</details>

### Find where CI time goes

> Our CI pipeline takes over 14 minutes. Parse the last run's timings and show where the time goes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/ci-breakdown-dark.png">
  <img alt="CI pipeline breakdown: Tests account for 640 of 870 seconds, with Playwright E2E alone taking almost half the run." src="docs/examples/ci-breakdown-light.png">
</picture>

**CI pipeline breakdown.** Tests account for 640 of 870 seconds, with Playwright E2E alone taking nearly half the run; sharding E2E will move the needle more than optimizing the build.

<details>
<summary>Mermaid source</summary>

```text
---
config:
  treemap:
    valueFormat: '0,0'
---
treemap-beta
"CI Pipeline (seconds)"
  "Tests"
    "E2E Playwright": 410
    "Integration": 185
    "Unit": 45
  "Build"
    "Typecheck": 70
    "Bundle": 55
  "Setup"
    "Install deps": 65
    "Docker pull": 40
```

</details>

### Benchmark latency before and after a fix

> Run the checkout benchmark across each optimization commit and plot p50 and p95 latency.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/latency-check-dark.png">
  <img alt="Checkout API latency: Adding the composite index cut p95 latency from 250 ms to 145 ms; caching brought it under 100 ms." src="docs/examples/latency-check-light.png" width="680">
</picture>

**Checkout API latency.** Adding the composite index accounted for the biggest drop, cutting p95 from 250 ms to 145 ms; query caching brought it below the 100 ms budget.

<details>
<summary>Mermaid source</summary>

```text
xychart
  title "Checkout API latency across deploys (ms)"
  x-axis ["Before", "Pool", "Index", "Cache", "After"]
  y-axis "Milliseconds" 0 --> 320
  line "p95" [295, 250, 145, 118, 96]
  line "p50" [110, 95, 58, 46, 38]
```

</details>

### Weigh options

> We need a job queue. Compare the options you found on effort and fit for our stack.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/compare-options-dark.png">
  <img alt="Job queue options: pg-boss fits best for the least effort because we already run Postgres. Temporal fits better only if workflows become long-running." src="docs/examples/compare-options-light.png">
</picture>

**Job queue options.** pg-boss fits best for the least effort because we already run Postgres. Temporal fits better only if workflows become long-running.

<details>
<summary>Mermaid source</summary>

```text
quadrantChart
  title Job queues by effort and fit
  x-axis Low effort --> High effort
  y-axis Poor fit --> Strong fit
  quadrant-1 Worth it if needed
  quadrant-2 Adopt
  quadrant-3 Skip
  quadrant-4 Avoid
  pg-boss: [0.22, 0.82]
  BullMQ: [0.38, 0.6]
  Temporal: [0.82, 0.88]
  SQS: [0.56, 0.4]
  Custom cron: [0.18, 0.2]
```

</details>

### Find the root cause

> The end-to-end suite fails about one run in five. Investigate and map out the causes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/root-cause-dark.png">
  <img alt="Why the end-to-end suite is flaky: Two causes explain most failures: tests that share one seeded database, and fixed sleeps that lose to slow CI runners." src="docs/examples/root-cause-light.png">
</picture>

**Why the end-to-end suite is flaky.** Two causes explain most failures: tests that share one seeded database, and fixed sleeps that lose to slow CI runners.

<details>
<summary>Mermaid source</summary>

```text
ishikawa-beta
  Flaky end-to-end suite
  Test data
    Shared seeded database
    Order-dependent fixtures
  Timing
    Fixed sleeps
    Slow CI runners
  Environment
    Third-party sandbox rate limits
  Tests
    Selectors tied to copy
```

</details>

### Document a query or CLI grammar

> Read the log search parser and draw the supported filter grammar so we can drop it into the docs.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/query-grammar-dark.png">
  <img alt="Log filter syntax: Queries chain field:value clauses with AND or OR and optional NOT negation; values can be bare words or quoted." src="docs/examples/query-grammar-light.png" width="680">
</picture>

**Log filter syntax.** Queries chain `field:value` clauses with `AND` or `OR` and optional `NOT` negation; values accept either bare words or double-quoted strings.

<details>
<summary>Mermaid source</summary>

```text
railroad-ebnf-beta
title "Log filter syntax"

query = clause ( ( "AND" | "OR" ) clause )* ;
clause = [ "NOT" ] field ":" value ;
field = "service" | "level" | "status" | "trace" ;
value = word | '"' word '"' ;
```

</details>

### Check how the agent will split up the work

> Migrate the remaining class components to hooks. Use subagents, and show me the plan before you start.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples/agent-plan-dark.png">
  <img alt="Plan: migrate class components to hooks: One researcher lists the components, three workers each migrate a share in parallel, and a reviewer runs the tests before opening a PR." src="docs/examples/agent-plan-light.png">
</picture>

**Plan: migrate class components to hooks.** One researcher lists the components, three workers each migrate a share in parallel, and a reviewer runs the tests before opening a PR.

<details>
<summary>Mermaid source</summary>

```text
agentflow-beta LR
  flow research["Researcher"]
    scan["find_class_components"]@{ shape: tool }
    list["Component list"]@{ shape: task }
    scan --> list
  end
  flow workers["Workers"]
    w1["Billing pages"]@{ shape: task }
    w2["Settings pages"]@{ shape: task }
    w3["Shared widgets"]@{ shape: task }
  end
  flow review["Reviewer"]
    tests["run_tests"]@{ shape: tool }
    guide["Hooks style guide"]@{ shape: refdoc }
    pr["Open PR"]@{ shape: action }
    tests --> pr
    tests -.- guide
  end
  list --> w1
  list --> w2
  list --> w3
  w1 --> tests
  w2 --> tests
  w3 --> tests
```

</details>

## What it can draw

All 32 diagram types from [pele's examples](https://pele.run/examples):

| Kind | Diagrams |
| --- | --- |
| Flow, agents and behavior | flowchart, sequence, state, swimlane, user journey, agentflow |
| Structure, code and protocols | architecture, C4 (context, container, component, dynamic, deployment), class, entity relationship, block, tree view, event modeling, use case, requirement, packet, railroad (EBNF, ABNF, PEG) |
| Time, work and git | Gantt, timeline, kanban, git graph |
| Analysis and decisions | mind map, Ishikawa, Cynefin, Wardley map, Venn, quadrant |
| Numbers and flows | pie, XY, sankey, treemap, radar |

## How it works

```mermaid
flowchart LR
  agent[Your agent] -->|show_diagram| server[Pele Board server]
  server -->|error with line and column| agent
  server -->|live update| page[Board in your browser]
```

The plugin adds a small local server and a `visualize` skill that teaches the agent when a diagram helps and which
of pele's 32 chart types to draw. The server checks each diagram with [pele](https://pele.run), Obsidian's Mermaid
renderer, and pushes it to the open board page, which renders it at your screen's width in light or dark mode (with a
theme toggle in the sidebar).

## Settings

Set these in your agent's environment if you need them:

| Variable | Effect |
| --- | --- |
| `PELE_BOARD_NO_OPEN=1` | Never open the browser; the agent gives you the board's address instead. |
| `PELE_BOARD_PORT` | Use this port instead of a random free one. Falls back to a free port if it is taken. |

## Privacy

Everything runs on your computer. The board listens only on `127.0.0.1`, refuses requests addressed to any other
host name, and keeps diagrams in memory for the session. Nothing is uploaded. A diagram that links to an image on
the web loads it when you view the diagram.

Cloud and remote agent sessions run the server on another machine, so the board can't reach your browser there.

## Update and remove

| | Update | Remove |
| --- | --- | --- |
| Claude Code | `claude plugin update pele-board@pele-board`, then restart | `claude plugin uninstall pele-board@pele-board` |
| Codex | `codex plugin marketplace upgrade pele-board`, then start a new session | `codex plugin remove pele-board@pele-board` |
| Antigravity | Re-run `agy plugin install https://github.com/ossianravn/pele-agent-plugin/tree/main/plugin` | `agy plugin uninstall pele-board` |
| Gemini CLI | `gemini extensions update pele-board`, then restart | `gemini extensions uninstall pele-board` |

The plugin stores no files outside its installed folder.

## Development

```sh
npm install
npm run typecheck
npm run build           # bundles src/ and web/ into plugin/dist/ and syncs skills/ for Gemini CLI
npm run check:examples  # verifies all skill and README examples, all 32 pele types, skills sync and versions
```

Claude Code, Codex and Antigravity install the `plugin/` folder, which holds the manifests, the skill and the
bundled server; Gemini CLI installs from the repository root using `gemini-extension.json` and the synced `skills/`
directory. `plugin/dist/` is committed so installs need no `npm install`. Rebuild after changing `src/`, `web/` or
`plugin/skills/`, and keep the version in `package.json`, `src/server.ts`, `plugin/plugin.json`,
`plugin/.claude-plugin/plugin.json`, `plugin/.antigravity-plugin/plugin.json`, `gemini-extension.json` and
`plugin/gemini-extension.json` in step (`npm run check:examples` checks this). Tested hosts and versions are in
[docs/compatibility.md](docs/compatibility.md).

## License

[MIT](LICENSE). Pele Board is not affiliated with pele or Obsidian. Licenses of bundled libraries are in
[plugin/dist/THIRD_PARTY_LICENSES.txt](plugin/dist/THIRD_PARTY_LICENSES.txt).
