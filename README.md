# DM API

Every Duel Masters card as open data: the Japanese OCG, the English TCG, Duel Masters Play's and Kaijudo. Card text in Japanese and English, printings, sets, rulings, ban lists, keywords, symbols, and an address for every card picture.

It's free. There's no account and no key.

```
https://api.duelsurfer.com/v1/ocg/cards/bolshack-dragon.json
```

| Japanese card | The same card in English |
|---|---|
| <img src="https://pub-b051bc1db14049ce9b1fb898a04e4453.r2.dev/site/tools/3/c-dmbd-10-010-ja.webp" alt="Deddam, Disaster in Japanese" width="220"> | <img src="https://pub-b051bc1db14049ce9b1fb898a04e4453.r2.dev/site/tools/3/c-dmbd-10-010-en.webp" alt="Deddam, Disaster in English" width="220"> |

**Contents:** [What's covered](#whats-covered) · [Quick start](#quick-start) · [Addresses](#addresses) · [What a card looks like](#what-a-card-looks-like) · [Card pictures](#card-pictures) · [Recipes](#recipes) · [Good to know](#good-to-know) · [What's in this repository](#whats-in-this-repository) · [Licence](#licence) · [Credits](#credits)

## What's covered

| Game | In addresses | Cards | Printings | Sets |
|---|---|---:|---:|---:|
| OCG, the Japanese card game | `ocg` | <!--ocg.cards-->12,114<!--/--> | <!--ocg.printings-->24,937<!--/--> | <!--ocg.sets-->422<!--/--> |
| TCG, the English game from 2004 | `tcg` | <!--tcg.cards-->906<!--/--> | <!--tcg.printings-->1,066<!--/--> | <!--tcg.sets-->25<!--/--> |
| Duel Masters Play's, the phone game | `plays` | <!--plays.cards-->4,525<!--/--> | <!--plays.printings-->4,982<!--/--> | <!--plays.sets-->68<!--/--> |
| Kaijudo | `kaijudo` | <!--kaijudo.cards-->1,139<!--/--> | <!--kaijudo.printings-->1,299<!--/--> | <!--kaijudo.sets-->27<!--/--> |

Data version **<!--version-->2026-12-29<!--/-->**. Also included: <!--rulings-->4,311<!--/--> official OCG rulings with English translations, every Hall of Fame list since 2004, community formats, <!--keywords-->232<!--/--> keywords and <!--icons-->636<!--/--> symbols.

The four games are kept apart. A card that exists in more than one has a record in each, because the text, cost or power can differ, and the records link to each other.

## Quick start

Open an address in your browser and you'll see the data. In code, it's one request:

```js
const card = await (await fetch('https://api.duelsurfer.com/v1/ocg/cards/aqua-surfer.json')).json();

card.faces[0].name.en.value; // "Aqua Surfer"
card.faces[0].text.en.value; // the English rules text
card.face.en.url;            // a picture of the card in English
```

```python
import json, urllib.request

request = urllib.request.Request(
    "https://api.duelsurfer.com/v1/ocg/cards/aqua-surfer.json",
    headers={"User-Agent": "my-duel-masters-app"},
)
card = json.load(urllib.request.urlopen(request))
print(card["faces"][0]["name"]["en"]["value"])
```

It works from a web page too: every address allows requests from any site.

**How do I find a card's address?** It's the English name in lower case with dashes, like `aqua-surfer`. To be sure, look the name up in `ocg/search.json`, which lists every card with its Japanese name, English name and nicknames.

## Addresses

Every address starts with `https://api.duelsurfer.com/v1/`. Swap `ocg` for `tcg`, `plays` or `kaijudo` to get another game.

**Cards and sets, in every game**

| Address | What you get |
|---|---|
| `ocg/cards/aqua-surfer.json` | One card: text, every printing, pictures, related cards and rulings |
| `ocg/cards/index.json` | Every card's id, name and address |
| `ocg/search.json` | Names, nicknames, type, civilizations, cost, races and power for every card, for building your own search |
| `ocg/printings/dm-05-024.json` | One printing: number, rarity, artist, flavour text and pictures |
| `ocg/sets/index.json` | Every set, with its release date and pack picture |
| `ocg/sets/dm-05.json` | One set and the cards in it |
| `ocg/formats.json` | Formats, with deck size and card pool |

**Rulings and ban lists**

| Address | What you get |
|---|---|
| `ocg/rulings.json` | Every official ruling |
| `ocg/rulings/39797.json` | One ruling: the question, the answer and the cards it's about |
| `ocg/regulation.json` | The current Hall of Fame list |
| `ocg/regulations.json` | Every Hall of Fame list since 2004, with what changed |
| `plays/hall-of-fame.json` | The Play's Hall of Fame |
| `plays/new-division.json` | Which Play's sets and cards are in New Division |
| `tcg/formats.json` | English community formats and their ban lists |

**Shared by all the games**

| Address | What you get |
|---|---|
| `keywords.json` | What each keyword means, in English, with its Japanese name |
| `icons.json` | Civilization, mana, keyword, rarity and set symbols, with an address for each picture |
| `illustrators.json` | Every artist, under one name across the games |
| `families/bolshack-dragon.json` | One card and its versions in the other games |
| `bulk/cards.json.gz` | Every card in one download, about 24 MB |
| `manifest.json` | The data version, licence and a list of every file. It's large, so use it for syncing, not for looking things up |

## What a card looks like

A shortened record for `ocg:bolshack-dragon-duelist-charger`, a twinpact:

```jsonc
{
  "id": "ocg:bolshack-dragon-duelist-charger",
  "faces": [                          // one side, or two for a twinpact
    {
      "name": {
        "ja": { "value": "ボルシャック・ドラゴン", "status": "official" },
        "en": { "value": "Bolshack Dragon", "status": "community" }
      },
      "type": "Creature",
      "civilizations": ["Fire"],
      "cost": 6,
      "power": "6000+",               // text, because of values like "6000+"
      "races": ["Armored Dragon"],
      "keywords": ["Double Breaker"],
      "text": { "ja": { /* … */ }, "en": { /* … */ } }
    },
    { "name": { /* Duelist Charger */ }, "type": "Spell", "cost": 3 }
  ],
  "printings": [ /* every time it was printed */ ],
  "related": [ /* the same card in other games */ ],
  "rulings": [ /* official Q&A about it */ ],
  "face": { "en": { "url": "…" }, "ja": { "url": "…" } },  // the picture to show
  "source": { "url": "…", "licence": "CC-BY-SA" }          // where the text came from
}
```

**`status` tells you where the words came from:**

| Status | Meaning |
|---|---|
| `official` | Printed by the publisher |
| `community` | Translated by fans, mostly on the wikis |
| `duelsurfer` | Translated by Duel Surfer, where nobody else had |
| `machine` | A machine translation. Most English rulings are these, so check the Japanese when it matters |

A field that isn't known is `null` or left out. The full rules for every record are in [`schema/`](schema/).

## Card pictures

The quickest way is `card.face.en` for English and `card.face.ja` for Japanese. That's the best picture we have for the card in each language.

- `url` is the full size. When there's a `tile` or `thumb`, use it in lists: it's much smaller.
- `source` and `credit` say who made the picture. Please show them.
- Either language can be missing, so check before you use it.
- Every printing has its own `face`, for showing a particular version of a card.

English pictures are chosen in this order: the real English card when it matches, then cards made by Wolfvane, then Duel Surfer's translated faces, then Raz and Lazy. Where duelsurfer.com itself shows its own face instead, the record also has a `duelsurfer_face`; you can ignore it.

**Please be kind to the picture addresses.** Load pictures as people look at them and keep a copy in your app. Don't download the whole collection in one go: that slows it down for everyone. Pictures on the wikis also refuse requests with no `Referer` header, which browsers send for you.

## Recipes

Each of these is a file you can run. They need Node 18 or later, or Python 3, and nothing to install.

| File | What it does |
|---|---|
| [`examples/opening-hand.html`](examples/opening-hand.html) | A web page that shuffles a 40-card Heresy Bike deck and deals five cards. Open it in a browser |
| [`examples/find-a-card.mjs`](examples/find-a-card.mjs) | Finds cards by English name, Japanese name or nickname |
| [`examples/check-ban-list.mjs`](examples/check-ban-list.mjs) | Checks a deck against the current Hall of Fame list |
| [`examples/card.py`](examples/card.py) | Prints a card's text in Python |

Dealing a hand, in short:

```js
const deck = { 'redzone-roaring-heresy': 4, 'humpty-lupia': 4, 'caddy-beetle': 3 /* … */ };

const hand = Object.entries(deck)
  .flatMap(([name, copies]) => Array(copies).fill(name))
  .map((name) => [Math.random(), name])
  .sort((a, b) => a[0] - b[0])
  .slice(0, 5);

const cards = await Promise.all(hand.map(async ([, name]) =>
  (await fetch(`https://api.duelsurfer.com/v1/ocg/cards/${name}.json`)).json()));
```

## Good to know

- **How fresh is it?** New sets and corrections are published through the week, and this repository catches up once a day.
- **Keeping your own copy?** Compare `data_version` in `manifest.json`, or watch this repository, and download again when it changes.
- **Will it break my app?** Addresses under `/v1/` keep their shape. New fields can appear at any time, so ignore ones you don't know.
- **Keep the games apart.** `ocg:bolshack-dragon` and `tcg:bolshack-dragon` are different records.
- **Some ids contain Japanese characters.** Encode them when you build an address, with `encodeURIComponent` in JavaScript.
- **Found a mistake?** [Open an issue](../../issues) with the card's address and what's wrong. See [CONTRIBUTING.md](CONTRIBUTING.md).

## What's in this repository

The same records as the API, so you can browse them, search them and see what changed.

| Folder | What's in it |
|---|---|
| `data/<game>/cards/` | One file per card, with its printings inside |
| `data/<game>/sets/` | One file per set, listing its printings |
| `data/<game>/` | Formats and ban lists. `data/ocg/` also has the rulings |
| `data/keywords.json`, `data/icons.json` | Keywords and symbols |
| `icons/` | Symbols redrawn as SVG |
| `schema/` | JSON Schema for every kind of record |
| `examples/` | The recipes above |
| `scripts/refresh.mjs` | Copies the latest data from the API. It runs here once a day |

GitHub only lists the first 1,000 files in a folder. Press `t` on the repository page to find a card by name.

**What isn't here**

- **Card pictures.** Every record has their addresses instead.
- **Fonts.** Our English faces use Perceval, Armada and ITC Officina Sans, and the oldest styles use MPlantin and Goudy Medieval. They're commercial fonts, so we can only name them.

## Licence

- **Data:** [CC BY-SA 4.0](LICENSE-DATA). Use it for anything, including commercial work. Credit the source and share your changes to the data under the same licence.
- **Schemas and examples:** [MIT](LICENSE).
- **Not covered by either:** card art, card pictures, logos, official symbols, and the original Japanese card text and rulings. They belong to Takara Tomy, Wizards of the Coast, Shogakukan and the artists.

A credit line you can copy:

> Card data from DM API by Duel Surfer (api.duelsurfer.com), based on the Duel Masters, Kaijudo and Duel Masters Play's wikis, CC BY-SA 4.0.

DM API is a fan project. It isn't made, endorsed or approved by Takara Tomy or Wizards of the Coast. If you own something shown here and want it taken down, [open an issue](../../issues).

## Credits

DM API stands on years of work by the Duel Masters community: the wiki editors, and the fans who made English cards. They're named in [CREDITS.md](CREDITS.md).

Made by [Duel Surfer](https://duelsurfer.com), a home for Duel Masters results, decks and cards. DM API also powers its [DM Agent and the Wanshotto card scanner](https://duelsurfer.com/tools).
