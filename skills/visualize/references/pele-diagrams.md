# Pele diagram types

Pele renders standard Mermaid plus several newer types. Every example below is tested against the bundled pele
version; adapt the content and keep the structure. Full gallery: <https://pele.run/examples>.

## Swimlane: who does which step

Each `subgraph` is a lane (`swimlane-beta LR` or `TB`). Edges cross lanes.

```mermaid
swimlane-beta LR
  subgraph Author
    open[Open PR]
    fix[Address feedback]
  end
  subgraph CI
    checks[Run checks]
    pass{Green?}
  end
  subgraph Reviewer
    review[Review diff]
    merge[Approve and merge]
  end
  open --> checks --> pass
  pass -->|Yes| review --> merge
  pass -->|No| fix --> checks
```

## Architecture: services and infrastructure

Icons: `cloud`, `database`, `disk`, `internet`, `server`. Edges name the side of each node: `L`, `R`, `T`, `B`.
Use `junction` for shared routing hubs, and `align row` / `align column` to keep grids tidy.

```mermaid
architecture-beta
  group api(cloud)[API]
  service gateway(internet)[Gateway] in api
  service app(server)[App server] in api
  service db(database)[Postgres] in api
  service cache(disk)[Redis] in api
  gateway:R --> L:app
  app:R --> L:db
  app:B --> T:cache
```

## Agentflow: agents, tools and data

`flow` blocks group an agent's steps (`agentflow-beta LR` or `TB`). Node shapes include `input`, `task`, `tool`,
`decision`, `action` and `refdoc`. Connectors declare external APIs (`connector id["Label"]`).

```mermaid
agentflow-beta LR
  flow research["Researcher"]
    question["Task prompt"]@{ shape: input }
    search["search_code"]@{ shape: tool }
    question --> search
  end
  flow reviewer["Reviewer"]
    check["Verify diff"]@{ shape: task }
    guide["Style guide"]@{ shape: refdoc }
    ok["Ready?"]@{ shape: decision }
    pr["Open PR"]@{ shape: action }
    check -.- guide
    check --> ok --> pr
  end
  search --> check
```

## C4: software architecture

Headers: `C4Context`, `C4Container`, `C4Component`, `C4Dynamic`, `C4Deployment`. Group elements with
`System_Boundary`, `Container_Boundary` or `Deployment_Node`.

```mermaid
C4Container
  title Checkout system containers
  Person(buyer, "Buyer", "Places orders in the browser")
  Container_Boundary(shop, "Storefront") {
    Container(web, "Web app", "React", "Product catalog and cart")
    Container(api, "Orders API", "Node.js", "Checkout and webhooks")
    ContainerDb(db, "Orders DB", "Postgres", "Orders and payments")
  }
  System_Ext(stripe, "Stripe", "Card processing")
  Rel(buyer, web, "Uses", "HTTPS")
  Rel(web, api, "Submits order", "JSON/HTTPS")
  Rel(api, db, "Reads and writes", "SQL")
  Rel(api, stripe, "Charges card", "HTTPS")
```

## Tree view: files and folders

Indent children (or use `├──` / `└──`); end folders with `/`. Add `:::highlight` to draw attention and `##` for
inline notes.

```mermaid
treeView-beta
  src/
    server.ts :::highlight ## MCP tool handlers
    board.ts ## local HTTP and SSE server
    diagram.ts ## pele validation
  web/
    index.html
    board.js
  package.json
```

## Block: a fixed grid of parts

Declare `columns N`, place items in order, span columns with `:N`, and use `space` for empty cells.

```mermaid
block
  columns 3
  web["Web UI"] mobile["Mobile app"] cli["CLI"]
  gateway["API Gateway"]:3
  auth["Auth"] orders["Orders"] billing["Billing"]
  space db[("Postgres")] space
  web --> gateway
  mobile --> gateway
  cli --> gateway
  gateway --> auth
  gateway --> orders
  gateway --> billing
  orders --> db
```

## Event modeling: event-driven slices

Place elements in numbered `timeframe` (or `tf`) slots with roles `ui`, `command` (`cmd`), `event` (`evt`),
`processor`, or `view`. Use `resetframe` for external events and `data Name { ... }` for payload schemas.

```mermaid
eventmodeling
  timeframe 01 ui CartUI
  timeframe 02 command AddItem
  timeframe 03 event ItemAdded
  resetframe 04 event Inventory.StockReserved
  timeframe 05 processor CheckoutWorker
  timeframe 06 command ChargeCard
  timeframe 07 event OrderPaid
```

## Use case: actors and system boundaries

Declare `actor` nodes, group use cases inside `systemBoundary Name ... end`, and link with `-->` or
`..> : include` / `..> : extend`.

```mermaid
usecase-beta
  direction LR
  actor Developer
  actor Reviewer
  systemBoundary "Code Review"
    OpenPR("Open pull request")
    RunCI("Run test suite")
    Approve("Approve and merge")
  end
  Developer --> OpenPR
  Reviewer --> Approve
  OpenPR ..> : include RunCI
```

## Requirement: specs and traceability

Declare `requirement` (or `functionalRequirement`, `performanceRequirement`, `interfaceRequirement`) and `element`
blocks, then link with `satisfies`, `verifies`, `derives`, `refines`, `contains` or `traces`.

```mermaid
requirementDiagram
  requirement fast_render {
    id: 1
    text: Validate diagrams before showing them
    risk: medium
    verifymethod: test
  }
  element diagram_check {
    type: module
  }
  element example_suite {
    type: "test suite"
  }
  diagram_check - satisfies -> fast_render
  example_suite - verifies -> fast_render
```

## Packet: binary frames and headers

Map bit ranges (`start-end: "Field"` or single bit `N: "Flag"`).

```mermaid
packet
  0-15: "Source Port"
  16-31: "Destination Port"
  32-63: "Sequence Number"
  64-79: "Flags"
  80-95: "Checksum"
```

## Railroad: grammars and DSL syntax

Four dialects: `railroad-ebnf-beta` (EBNF), `railroad-abnf-beta` (ABNF), `railroad-peg-beta` (PEG) and
`railroad-beta` (functional combinators). End each rule with `;`.

```mermaid
railroad-ebnf-beta
title "Filter query syntax"

query = term ( ( "AND" | "OR" ) term )* ;
term = [ "NOT" ] field ":" value ;
field = "status" | "owner" | "tag" ;
value = word | '"' word '"' ;
```

## Kanban: work items by status

Columns are top-level nodes; indented cards belong to the column above. Optional metadata goes in `@{ ... }`.

```mermaid
kanban
  backlog[Backlog]
    t1[Add dark mode tests]@{ priority: 'Low' }
  doing[In progress]
    t2[Migrate auth middleware]@{ ticket: ENG-142, assigned: 'maya', priority: 'High' }
  review[In review]
    t3[Fix webhook retry jitter]@{ ticket: ENG-138, assigned: 'sam' }
  done[Done]
    t4[Upgrade pele to 1.13]
```

## User journey: experience across steps

Group steps under `section` as `Task: score: Actor` where score is `1` (painful) to `5` (smooth).

```mermaid
journey
  title First-time local setup
  section Clone and install
    Clone repo: 5: Dev
    Run npm install: 4: Dev
    Configure env secrets: 2: Dev
  section First run
    Start dev server: 5: Dev
    Seed local DB: 3: Dev
```

## Ishikawa: root-cause analysis

The first line is the effect; unindented lines below are cause categories, with causes indented underneath.

```mermaid
ishikawa-beta
  Slow checkout
  Frontend
    Large bundle
    Blocking fonts
  Backend
    N+1 queries
    Unindexed lookup
  Infrastructure
    Cold starts
```

## Cynefin: triage by uncertainty

Domains: `clear`, `complicated`, `complex`, `chaotic` and optional `confusion`. Edges can show domain shifts.

```mermaid
cynefin-beta
  title Where our open issues sit
  complex
    "Pricing model"
  complicated
    "Zero-downtime migration"
  clear
    "Release checklist"
  chaotic
    "Production outage"
  complex --> complicated : "Pattern found"
  complicated --> clear : "Runbook written"
```

## Wardley map: build vs buy and evolution

Coordinates are `[visibility, evolution]` from `0` to `1`. Optional labels `(build)`, `(buy)`, `(outsource)`,
`(market)` and `evolve Name target` show strategy.

```mermaid
wardley-beta
  title Platform sourcing
  anchor User [0.95, 0.70]
  component Core App [0.75, 0.35] (build)
  component Auth [0.50, 0.75] (buy)
  component Hosting [0.20, 0.90] (market)
  User -> Core App
  Core App -> Auth
  Core App -> Hosting
  evolve Core App 0.55
```

## Venn: shared ownership and overlap

Declare `set` circles and `union` overlaps; indent `text` lines inside sets or unions to list items.

```mermaid
venn-beta
  title Ownership across the stack
  set A["Frontend"]
    text A1["UI state"]
  set B["Backend"]
    text B1["Migrations"]
  union A,B["Shared"]
    text AB1["OpenAPI types"]
```

## Treemap: hierarchical proportions

Indent children under quoted group names; leaves end with `: value`.

```mermaid
treemap-beta
"Bundle size (KB)"
  "App"
    "Editor": 180
    "Router": 45
  "Vendor"
    "Renderer": 320
    "Icons": 95
```

## Radar: multi-axis comparison

Define `axis` dimensions, plot `curve` series in axis order, and set `min` / `max`.

```mermaid
radar-beta
  title Queue options compared
  axis ops["Low ops"], speed["Throughput"], retry["Retries"], cost["Low cost"]
  curve a["pg-boss"]{5, 3, 4, 5}
  curve b["Temporal"]{2, 5, 5, 3}
  graticule polygon
  max 5
```

## XY chart: trends and benchmarks

Combine `bar` and named `line` series over an `x-axis` and `y-axis`.

```mermaid
xychart
  title "API latency after caching (ms)"
  x-axis ["Mon", "Tue", "Wed", "Thu", "Fri"]
  y-axis "Milliseconds" 0 --> 250
  line "p95" [220, 210, 140, 125, 118]
  line "p50" [85, 82, 54, 48, 45]
```

## Sankey: volume and budget flows

List `source,target,value` rows (CSV format).

```mermaid
sankey
  Prompt,System rules,1200
  Prompt,Tool schemas,2400
  Prompt,Conversation,6400
  Conversation,Code read,4200
  Conversation,Reasoning,2200
```
