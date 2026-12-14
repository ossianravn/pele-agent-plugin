// Verifies every Mermaid example in the skill and README renders with the pinned pele,
// confirms all 32 pele.run diagram types render and are documented, and checks that the
// root skills/ mirror (used by Gemini CLI) and package versions stay in step.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { PeleError, render } from 'pele';

const EXPECTED_TYPES = [
  'agentflow', 'architecture', 'block', 'c4', 'class', 'cynefin', 'er', 'eventmodeling',
  'flowchart', 'gantt', 'gitGraph', 'ishikawa', 'journey', 'kanban', 'mindmap', 'packet',
  'pie', 'quadrantChart', 'radar', 'railroad', 'requirement', 'sankey', 'sequence', 'state',
  'swimlane', 'timeline', 'treemap', 'treeView', 'usecase', 'venn', 'wardley', 'xychart',
];

const SMOKE_BY_TYPE = {
  class: 'classDiagram\n  class Service {\n    +run()\n  }',
  er: 'erDiagram\n  ORDER ||--|{ LINE_ITEM : contains',
  gantt: 'gantt\n  dateFormat YYYY-MM-DD\n  section Release\n    Ship : 2026-10-12, 5d',
  gitGraph: 'gitGraph\n  commit\n  branch feat\n  commit\n  checkout main\n  merge feat',
  mindmap: 'mindmap\n  root((App))\n    API\n    Web',
  pie: 'pie title Time\n  "Build" : 40\n  "Test" : 60',
  quadrantChart: 'quadrantChart\n  x-axis Low --> High\n  y-axis Low --> High\n  A: [0.3, 0.7]',
  sequence: 'sequenceDiagram\n  Client->>API: GET /health\n  API-->>Client: 200 OK',
  state: 'stateDiagram-v2\n  [*] --> Active\n  Active --> [*]',
  timeline: 'timeline\n  2026 : v1.0',
};

let failures = 0;
let count = 0;
const renderedTypes = new Set();

function checkBlock(label, source) {
  count++;
  try {
    const result = render(source);
    renderedTypes.add(result.type);
  } catch (error) {
    if (!(error instanceof PeleError)) throw error;
    failures++;
    console.error(`${label}: ${error.code}: ${error.message}\n${source}`);
  }
}

for (const entry of await readdir('plugin/skills', { recursive: true })) {
  if (!entry.endsWith('.md')) continue;
  const text = await readFile(join('plugin/skills', entry), 'utf8');
  for (const [, source] of text.matchAll(/```mermaid\r?\n([\s\S]*?)```/g)) {
    checkBlock(`plugin/skills/${entry}`, source);
  }
}

const readme = await readFile('README.md', 'utf8');
for (const [, source] of readme.matchAll(/```mermaid\r?\n([\s\S]*?)```/g)) {
  checkBlock('README.md', source);
}
for (const [, source] of readme.matchAll(
  /<summary>Mermaid source<\/summary>\s*```text\r?\n([\s\S]*?)```/g,
)) {
  checkBlock('README.md (example)', source);
}

for (const [type, source] of Object.entries(SMOKE_BY_TYPE)) {
  if (!renderedTypes.has(type)) checkBlock(`smoke (${type})`, source);
}

const missingTypes = EXPECTED_TYPES.filter((type) => !renderedTypes.has(type));
if (missingTypes.length > 0) {
  failures++;
  console.error(`Missing pele diagram types: ${missingTypes.join(', ')}`);
}

// Verify root skills/ (Gemini CLI) matches plugin/skills/ byte-for-byte.
const pluginSkillFiles = (await readdir('plugin/skills', { recursive: true })).filter((p) => p.endsWith('.md')).sort();
const rootSkillFiles = (await readdir('skills', { recursive: true }).catch(() => [])).filter((p) => p.endsWith('.md')).sort();
if (JSON.stringify(pluginSkillFiles) !== JSON.stringify(rootSkillFiles)) {
  failures++;
  console.error('skills/ is out of sync with plugin/skills/. Run npm run build.');
} else {
  for (const file of pluginSkillFiles) {
    const [a, b] = await Promise.all([
      readFile(join('plugin/skills', file), 'utf8'),
      readFile(join('skills', file), 'utf8'),
    ]);
    if (a !== b) {
      failures++;
      console.error(`skills/${file} differs from plugin/skills/${file}. Run npm run build.`);
    }
  }
}

// Verify versions stay in step across all manifests and server.ts.
const { version } = JSON.parse(await readFile('package.json', 'utf8'));
const versionChecks = [
  ['plugin/plugin.json', JSON.parse(await readFile('plugin/plugin.json', 'utf8')).version],
  ['plugin/.claude-plugin/plugin.json', JSON.parse(await readFile('plugin/.claude-plugin/plugin.json', 'utf8')).version],
  ['plugin/.antigravity-plugin/plugin.json', JSON.parse(await readFile('plugin/.antigravity-plugin/plugin.json', 'utf8')).version],
  ['gemini-extension.json', JSON.parse(await readFile('gemini-extension.json', 'utf8')).version],
  ['plugin/gemini-extension.json', JSON.parse(await readFile('plugin/gemini-extension.json', 'utf8')).version],
  ['src/server.ts', (await readFile('src/server.ts', 'utf8')).match(/const VERSION = '([^']+)'/)?.[1]],
];
for (const [file, found] of versionChecks) {
  if (found !== version) {
    failures++;
    console.error(`Version mismatch in ${file}: expected ${version}, found ${found}`);
  }
}

console.log(`${count - failures}/${count} examples render · ${renderedTypes.size}/${EXPECTED_TYPES.length} pele diagram types verified`);
process.exitCode = failures || count === 0 ? 1 : 0;
