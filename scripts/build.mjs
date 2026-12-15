// Bundles the MCP server and copies the board page into plugin/dist/, which is committed so that
// installed plugins run without an npm install.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { build, transform } from 'esbuild';

const require = createRequire(import.meta.url);

await rm('plugin/dist', { recursive: true, force: true });
const { metafile } = await build({
  entryPoints: ['src/server.ts'],
  outfile: 'plugin/dist/server.mjs',
  bundle: true,
  minify: true,
  metafile: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  legalComments: 'none',
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
});
// The board scripts ship as written; parsing them here makes a syntax error fail the build.
await transform(await readFile('web/theme.js', 'utf8'), { loader: 'js' });
await transform(await readFile('web/board.js', 'utf8'), { loader: 'js' });
await mkdir('plugin/dist/web', { recursive: true });
await cp('web', 'plugin/dist/web', { recursive: true });
await cp(require.resolve('pele/global'), 'plugin/dist/web/pele.global.js');
await cp('LICENSE', 'plugin/LICENSE');
await writeFile('plugin/dist/THIRD_PARTY_LICENSES.txt', await notices(['pele', ...bundledPackages(metafile)]));
// Gemini CLI installs from the repository root and discovers skills under skills/,
// while Claude Code, Codex and Antigravity install from plugin/. Keep them in sync.
await rm('skills', { recursive: true, force: true });
await cp('plugin/skills', 'skills', { recursive: true });

function bundledPackages({ inputs }) {
  const names = Object.keys(inputs)
    .map((path) => path.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1])
    .filter(Boolean);
  return [...new Set(names)].sort();
}

async function notices(names) {
  const sections = [];
  for (const name of [...new Set(names)]) {
    const dir = join('node_modules', name);
    const { version, license } = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'));
    const file = (await readdir(dir)).find((entry) => /^licen[cs]e/i.test(entry));
    const text = file ? await readFile(join(dir, file), 'utf8') : `License: ${license}`;
    sections.push(`${name}@${version}\n\n${text.trim()}\n`);
  }
  return sections.join(`\n${'-'.repeat(72)}\n\n`);
}
