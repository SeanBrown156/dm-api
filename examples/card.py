"""Print a card's English text.

    python3 examples/card.py aqua-surfer
    python3 examples/card.py bolshack-dragon tcg
"""
import json
import sys
import urllib.parse
import urllib.request

slug = sys.argv[1] if len(sys.argv) > 1 else "aqua-surfer"
game = sys.argv[2] if len(sys.argv) > 2 else "ocg"
url = f"https://api.duelsurfer.com/v1/{game}/cards/{urllib.parse.quote(slug)}.json"
request = urllib.request.Request(url, headers={"User-Agent": "dm-api-example"})

with urllib.request.urlopen(request) as answer:
    card = json.load(answer)

for side in card["faces"]:
    name = side["name"].get("en") or side["name"]["ja"]
    text = side.get("text", {}).get("en") or side.get("text", {}).get("ja") or {}
    print(f"{name['value']}  ({', '.join(side['civilizations'])}, cost {side['cost']})")
    if side.get("power"):
        print(f"Power {side['power']}")
    print(text.get("value", ""), end="\n\n")

picture = (card.get("face") or {}).get("en")
if picture:
    print(f"Picture: {picture['url']}\nCredit: {picture['credit']}")
