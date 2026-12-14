# Pele Board

See what your coding agent is thinking. Pele Board adds a local MCP server (`show_diagram`, `remove_diagram`) and
a `visualize` skill so your agent can draw plans, processes, architecture, schemas, metrics and live progress on a
page in your browser, rendered by [pele](https://pele.run).

## Requirements

- Node.js 20 or later on your local machine (no account or API key required).

## What it provides

- **MCP server (`pele-board`)**: Validates Mermaid source with pele before showing it, returns syntax errors with
  line and column so the agent can fix them, and pushes updates to the open browser tab over Server-Sent Events.
- **Skill (`visualize`)**: Teaches the agent when a diagram helps, which of pele's 32 diagram types fits the task,
  and how to update a living progress diagram in place with `done`, `active`, `blocked` and `todo` status classes.

## Privacy

The board listens only on `127.0.0.1`, refuses requests for other host names, and keeps diagrams in memory for the
session. Nothing is uploaded.

Full documentation and examples: <https://github.com/ossianravn/pele-agent-plugin>.
