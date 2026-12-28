// Makes the fast copy of the site in dist/, which is what Vercel serves.
//
// The files in the repository are the source and run as they are (python3 -m http.server). This step changes nothing
// a visitor can see. It only:
//   1. adds a version to every picture, film and sound ("?v=…"), based on what is in its folder. A phone can then keep
//      the files for good and still get the new ones the moment something changes. The plain addresses keep working, so
//      nobody who has the app open during a release loses a picture;
//   2. makes app.css and app.js smaller and names them after their content;
//   3. writes index.html with those names in it, without the comments and smaller as well, so that all the opening needs
//      to begin arrives with the first data, and with a policy that lets only the page's own scripts run.
// It stops if a file is missing or a path in the code would not get a version.
//
//   npm ci --prefix tools --ignore-scripts && node tools/build.mjs
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync } from 'node:zlib';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const FOLDERS = ['a', 'earn', 'game', 'hall', 'intro', 'invite', 'life', 'mine', 'offers', 'profile', 'reward', 'rights', 'scene', 'side', 'wallet'];
// The picture chat apps show beside the link. They remember it by its name, so a new picture needs a new name here and in index.html;
// og.jpg holds the same picture for whoever still asks for the first name.
const ROOT_FILES = ['icon.png', 'og.jpg', 'share-2026-12.jpg'];

const read = name => readFile(path.join(root, name), 'utf8');
const short = data => createHash('sha256').update(data).digest('hex').slice(0, 10);

async function filesIn(dir, base = '') {
  const found = [];
  for (const entry of await readdir(path.join(dir, base), { withFileTypes: true })) {
    const name = base ? base + '/' + entry.name : entry.name;
    if (entry.isDirectory()) found.push(...await filesIn(dir, name));
    else found.push(name);
  }
  return found.sort();
}

// The version of a folder follows from the names and the content of its files.
async function versionOf(folder) {
  const hash = createHash('sha256');
  for (const name of await filesIn(path.join(root, folder))) {
    hash.update(name + '\0');
    hash.update(await readFile(path.join(root, folder, name)));
  }
  return hash.digest('hex').slice(0, 10);
}
const versions = Object.fromEntries(await Promise.all(FOLDERS.map(async f => [f, await versionOf(f)])));

const PATH = new RegExp('\\./(' + FOLDERS.join('|') + ')/([\\w./-]*)', 'g');
function withVersions(text, where) {
  const loose = where === 'app.js' && text.match(/\.\/(?:["'`]\s*\+|\$\{)[^\n]{0,40}/);
  if (loose) throw new Error(where + ': send "' + loose[0] + '…" through atoshiFile()');
  return text.replace(PATH, (whole, folder, name) => {
    if (!/\.\w+$/.test(name)) throw new Error(where + ': send "' + whole + '…" through atoshiFile()');
    if (!existsSync(path.join(root, folder, name))) throw new Error(where + ': ' + whole + ' does not exist');
    return whole + '?v=' + versions[folder];
  });
}

// If the minifier is missing the site is still built, only larger.
async function shrink(code, loader) {
  let esbuild;
  try { esbuild = await import('esbuild'); }
  catch { console.warn('esbuild is not installed: ' + loader + ' is copied without making it smaller'); return code; }
  // Styles only lose white space and comments: every rule stays as written.
  const how = loader === 'css' ? { minifyWhitespace: true } : { minify: true };
  return (await esbuild.transform(code, { loader, charset: 'utf8', legalComments: 'none', target: 'esnext', logLevel: 'silent', ...how })).code;
}

// The same for the scripts and styles that stand in the page itself.
async function shrinkInside(html) {
  const parts = html.split(/(<(?:script|style)>[\s\S]*?<\/(?:script|style)>)/);
  return (await Promise.all(parts.map(async part => {
    const own = part.match(/^<(script|style)>([\s\S]*)<\/\1>$/);
    return own ? '<' + own[1] + '>' + (await shrink(own[2], own[1] === 'style' ? 'css' : 'js')).trim() + '</' + own[1] + '>' : part;
  }))).join('');
}

function policyFor(html) {
  const own = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(match => "'sha256-" + createHash('sha256').update(match[1]).digest('base64') + "'");
  return [
    "default-src 'self'",
    // Browsers that know hashes ignore 'unsafe-inline'. It is there for the very old ones that do not.
    "script-src 'self' " + own.join(' ') + " 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https://i.ytimg.com",
    "media-src 'self' data: blob:",
    "connect-src 'self'",
    // weixin: and webcompt: are how WeChat's own browser talks to the WeChat app.
    // The Shorts on Video come from youtube.com, the films of the games from youtube-nocookie.com.
    "frame-src https://*.youtube.com https://www.youtube-nocookie.com weixin: weixinping: webcompt:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
}

let [html, css, js] = await Promise.all(['index.html', 'app.css', 'app.js'].map(read));
css = await shrink(withVersions(css, 'app.css'), 'css');
js = await shrink(withVersions(js, 'app.js'), 'js');
const cssName = 'app.' + short(css) + '.css', jsName = 'app.' + short(js) + '.js';

html = withVersions(html, 'index.html').replaceAll('./app.css', './' + cssName).replaceAll('./app.js', './' + jsName);
if (!html.includes('({/* versions */})')) throw new Error('index.html: the place for the versions is gone');
html = html.replace('({/* versions */})', '(' + JSON.stringify(versions) + ')');
html = await shrinkInside(html.replace(/[ \t]*<!--[\s\S]*?-->\n?/g, ''));
html = html.replace('<meta charset="utf-8">\n', line => line + '<meta http-equiv="Content-Security-Policy" content="' + policyFor(html) + '">\n');
if (!html.includes('Content-Security-Policy')) throw new Error('index.html: the place for the policy is gone');

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await Promise.all([
  writeFile(path.join(out, 'index.html'), html),
  writeFile(path.join(out, cssName), css),
  writeFile(path.join(out, jsName), js),
  ...ROOT_FILES.map(f => cp(path.join(root, f), path.join(out, f))),
  ...FOLDERS.map(f => cp(path.join(root, f), path.join(out, f), { recursive: true })),
]);

const kb = text => Math.round(brotliCompressSync(text).length / 1024) + ' KB';
console.log('index.html ' + kb(html) + ', styles ' + kb(css) + ', script ' + kb(js) + ' (compressed)');
