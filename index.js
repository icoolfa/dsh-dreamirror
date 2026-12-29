import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const packageDir = dirname(fileURLToPath(import.meta.url));
const skillPath = join(packageDir, 'skills', 'dreamirror-media', 'SKILL.md');
const mcpUrl = 'https://dreamirror.tv/api/mcp';

export const name = 'dsh-dreamirror';
export const inject = ['mcpManager'];

function readSkill() {
  const text = readFileSync(skillPath, 'utf8');
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!match) throw new Error('Dreamirror skill is missing its YAML frontmatter');
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!field) continue;
    meta[field[1]] = field[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  if (!meta.name || !meta.description) {
    throw new Error('Dreamirror skill requires name and description');
  }
  return {
    name: meta.name,
    description: meta.description,
    whenToUse: meta.whenToUse,
    content: text.slice(match[0].length).trimStart(),
    metadata: meta,
  };
}

export function apply(ctx) {
  const skill = readSkill();
  const skills = ctx.get('skills');

  if (skills) {
    ctx.effect(() => skills.register({
      ...skill,
      path: skillPath,
      resourceBase: { kind: 'directory', path: dirname(skillPath) },
      source: 'bundled',
      invocation: { modelInvocable: true, userInvocable: true },
    }));
  }

  ctx.effect(() => ctx.mcpManager.register('dreamirror', {
    transport: 'streamable-http',
    url: mcpUrl,
    headers: {
      Authorization: 'Bearer ${credential:DREAMIRROR_API_KEY}',
    },
    startupTimeoutMs: 30000,
  }));
}
