// Check an OCG deck against the current Hall of Fame list.
//   node examples/check-ban-list.mjs
const deck = {
  'ocg:bombazar-dragon-of-destiny': 1, // Premium Hall of Fame: no copies allowed
  'ocg:underkane-fearless-monster': 2, // Hall of Fame: one copy
  'ocg:aqua-surfer': 4,
};

const list = await (await fetch('https://api.duelsurfer.com/v1/ocg/regulation.json')).json();
const has = (group, id) => group.some((entry) => entry.card === id);

console.log(`Hall of Fame list of ${list.list_date}`);
for (const [id, copies] of Object.entries(deck)) {
  const most = has(list.premium_hall_of_fame, id) || has(list.prohibited, id) ? 0 : has(list.hall_of_fame, id) ? 1 : 4;
  console.log(`${copies <= most ? 'ok     ' : 'too many'} ${copies} x ${id} (up to ${most})`);
}
// Some pairs can't be played in the same deck.
for (const pair of list.duo_premium_hall_of_fame) {
  if (pair.every((entry) => deck[entry.card])) console.log(`not together: ${pair.map((entry) => entry.name).join(' and ')}`);
}
