# Compatibility record

Observed behavior, not promises. Add a row when a host, version or install path is exercised.

| Date | Host and version | OS | Install source | Check | Outcome |
| --- | --- | --- | --- | --- | --- |
| 2026-10-19 | Claude Code 2.1.303 | Windows 11, Node 24.19 | Local marketplace (path with spaces), isolated `CLAUDE_CONFIG_DIR` | `claude plugin validate`; marketplace add, install, `plugin details` | Pass: 1 skill, 1 MCP server, ~111 always-on tokens |
| 2026-10-19 | Claude Code 2.1.303 | Windows 11 | `--plugin-dir` on the staged package | One headless turn | Skill fired, `show_diagram` called with status classes and caption |
| 2026-10-19 | Codex CLI 0.163.0 | Windows 11 | Local marketplace, isolated `CODEX_HOME` | `codex plugin marketplace add`, `codex plugin add`, `codex mcp list`, `codex debug prompt-input` | Pass: installed to cache, server registered with cwd = plugin root, skill listed in the model prompt |
| 2026-10-19 | Codex CLI 0.163.0 | Windows 11 | Server attached with `-c mcp_servers…` (no skill) | Two `codex exec` turns | Unprompted: answered with Mermaid in chat. Asked for the board: one correct `show_diagram` call |
| 2026-10-19 | Claude Code 2.1.303 | Windows 11 | GitHub `ossianravn/pele-agent-plugin` @ 15156c8 (private), isolated profile | Marketplace add, install, `plugin details`, installed server started and called | Pass: 2.1 MB install, no `node_modules` |
| 2026-10-19 | Codex CLI 0.163.0 | Windows 11 | GitHub @ 15156c8 (private), isolated `CODEX_HOME` | Marketplace add, `plugin add`, `codex mcp list`, installed server started and called | Pass |
| 2026-10-19 | Headless Chromium (Playwright 1.64) | Windows 11 | Built `dist/` | Board at 1440 and 390 px, light and dark; live update, follow and unread behavior | Pass |
| 2026-12-14 | Antigravity CLI 1.5.29 | Windows 11, Node 24.19 | Local `plugin/` (and repo root fallback), isolated `USERPROFILE` | `agy plugin validate ./plugin`, `agy plugin install ./plugin`, `agy plugin list --json` | Pass: 1 skill (`visualize`), 1 MCP server (`pele-board`), `.antigravity-plugin/plugin.json`, `mcp_config.json`, `assets/logo.svg` |
| 2026-12-14 | Gemini CLI 0.73.0 | Windows 11, Node 24.19 | Local repo root and `plugin/`, isolated `GEMINI_CLI_HOME` | `gemini extensions validate .`, `gemini extensions validate ./plugin`, `gemini extensions install . --consent` | Pass: validated and installed with `plugin/dist/server.mjs` and `skills/visualize` |
| 2026-12-14 | Claude Code 2.1.337 | Windows 11, Node 24.19 | Local marketplace and `plugin/` | `claude plugin validate .`, `claude plugin validate ./plugin` | Pass: 0 warnings, 1 skill, 1 MCP server |
| 2026-12-14 | Codex CLI 0.163.0 | Windows 11, Node 24.19 | Local marketplace, isolated `CODEX_HOME` | `codex plugin marketplace add .`, `codex plugin add pele-board@pele-board`, `codex mcp list` | Pass: installed 0.3.0 to cache, `pele-board` enabled |
| 2026-12-14 | MCP stdio + HTTP/SSE + `pele@1.13.0` | Windows 11, Node 24.19 | Built `plugin/dist/server.mjs` | JSON-RPC `show_diagram` (`railroad`, `usecase`, `treemap`, `c4`, invalid source) + `remove_diagram` + `/events` SSE + `npm run check:examples` | Pass: 43/43 examples render across all 32 pele diagram types |

## Not yet exercised

- Live Antigravity and Gemini CLI agent turns after GitHub install (local isolated installs and validation passed).
- The Codex app's Plugins screen, and the skill triggering in a live Codex turn after a real install.
- macOS and Linux (browser opening uses `open` and `xdg-open`).

## Host facts this package relies on

Checked 2026-10-19 against <https://code.claude.com/docs/en/plugins/manifest-reference>,
<https://developers.openai.com/plugins/build/plugins> and Codex 0.163.0, and 2026-12-14 against
<https://antigravity.google/docs/build-plugins>, <https://geminicli.com/docs/extensions/reference/>,
Antigravity CLI 1.5.29 and Gemini CLI 0.73.0.

- Claude Code reads `.claude-plugin/plugin.json`; the server is declared inline there, not in a root `.mcp.json`,
  which Claude Code would also load as project config when this repository is opened.
- Codex reads root `plugin.json` only when its `$schema` is the Agent Plugins URL, and always reads root `mcp.json`.
  It starts the server with cwd set to the plugin root and does not pass the parent environment through, so the
  board shows no project name under Codex.
- Antigravity reads `plugin/.antigravity-plugin/plugin.json` (which takes precedence over `plugin/plugin.json` and
  supports `displayName`, `logo` and `suggestedPrompts`) alongside `plugin/mcp_config.json` (which works whether or
  not `enable-agent-plugins-spec` is enabled). Installing from the repository root without `/tree/main/plugin` also
  works via `agy`'s Gemini CLI extension converter.
- Gemini CLI installs from the repository root (`git clone`) and loads `gemini-extension.json` plus `skills/` at
  the extension root; it does not run `npm install`. `scripts/build.mjs` mirrors `plugin/skills/` to root `skills/`
  so both layouts stay identical, and `gemini-extension.json` passes `PELE_BOARD_PROJECT: "${workspacePath}"`.
  `plugin/gemini-extension.json` also supports installing `./plugin` directly or packaging `plugin/` as a release archive.
- Codex, Antigravity and Gemini CLI do not install dependencies, so `plugin/dist/` is committed and self-contained.
- Claude Code runs `npm` in a Git-installed plugin whose root has `package.json` and a lockfile, and installs
  devDependencies too: with the plugin at the repository root, a GitHub install pulled 75 MB of build tools.
  The plugin therefore lives in `plugin/`, which has no `package.json`.
