// Builds GymTracker from its source. Usage: node tools/build.mjs [source, usually app/] [target, usually dist/]
//   <target>/app      the installable app: a handful of files in one folder, to be put on GitHub Pages or any other web address
//   <target>/preview  the same app as a preview for Claude, without the parts a hosted preview can't use
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import * as where from './where.mjs';
const { build } = where.need('esbuild');
const src = path.resolve(process.argv[2] || where.app), target = path.resolve(process.argv[3] || where.dist), read = f => fs.readFileSync(path.join(src, f)), text = f => read(f).toString('utf8'), sha = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 20);
// Everything ready-made keeps its id for good, because what people logged points to it. This list only ever grows.
const idFile = where.root + '/tools/released-ids.json', data = async (f, names) => { const m = await import(path.join(src, 'js/data', f)); return names.flatMap(n => m[n].map(o => o.id)); };
const now = { exercises: await data('exercises.js', ['PRESET_EXERCISES']), workouts: await data('workouts.js', ['PRESET_WORKOUTS']), programs: await data('workouts.js', ['PRESET_PROGRAMS']), foods: [...await data('foods.js', ['PRESET_FOODS']), ...await data('brands.js', ['PRESET_BRANDS'])], recipes: await data('recipes.js', ['PRESET_RECIPES']) };
const known = fs.existsSync(idFile) ? JSON.parse(fs.readFileSync(idFile)) : {}; for (const [k, l] of Object.entries(known)) { const gone = l.filter(id => !now[k].includes(id)); if (gone.length) throw new Error(`Ready-made ${k} are missing, which would leave holes in people's logs: ${gone.join(', ')}`); }
if (src === where.app) fs.writeFileSync(idFile, JSON.stringify(now));
const { VERSION, NAME, DATE, NEWS } = await import(path.join(src, 'js/version.js') + '?' + Date.now());

// The drawings in one file: length of the list, the list, the pictures.
const pics = fs.readdirSync(path.join(src, 'img/ex')).filter(f => f.endsWith('.webp')).sort(), list = {}, bodies = []; let at = 0;
for (const f of pics) { const b = read('img/ex/' + f); list[f.slice(0, -5)] = [at, b.length]; at += b.length; bodies.push(b); }
const index = Buffer.from(JSON.stringify(list)), len = Buffer.alloc(4); len.writeUInt32LE(index.length); const pictures = Buffer.concat([len, index, ...bodies]);

const flat = { name: 'flat', setup(b) { b.onLoad({ filter: /js\/scan\.js$/ }, () => ({ contents: text('js/scan.js').replace("'./vendor/zxing_reader.wasm'", "'./reader.wasm'"), loader: 'js' })); b.onLoad({ filter: /js\/table\.js$/ }, () => ({ contents: text('js/table.js').replace("'./reader/letters.wasm'", "'./letters.wasm'").replace("'./reader/letters.bin'", "'./letters.bin'").replace("'./reader/worker.js'", "'./letters.js'"), loader: 'js' })); b.onLoad({ filter: /js\/version\.js$/ }, () => ({ contents: text('js/version.js').replace("BUILD = 'source'", "BUILD = '__BUILD__'"), loader: 'js' })); } };
const js = async () => (await build({ entryPoints: [path.join(src, 'js/app.js')], bundle: true, write: false, format: 'esm', minify: true, legalComments: 'none', charset: 'utf8', target: ['es2022', 'safari15.4', 'chrome100', 'firefox101'], plugins: [flat], logLevel: 'warning' })).outputFiles[0].text;
// The reader for nutrition tables runs in a worker, so it is a file of its own
const worker = (await build({ entryPoints: [path.join(src, 'js/reader/worker.js')], bundle: true, write: false, format: 'esm', minify: true, legalComments: 'none', charset: 'utf8', target: ['es2022', 'safari15.4', 'chrome100', 'firefox101'], logLevel: 'warning' })).outputFiles[0].text;
const css = (await build({ stdin: { contents: text('css/app.css').replace(/url\(\.\.\/fonts\//g, 'url('), loader: 'css' }, write: false, minify: true, charset: 'utf8', logLevel: 'warning' })).outputFiles[0].text;
const page = text('index.html').replace('href="css/app.css"', 'href="app.css"').replace('fonts/archivo-latin.woff2', 'archivo-latin.woff2').replace(/href="icons\//g, 'href="').replace('src="js/app.js"', 'src="app.js"');
const files = { 'app.css': css, 'start.js': text('start.js'), 'licenses.txt': text('licenses.txt'), 'pictures.bin': pictures, 'reader.wasm': read('js/vendor/zxing_reader.wasm'), 'letters.js': worker, 'letters.wasm': read('js/reader/letters.wasm'), 'letters.bin': read('js/reader/letters.bin'), ...Object.fromEntries(['archivo-latin.woff2', 'archivo-latin-ext.woff2'].map(f => [f, read('fonts/' + f)])), ...Object.fromEntries(fs.readdirSync(path.join(src, 'icons')).map(f => [f, read('icons/' + f)])) }, app = await js();
const put = (dir, all) => { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); for (const [f, b] of Object.entries(all)) fs.writeFileSync(path.join(dir, f), b); };

// The page may load its own files and nothing else. The browser itself blocks everything that would go to another address.
const POLICY = "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self' blob:; media-src 'self' blob:; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'";
const own = { ...files, 'index.html': page.replace(/<meta name="claude:search"[^>]*>\n/, '').replace(/<script>window\.GYMTRACKER = [^<]*<\/script>\n/, '').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${POLICY}">`), 'start.js': files['start.js'].replace('var G = window.GYMTRACKER = window.GYMTRACKER || {},', 'var G = window.GYMTRACKER = { packed: true },'), 'app.js': app, 'manifest.webmanifest': text('manifest.webmanifest').replace(/icons\//g, '') };
const mark = sha(Object.entries(own).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([f, b]) => f + sha(b)).join()).slice(0, 10);
own['app.js'] = app.replace('__BUILD__', mark); if (own['app.js'] === app) throw new Error('no build mark');
const listed = Object.fromEntries(Object.entries(own).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([f, b]) => [f, [sha(b), Buffer.byteLength(b)]]));
put(target + '/app', { ...own, 'sw.js': text('sw.js'), 'version.json': JSON.stringify({ app: 'io.github.normaldoctor.gymtracker', version: VERSION, name: NAME, date: DATE, build: mark, news: NEWS[0][2], files: listed }, null, 1), 'README.md': text('README-app.md') });
// The preview keeps the source files as they are, so they stay easy to read and to change.
const pre = target + '/preview'; fs.rmSync(pre, { recursive: true, force: true }); fs.cpSync(src, pre, { recursive: true }); for (const f of ['NOTES.md', 'README.md', 'README-app.md', 'sw.js', 'manifest.webmanifest']) fs.rmSync(path.join(pre, f), { force: true });
fs.writeFileSync(pre + '/index.html', text('index.html').replace('<link rel="manifest" href="manifest.webmanifest">\n', ''));
const kb = n => (n / 1024).toFixed(0) + ' kB'; console.log('version', VERSION, 'build', mark, Object.keys(own).length + 3, 'files', kb(Object.values(listed).reduce((a, f) => a + f[1], 0)), '| app.js', kb(Buffer.byteLength(own['app.js'])), 'pictures', kb(pictures.length));
