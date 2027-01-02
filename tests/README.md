# The browser tests

They drive the app in Chrome the way a person would, on a phone-sized screen. `tests/all.sh` runs the usual ones, `tests/all.sh release` all that
have to pass before a release, `tests/all.sh food week` only those. On GitHub they run by themselves for every push to `next`.

`node tests/week.mjs` runs one directly. Most of them expect a training day: put `NOW=2026-12-25T18:00:00` in front, as `all.sh` does.
Pictures land in `out/shots/`.

| Sets | What they look at |
| --- | --- |
| `flows` `t8` `t9` | Exercises, workouts, logging, one-rep max, sharing |
| `suggest` `week` `active` | Suggested weights, weekly plan, active workouts |
| `gyms` `groups` | The first gym, the question where you train, records by gym, similar exercises. Gyms with the same machines, and gyms in backups and files |
| `sets` `reach` `machine` | Sets per muscle for a plan, a record before the set, the setup of an exercise |
| `qr` | The QR code in all sizes, what goes in and comes out, a photo, a played-back camera, and the address in a browser |
| `food` `food2` `meals` `plan` `shop` `prices` `supps` | Everything around food |
| `brand` `batch` | The brand of a new food, and a recipe with other amounts |
| `label` `table` | Understanding nutrition tables without a picture (made up ones from `tablekit.mjs`, and packs that gave trouble), then the whole scanner with packs drawn in the test |
| `shops` | The products of shops and restaurants, their switches, files with foods as a whole, and copies from before an update |
| `protein` | How much of the calories is protein, sorting by it, amounts by protein or calories, swapping a food |
| `targets` | Daily targets: calories and macros, only protein, or none, and what past days keep |
| `search` `stretch` | Typing mistakes and what comes first, stretches |
| `codes` | The barcode scanner, with pictures and a played-back camera from `files/scan` (made by `codes_img.py`) |
| `stats` `weight` `recap` | Statistics, weight tracker and monthly recap, against numbers worked out by hand |
| `data` `xchg` `share` `chat` | Backups, safety copies, export and import, data from a chatbot |
| `upgrade` `update` `offline` `real` | Old versions from `old/`, updates, no connection, and the step from one release to the next |
| `edit` | Every editor: only Done and Save keep something |
| `setup` `guide` `plates` | The first start, the guide, the plate colours in the app, the styles and the widget |
| `android` | What only the Android app has, with a pretend phone (`fakephone.mjs`) |
| `idle` | Does the app rest when nobody touches it? |
| `widths` `fwidths` `swidths` `awidths` `nwidths` `setupwidths` | Nothing cut off, nothing too small, on narrow and wide screens |
| `wk10` `wk11` `wk` | The same app in Safari’s engine, also a QR code opened by the camera of an iPhone. They need WebKitWebDriver and only run on GitHub |
| `ten…` `perf…` `fperf` `speed` | Not tests but measurements: ten years of use, on a machine slowed down to a phone |

`real.mjs` goes from one released version to another and then into the (pretend) Android app. Before a release: `node tests/real.mjs`.

New tests start from `kit.mjs`. `lib.mjs` opens the app from its source, `lib2.mjs` the built one behind a server that can be switched off.
