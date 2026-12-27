# GymTracker

A log for workouts, meals and body weight that works offline. Plain HTML, CSS and JavaScript modules, no build step to run it.

- `index.html` starts `js/app.js`, which picks the screen from `js/screens/`. `start.js` runs before it and helps when the app
  doesn't start: back to the version before, or the log as a file.
- `js/store.js` holds the data in memory and saves it to the device through `js/db.js` (IndexedDB). Meals, workouts, water and
  weigh-ins are kept as one text per month or year, so ten years of use still load in a moment.
- `js/backup.js` makes and reads backups and keeps the safety copies. `js/share.js` is export and import.
- `sw.js` runs the installed app from the device. `js/update.js` stores the app and brings in new versions on request.
- `js/data/guide.js` is the guide in Settings. Every change to the app changes the guide too.
- `js/lib/train.js` has the training maths: previous values, records, suggestions, plates, weekly sets, programs.
- `js/lib/food.js` has the food maths: amounts, totals, targets, goals per nutrient, best sources, search.
- `js/lib/stats.js` works out averages, patterns and what stands out over days, weeks and months. `js/lib/weight.js` has the
  body weight trend, weekly averages and medians, pace and goal. `js/charts.js` draws both.
- `js/lib/meals.js` knows how a day is split into meals, and which one is next.
- `js/calendar.js` is the calendar with a sliding window, `js/drag.js` moves food around in the plan.
- `js/scan.js` reads barcodes on the device, with the camera or from a photo. `js/lib/codes.js` checks the numbers.
- `js/data/` has the ready-made exercises, workouts, programs, foods, recipes and the sample data.

## Building and releasing

`node build.mjs` in the tools folder packs everything into 18 files for a web address (`dist/app`) and a preview for Claude
(`dist/preview`). For a release: raise `VERSION` and `DATE` in `js/version.js`, add a line to `NEWS`, update the guide, run the
tests, build, and upload all files.

Rules that keep people's logs safe:

- The database keeps its name `gryf`, the app's first name.
- Ids of ready-made exercises, workouts, programs, foods and recipes never change or disappear. The build checks this.
- When something has to be stored differently, `SCHEMA` in `js/store.js` goes up by one and `STEPS` gets a function for it.
- `sw.js` stays as it is whenever possible.

## Food values

`js/data/foods-data.js` is generated, so don't edit it by hand. Values are per 100 g or 100 ml. An empty value means
"not known", which the app shows as "at least" in totals and never counts as zero.

- Most foods come from the Ciqual 2025 table by Anses, France (Etalab open licence 2.0).
- Foods and vitamins missing there come from the food composition tables of the US Department of Agriculture.
- Polish staples such as twaróg, skyr, kefir, śmietana and kabanosy use typical label values for energy and macros, and
  the tables for vitamins and minerals.
- Brand products and their barcodes (`js/data/brands-data.js`, also generated) contain information from
  [Open Food Facts](https://openfoodfacts.org), made available under the Open Database License. The file is offered under
  the same licence. Values a label doesn't list are estimated from the kind of food and shown with "about".
- Fifteen products such as protein powders, bars and supplements use typical label values only.

Daily goals are the reference values of the European Food Safety Authority for adults. Resting energy needs use the
Mifflin-St Jeor formula. None of this is medical advice.

## Credits

Exercise drawings by Everkinetic (CC BY-SA 4.0, resized and recombined), body diagram from
react-native-body-highlighter by Hicham Elabbassi (MIT), icons by Lucide (ISC), typeface Archivo by
Omnibus-Type (OFL 1.1), Preact (MIT), HTM (Apache 2.0), zxing-wasm
by Ze-Zheng Wu (MIT) and ZXing-C++ (Apache 2.0).
