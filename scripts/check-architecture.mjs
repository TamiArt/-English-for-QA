import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const roots = ['src', 'scripts', 'tests'];
const sourceFile = /\.(?:ts|tsx|js|mjs|cjs|css)$/;
const violations = [];

function check(directory) {
  for (const item of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    if (item.isDirectory()) check(path);
    else if (sourceFile.test(path)) {
      const lines = readFileSync(path, 'utf8').split(/\r?\n/).length;
      if (lines > 1500) violations.push(`${path}: ${lines} lines (maximum 1500)`);
    }
  }
}
roots.forEach(check);

const tracked = execFileSync('git', ['ls-files', 'node_modules', 'dist'], { encoding: 'utf8' }).trim();
if (tracked) violations.push('Generated dependencies or build output are tracked in Git.');
if (violations.length) {
  console.error(violations.join('\n'));
  process.exitCode = 1;
} else console.log('Architecture checks passed.');
