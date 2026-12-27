// Where everything is. All scripts ask here, so the repository can lie in any folder, on any machine.
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const app = root + '/app';                                   // The app's source
export const site = root + '/docs';                                 // The web version, as it is published
export const android = root + '/android';
export const dist = root + '/dist';                                 // What tools/build.mjs made last: dist/app and dist/preview
export const files = root + '/tests/files';                         // Pictures the tests use
export const old = root + '/tests/old';                             // Older versions, for the tests that update from them
export const out = root + '/out';                                   // What the tests leave behind: pictures, exported files
fs.mkdirSync(out + '/shots/v1', { recursive: true });

export const chrome = process.env.CHROME || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(f => fs.existsSync(f));

// A package that isn't part of the repository (esbuild, Playwright): installed in tools/, or for the whole machine.
export function need(name) {
  const places = [root + '/tools', '/opt/npm-tools', '/home/claude/.npm-global/lib']; let first;
  for (const p of places) try { return createRequire(p + '/x.js')(name); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; first ||= e; }
  try { return createRequire(path.dirname(execFileSync('npm', ['root', '-g']).toString().trim()) + '/x.js')(name); } catch (e) { throw new Error(`${name} is missing. Run "npm ci" in the folder tools.`, { cause: first }); }
}
