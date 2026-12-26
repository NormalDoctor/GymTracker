# GymTracker

A log for workouts, meals and body weight, made for the phone. It works without a connection, and everything you enter stays
on your phone. There is no account and no server.

**Open the app: <https://normaldoctor.github.io/gymtracker/>**

Open that address on your phone, then follow “Put GymTracker on your home screen” in the app. On an iPhone, install it before you
log anything: the app on the home screen keeps a log of its own.

## A new version

Upload the new files over the old ones, all of them at once. Then tap *Check for updates* in the app's settings. The app checks
every file before it uses a new version. Your log is not touched.

## The files

| File | What it is |
| --- | --- |
| `index.html`, `app.js`, `app.css` | The app |
| `start.js` | A safety net, in case the app doesn't start |
| `sw.js` | Runs the app from the phone, without a connection |
| `version.json` | The version, what is new, and a fingerprint of every file |
| `manifest.webmanifest`, `icon*` | Name and icon for the home screen |
| `pictures.bin` | The exercise drawings |
| `reader.wasm` | The barcode reader |
| `archivo*.woff2` | The typeface |
| `licenses.txt` | Whose work is inside, and under which licence |

These files are built from the source. Don't edit them by hand: the app would refuse the update, because the fingerprints no
longer match.
