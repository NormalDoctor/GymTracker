# Foods, products, exercises, drawings

What the app brings along is made here. Every script writes straight into `app/`. Run on 27 December 2026, all of them gave exactly the files that
are in version 1.0.

The build stops if an id that was ever released is missing (`tools/released-ids.json`), because people's logs point to it.

## Adding things

**Foods** (849). Add a line to `lists/list1.txt` to `list3.txt`, then `python3 -I data/foods.py write`. The code at the start says where the values
come from: a number is Ciqual, `s…` the USDA Standard Reference, `F…` a dish of the USDA by its name, `L…` a typical label (the table `L` in
`foods.py`), `M…` a mix, `P…` a pure substance. A second code after `+` fills the gaps of the first. To find codes: `python3 -I data/sr.py "beef raw"`,
the same with `usda.py`; `ciqual.py` lists the groups of Ciqual and `cnames.py <group>` the foods in one.

**Products of brands in Polish shops** (558 with 632 barcodes). A line straight into `lists/brands.txt`, then `python3 -I data/brands.py write`. Or
from TryVit: a line in `lists/pick2.txt` (brand and name as TryVit writes them, then what the app shows), `python3 -I data/pick.py <list>`, and the
lines from `/tmp/picked.txt` go into `brands.txt`. A product's id is `b` plus the **first** barcode in its line, so new ones go to the end. What a
label doesn't say is estimated from the plain food named in the line.

**Shops and restaurants** (3,280 with 3,132 barcodes). A line in `lists/shops.txt` under the shop it belongs to, then `python3 -I data/shops.py write`.
The first lines of the list say what goes where. What a restaurant sells has no barcode, so its id is a name of its own, such as
`ff-kfc-pl-…`. A line `@12 …` is a sentence about where values come from, and `about=12` in a food points to it. A new shop also needs a line in
`SHOPS` in `app/js/data/brands.js`: its countries, its name, and whether it is a restaurant. `python3 -I data/shops.py odd` lists products whose
energy doesn't fit their other values.

When an update brings products that people may have added from a file before, their untouched copies are put together with the new ones by
themselves (`app/js/doubles.js`).

**Exercises** (251). A line in `app/js/data/exercises-upper.js`, `exercises-lower.js` or, for the 32 stretches, `exercises-stretches.js`. Workouts and
programs are in `workouts.js`, recipes in `recipes.js`. All texts there are written by hand.

**Drawings** (170). A line in `MAP` in `drawings.py`: our id, the name at Everkinetic, the order of the two pictures. Then `python3 -I data/drawings.py`
(about 4 minutes) and `node data/makeicons.mjs`, which also lists the drawings. 78 exercises have none, all stretches among them, and three
borrow one. Without a drawing the app shows the muscles.

**Icons.** Put the SVG from Lucide 1.96.0 into `sources/lucide`, or one of our own into `sources/own`, add it to the list in `makeicons.mjs` and run it.
The app icon: `rsvg-convert -w 192 -h 192 app/icons/icon.svg -o app/icons/icon-192.png`, the same with 180 and 512. `icon-maskable-512.png` is the
icon at about 82% of its size; its original is gone.

**Body diagram.** `node data/makebody.mjs`.

**Bundled code** in `app/js/vendor`. Bundle `vendor-entry.js` with `esbuild --bundle --format=esm --minify` next to preact 10.29.8 and htm 3.1.1, and
a file with the line `export { prepareZXingModule, readBarcodes } from 'zxing-wasm/reader';` next to zxing-wasm 3.1.9. The comment in the first line
is put in front by hand. The packages as they were used are in Git: `git show 4447ea0:source/tools/node_modules/…`.

**The reader for nutrition tables** in `app/js/reader`. `reader/build.sh <where to>` makes `letters.wasm` from `letters.c` with clang and wasm-ld 18.
`python3 reader/convert.py <folder> <letters.bin> find=PP-OCRv6_tiny_det_onnx read=PP-OCRv6_tiny_rec_onnx fine=PP-OCRv6_small_rec_onnx` makes
`letters.bin` from three official models of PaddleOCR, each folder with its `inference.onnx` and `inference.yml`. It needs numpy. Characters that
aren't on packs around here are left out, and every weight becomes one byte. `BITS=32` in front keeps the exact weights, to compare.

## Where the inputs come from

| What | From | Version | Where |
| --- | --- | --- | --- |
| Ciqual 2025 (Anses), Etalab Open Licence 2.0 | openfoodfacts/openfoodfacts-server, `external-data/ciqual/ciqual/` | table of 3 November 2025, commit `ae942841` | `sources/ciqual` |
| USDA Standard Reference, public domain | syntagmatic/usda-sqlite, `data/` | commit `50f78af3` | `sources/usda-sr`, the big table `NUT_DATA.txt` with `data/fetch.sh usda` |
| USDA FoodData Central, public domain | the Python package pyfooda | 0.6.0 | `sources/usda-fdc`, read from inside the package |
| Polish products from Open Food Facts | ericsocrat/tryvit, `db/pipelines/` | commit `94d4457f` | `data/fetch.sh tryvit`. Its author offers it under CC BY-NC-SA 4.0, so it stays out of this repository |
| Products of Albert Heijn, Jumbo, Lidl and Dutch brands from Open Food Facts, ODbL | openfoodfacts/product-database on Hugging Face | as of December 2026 | picked and checked by hand, the result is `lists/shops.txt` |
| Text recognition PP-OCRv6 by PaddlePaddle, Apache 2.0 | `PP-OCRv6_tiny_det_onnx`, `PP-OCRv6_tiny_rec_onnx` and `PP-OCRv6_small_rec_onnx` of PaddlePaddle on Hugging Face | revisions `2ba1506c`, `2612ab37`, `b8f84f0b`; `inference.onnx` has the SHA-256 `193bab7a…`, `9ef676d6…`, `5435fd74…` | 27 MB, not in this repository |
| Exercise drawings by Everkinetic, CC BY-SA 4.0 | everkinetic/data | commit `446bb9a3` | `data/fetch.sh everkinetic`, about 280 MB |
| Body diagram, MIT | react-native-body-highlighter | 3.2.0 | `sources/body-highlighter` |
| Icons, ISC | lucide-static, only those the app uses | 1.96.0 | `sources/lucide` |
| Typeface Archivo, OFL 1.1 | @fontsource-variable/archivo | 6.0.0 | `sources/archivo` |

## Values to be careful with

- 36 foods with the source `l` have typical label values and no vitamins, 48 with `m` are put together from several sources.
- `brands.py` prints nine products whose energy doesn't fit their other values. For the beers the alcohol is missing in the source.
- Two ciders have no confirmed barcode. They have a name in that place, and it is part of their id.
- For products the salt is left out where the source gives a missing or unbelievable value.
- The muscle groups and texts of the exercises come without a source.
- Burger King in the Netherlands and FEBO don't publish weights. Theirs are estimated, and the page of each food says so.
- The API of Open Food Facts doesn't allow robots. Read single pages instead.
