// Rewrites data/, icons/, schema/ and the numbers in README.md from the live DM API.
//   node scripts/refresh.mjs                 from https://api.duelsurfer.com/v1
//   node scripts/refresh.mjs path/to/v1      from a copy on disk
// Runs once a day (.github/workflows/refresh.yml). Nothing to install: Node 18 or later.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { gunzipSync } from 'node:zlib';

const FROM = process.argv[2] ?? 'https://api.duelsurfer.com/v1';
const web = FROM.startsWith('http');

async function read(path) {
  if (!web) return readFile(`${FROM}/${path}`);
  const url = `${FROM}/${path.split('/').map(encodeURIComponent).join('/')}`;
  for (let attempt = 1; ; attempt++) {
    const answer = await fetch(url).catch((error) => ({ ok: false, status: error.message }));
    if (answer.ok) return Buffer.from(await answer.arrayBuffer());
    if (attempt === 4) throw new Error(`${url}: ${answer.status}`);
    await new Promise((done) => setTimeout(done, attempt * 2000));
  }
}
const json = async (path) => JSON.parse(await read(path));
const written = new Set();
async function write(path, body) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, Buffer.isBuffer(body) ? body : `${JSON.stringify(body, null, 1)}\n`);
  written.add(path.normalize('NFC'));
}
/** A few at a time, so a refresh is never a burst. */
async function each(items, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await work(queue.shift()); }));
}

const manifest = await json('manifest.json');
const paths = manifest.files.map((file) => file.path);
const bulk = JSON.parse(gunzipSync(await read('bulk/cards.json.gz')));
const cards = Array.isArray(bulk) ? bulk : bulk.cards;

// Never replace a full repository with a broken download.
const expected = Object.values(manifest.games).reduce((sum, game) => sum + game.cards, 0);
if (cards.length !== expected) throw new Error(`The download has ${cards.length} cards; the manifest says ${expected}`);

for (const card of cards) await write(`data/${card.id.replace(':', '/cards/')}.json`, card);

// A set lists its printings by id: the full records are inside the cards.
await each(paths.filter((path) => /^[a-z]+\/sets\/(?!index).+\.json$/.test(path)), async (path) => {
  const set = await json(path);
  set.printings = set.printings?.map(({ id, card, number, rarity }) => ({ id, card, number, rarity }));
  await write(`data/${path}`, set);
});

const shared = ['keywords.json', 'icons.json', 'illustrators.json'];
const perGame = /^[a-z]+\/(sets\/index|formats|regulation|regulations|rulings|blocks|terms|new-division|hall-of-fame)\.json$/;
await each(paths.filter((path) => shared.includes(path) || perGame.test(path)), async (path) => write(`data/${path}`, await json(path)));
await each(paths.filter((path) => /^(icons\/.+\.svg|schema\/.+\.json)$/.test(path)), async (path) => write(path, await read(path)));

await write('data/version.json', { version: manifest.data_version, licence: manifest.licence, attribution: manifest.attribution });

// Whatever the API no longer has goes.
for (const folder of ['data', 'icons', 'schema']) {
  for (const entry of await readdir(folder, { recursive: true, withFileTypes: true })) {
    const path = `${entry.parentPath ?? entry.path}/${entry.name}`;
    if (entry.isFile() && !written.has(path.normalize('NFC'))) await rm(path);
  }
}

// The numbers in the README.
const facts = { version: manifest.data_version };
for (const [game, counts] of Object.entries(manifest.games)) for (const [what, count] of Object.entries(counts)) facts[`${game}.${what}`] = count.toLocaleString('en');
facts.rulings = (await json('ocg/rulings.json')).entries.length.toLocaleString('en');
facts.keywords = String((await json('keywords.json')).keywords.length);
facts.icons = String((await json('icons.json')).icons.length);
const readme = await readFile('README.md', 'utf8');
await writeFile('README.md', readme.replace(/<!--(\S+)-->[^<]*<!--\/-->/g, (all, name) => (name in facts ? `<!--${name}-->${facts[name]}<!--/-->` : all)));

console.log(`Data version ${facts.version}: ${written.size} files`);
