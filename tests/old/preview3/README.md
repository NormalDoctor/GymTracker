# Gryf

A workout and nutrition tracker that works offline. Plain HTML, CSS and JavaScript modules, no build step to run it.

- `index.html` starts `js/app.js`, which picks the screen from `js/screens/`.
- `js/store.js` holds the data and saves it to the device through `js/db.js` (IndexedDB).
- `js/lib/train.js` has the training maths: previous values, records, suggestions, plates, weekly sets, programs.
- `js/lib/food.js` has the food maths: amounts, totals, targets, goals per nutrient, best sources, search.
- `js/share.js` packs workouts, programs, exercises, recipes and foods into a JSON file, and checks what comes in.
- `js/data/` has the ready-made exercises, workouts, programs, foods, recipes and the sample data.
- `sw.js` keeps the installable version working offline. The build step fills in its file list.

## Food values

`js/data/foods-data.js` is generated, so don't edit it by hand. Values are per 100 g or 100 ml. An empty value means
"not known", which the app shows as "at least" in totals and never counts as zero.

- Most foods come from the Ciqual 2025 table by Anses, France (Etalab open licence 2.0).
- Foods and vitamins missing there come from the food composition tables of the US Department of Agriculture.
- Polish staples such as twaróg, skyr, kefir, śmietana and kabanosy use typical label values for energy and macros, and
  the tables for vitamins and minerals.
- Fifteen products such as protein powders, bars and supplements use typical label values only.

Daily goals are the reference values of the European Food Safety Authority for adults. Resting energy needs use the
Mifflin-St Jeor formula. None of this is medical advice.

## Credits

Exercise drawings by Everkinetic (CC BY-SA 4.0, resized and recombined), body diagram from
react-native-body-highlighter by Hicham Elabbassi (MIT), icons by Lucide (ISC), typeface Archivo by
Omnibus-Type (OFL 1.1), Preact (MIT) and HTM (Apache 2.0).
