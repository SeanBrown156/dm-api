// Find cards by English name, Japanese name or nickname.
//   node examples/find-a-card.mjs "bolshack dragon"
//   node examples/find-a-card.mjs ボルシャック tcg
const [words = 'aqua surfer', game = 'ocg'] = process.argv.slice(2);
const API = 'https://api.duelsurfer.com/v1';

const cards = await (await fetch(`${API}/${game}/search.json`)).json();
const wanted = words.toLowerCase();
const found = cards.filter((card) => [card.en, card.ja, card.aliases].flat().some((name) => name?.toLowerCase().includes(wanted)));

for (const card of found.slice(0, 20)) {
  const slug = card.id.split(':')[1];
  console.log(`${card.en.join(' / ') || card.ja.join(' / ')}  ${API}/${game}/cards/${encodeURIComponent(slug)}.json`);
}
console.log(`${found.length} found${found.length > 20 ? ', showing 20' : ''}`);
