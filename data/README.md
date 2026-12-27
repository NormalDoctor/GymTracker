# Inputs of the data scripts

The scripts in `tools/` have fixed paths: what is in `source/` was under `/home/claude/` (`gryf`, `tools`, `research`, `old`, `later`), and the repository itself was at `/home/claude/gymtracker`.

## Not in here: too big, or not ours to publish

| What | From | Version and date | Goes to | Used by |
|---|---|---|---|---|
| `NUT_DATA.txt` (29.6 MB), USDA Standard Reference | https://github.com/syntagmatic/usda-sqlite, `data/` | commit `50f78af3d455901f8d4ab33f003cf6f515996968`, 2015-08-21 | `research/gh/sr/syntagmatic_usda-sqlite/data/` | `sr.py`, `foods.py` |
| `fooddata.csv` (66 MB), USDA FoodData Central | inside `food/pyf/pyfooda-0.6.0-py3-none-any.whl`, which is here: `python3 -m zipfile -e pyfooda-0.6.0-py3-none-any.whl .` | pyfooda 0.6.0 (PyPI), 2026-02-21 | `research/food/pyf/pyfooda/data/` | `usda.py`, `foods.py` |
| Everkinetic drawings (`src/`, 278 MB), CC BY-SA 4.0 | https://github.com/everkinetic/data | commit `446bb9a3d0c3beb6b84f7c9d77dfc8af707a2ab6`, 2022-02-20 | `research/gh/everkinetic/` | `drawings.py` |
| TryVit, a list of Polish products from Open Food Facts (`db/pipelines/`, 12 MB). Its author offers the curated data under CC BY-NC-SA 4.0 | https://github.com/ericsocrat/tryvit | commit `94d4457fe97170e2d417fb9193dcc93e4e895a14`, 2026-12-17 | `ericsocrat/tryvit/` | `tvn.py`, `pick.py` |

## In here

| What | From | Version and date |
|---|---|---|
| Ciqual 2025 (Anses), Etalab Open Licence 2.0 | https://github.com/openfoodfacts/openfoodfacts-server, `external-data/ciqual/ciqual/` | table of 2025-11-03, commit `ae942841f471cae6553d2980dbde0f38c6c7fe15`, 2026-12-25 |
| `FOOD_DES.txt`, `WEIGHT.txt`, USDA Standard Reference, public domain | https://github.com/syntagmatic/usda-sqlite, `data/` | commit `50f78af3d455901f8d4ab33f003cf6f515996968`, 2015-08-21 |
| react-native-body-highlighter, MIT | npm | 3.2.0 |
| Archivo (`@fontsource-variable/archivo`), OFL 1.1 | npm | 6.0.0 |
| `tools/node_modules`: preact, htm, zxing-wasm, and from lucide-static only the 115 icons the app uses | npm | 10.29.8, 3.1.1, 3.1.9, 1.96.0 |
