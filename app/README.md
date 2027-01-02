# The app

Plain HTML, CSS and JavaScript modules with Preact. No build step is needed to run it: `node tests/serve.mjs app 8123` from the main folder, then
open <http://127.0.0.1:8123/>.

- `index.html` starts `js/app.js`, which picks the screen from `js/screens/`. `start.js` runs before it and helps when the app
  doesn't start: back to the version before, or the log as a file.
- `js/store.js` holds the data in memory and saves it to the device through `js/db.js` (IndexedDB). Meals, workouts, water and
  weigh-ins are kept as one text per month or year, so ten years of use still load in a moment.
- `js/backup.js` makes and reads backups and keeps the safety copies. `js/share.js` is export and import.
- `sw.js` runs the installed app from the device. `js/update.js` stores the app and brings in new versions on request.
- `js/data/guide.js` is the guide in Settings. Every change to the app changes the guide too.
- `js/lib/train.js` has the training maths: previous values, records, suggestions, plates, weekly sets, programs.
- `js/lib/gyms.js` knows your gyms and which of them have the same machines. Machines, cables and the Smith machine count by place (a gym or a
  group), everything else counts everywhere: `placeOf` there, `itemsAt` and the parameter `at` in `js/lib/train.js`.
- `js/lib/machines.js` keeps the setup of an exercise for each gym, `js/lib/supps.js` the stack of supplements. `js/screens/balance.js` adds up the sets per
  muscle, for a plan and for what was done.
- `js/lib/food.js` has the food maths: amounts, totals, targets, goals per nutrient, best sources, search.
- A batch of a recipe with other amounts is `mix` in the entry of the log, `{ items: [[food, how much, unit]], serves }`. `dish`, `dishOf`, `changes` and
  `mixOf` in `js/lib/food.js` go by it, `js/screens/recipes.js` has the page to change it.
- `js/lib/stats.js` works out averages, patterns and what stands out over days, weeks and months. `js/lib/weight.js` has the
  body weight trend, weekly averages and medians, pace and goal. `js/charts.js` draws both.
- `js/lib/meals.js` knows how a day is split into meals, and which one is next.
- `js/calendar.js` is the calendar with a sliding window, `js/drag.js` moves food around in the plan.
- `js/scan.js` reads barcodes and QR codes on the device, with the camera or from a photo. `js/lib/codes.js` checks the numbers.
- `js/table.js` reads nutrition tables, with the camera or from a photo, and adds up several looks. `js/reader/` finds and reads the writing in a worker,
  `js/lib/label.js` understands it: rows, columns, and whether the energy fits the rest. `js/screens/table.js` has the page with the camera and what
  the forms do with the numbers.
- `js/code.js` turns something shared into a QR code and back. `js/lib/packed.js` is its small form, `js/lib/qr.js` draws the code.
- `js/data/` has the ready-made exercises, workouts, programs, foods, recipes and the sample data.
- `js/nav.js` knows where you are. `useDraft` (pages) and `useAsk` (dialogs) keep unfinished changes and ask before they are lost, `back` and
  `leave` go away.
- `js/phone.js` and `js/android.js` talk to the Android shell. `js/screens/android.js` has the pages only the Android app shows.
- `js/lib/plain.js` is the way in for data from other apps: the prompt for a chatbot, reading its answer, and what didn't fit.
- `js/lib/plates.js` is the one list of plate colours. The same colours are in `css/app.css` and in the widget; `tests/plates.mjs` compares them.
- `js/screens/setup.js` has `FEATURES`, the one list of optional features, for the setup and the settings.
- `js/version.js` has the version, its name and what is new.

How it is built and released: `CLAUDE.md` and `notes/releasing.md` in the main folder.

## Looks odd, is there for a reason

- **The database is called `gryf`**, after the first name of the app, because it holds people's logs. Caches, safety copies and files from before
  27 December 2026 have another name in front as well. The app finds them by how they begin and end (`js/update.js`, `js/backup.js`, `js/db.js`).
- **`js/scan.js` doesn't use `BarcodeDetector` in the Android app.** There it ends the whole app.
- **`rounded` in `js/screens/recap.js`** draws rounded corners itself, because Safari 15 has no `roundRect`.
- **Photos are stored as bytes**, because Safari can't always store blobs.
- **Files leave the app in two taps** (`HandOver` in `js/screens/data.js`): first they are made, then saved or shared. An iPhone gets the share sheet only.
- **`js/reader/` does its own arithmetic.** A library for it would be 12 MB or more. This is 30 KB, made from `data/reader/letters.c`.
- **Two readers see every number** in a nutrition table, a quick one and a careful one. Only what both read the same, or the column for a portion
  confirms, counts as certain. Everything else is marked for a look at the pack.
- **A tap on “Taken” stays in the shell** until the page is on the screen. Xiaomi freezes apps in the background, and what the page saved there was lost.
- **`VERSION` in `js/db.js` stays 1.** A higher number would lock out the version before, which `start.js` goes back to in an emergency.
- **Rows with `imp`** came in through a chatbot. A corrected file takes their place as long as they weren't changed since.

## Food values

`js/data/foods-data.js` is generated, so don't edit it by hand. How: `data/README.md` in the main folder. Values are per 100 g or 100 ml. An empty value means
"not known", which the app shows as "at least" in totals and never counts as zero.

- Most foods come from the Ciqual 2025 table by Anses, France (Etalab open licence 2.0).
- Foods and vitamins missing there come from the food composition tables of the US Department of Agriculture.
- Polish staples such as twaróg, skyr, kefir, śmietana and kabanosy use typical label values for energy and macros, and
  the tables for vitamins and minerals.
- Products and their barcodes (`js/data/brands-data.js`, and the shops and brands in `js/data/shops-data.js`, both generated) contain
  information from [Open Food Facts](https://openfoodfacts.org), made available under the Open Database License. They are offered
  under the same licence. Values a label doesn't list are estimated from the kind of food and shown with "about".
- What restaurants sell (also in `shops-data.js`) comes from their own nutrition tables. `ABOUT` in that file says where from, food by food.
- Fifteen products such as protein powders, bars and supplements use typical label values only.

Daily goals are the reference values of the European Food Safety Authority for adults. Resting energy needs use the
Mifflin-St Jeor formula. None of this is medical advice.

## Credits

Exercise drawings by Everkinetic (CC BY-SA 4.0, resized and recombined), body diagram from
react-native-body-highlighter by Hicham Elabbassi (MIT), icons by Lucide (ISC), typeface Archivo by
Omnibus-Type (OFL 1.1), Preact (MIT), HTM (Apache 2.0), zxing-wasm
by Ze-Zheng Wu (MIT), ZXing-C++ (Apache 2.0) and the text recognition of PaddleOCR (Apache 2.0).
