# GymTracker: how to work on it

An offline log for workouts, food and body weight. One app in two forms: a web version (GitHub Pages) and an Android app that packs the same
files. Plain HTML, CSS and JavaScript modules with Preact, no framework around it. The Android part is a thin Java shell without Gradle.

People's logs are only on their devices. **Nothing you change may lose them or cut them off from updates.** Read "What must never change" first.

## Where things are

| Folder | What is in it |
| --- | --- |
| `app/` | The source of the app. `app/README.md` says what each part does |
| `android/` | The shell around it, and the tests on simulated phones. `android/README.md` |
| `data/` | What foods, products, exercises, drawings and icons are made from. `data/README.md` |
| `tests/` | The browser tests. `tests/README.md` |
| `tools/` | Build, checks, the way to GitHub's simulated phones |
| `docs/` | The finished web version. **Built, never edit it.** GitHub Pages only serves a folder with this name |
| `download/` | The finished, signed Android app of the current release |
| `later/` | Finished but parked: plates that move |
| `notes/` | Decisions, open points, how a release is made |

## Commands

They work from any clone, in any folder.

| | |
| --- | --- |
| `node tools/build.mjs` | Builds into `dist/` (not in Git): `dist/app` is the web version, `dist/preview` a preview for a Claude artifact |
| `tools/site.sh` | Builds and replaces `docs/`. `tools/site.sh check` only compares |
| `tools/check.sh` | Reads every script as a module. `node --check` alone overlooks mistakes |
| `tests/all.sh` | Builds and runs the usual tests, about 21 minutes. With names only those: `tests/all.sh food food2` |
| `tools/phones.sh` | GitHub builds and signs the Android app of this branch and puts it into `out/phones/`. With `all` or a list it also runs the tests on simulated phones |

They need Node 22, esbuild 0.28.2, Playwright 1.63.0 and Chrome. In Claude's workspace all of that is there; elsewhere run `npm ci` in `tools/`.
There is no Android SDK in Claude's workspace, and no Safari engine. GitHub does both.

## Branches

- `main` is what people have. Everything on it belongs together: `app/`, `docs/` and `download/` come from the same build.
- `next` is for work. A push there runs all browser tests on GitHub in about 6 minutes, Safari's engine included.
- `test-results` holds what came out of the last run on simulated phones. It is overwritten every time.

## Rules

- **Only push to `main` after the owner's yes.** `next` is free.
- The guide in the app (`app/js/data/guide.js`) changes together with the app. `guide.mjs` fails when a setting isn't mentioned or a button in the text doesn't exist.
- Strictly offline. No request to any server, no lookup of barcodes, no internet permission on Android.
- Editing saves only with Done or Save. Leaving in any other way asks whether to discard the changes: `nav.useDraft` for pages, `nav.useAsk` for dialogs. What is logged is saved at once.
- Look and wording: `notes/decisions.md`. The colours are settled.
- Class names share one style sheet. Search `app/css/app.css` before you use a new one.
- This repository is public. No signing key, no passwords, no personal data, not in tests either.
- The app is GymTracker everywhere. If you come across the name it had before, in an old backup for example, don't write it into anything here: not into code, tests, notes or commit messages.

## What must never change

- **The signing key and its certificate.** Android refuses an update signed with another one. The key is in the secrets of this repository, the certificate is `android/certificate.pem`. See `notes/releasing.md`.
- **Android's version code only goes up.** It is 20000 + the version: 1.0 is 30000, 1.0.1 is 30001, 1.1 is 30100. The betas and
  pre-releases before 1.0 went up to 20200.
- **Names that hold data:** the database `gryf` (stores and `VERSION = 1` in `app/js/db.js`), named after the first name of the app; the mark `io.github.normaldoctor.gymtracker` in `app`, and `kind`, `format`, `schema` in files; the package `io.github.normaldoctor.gymtracker`.
- **What was stored or exported before 27 December 2026** has another name in front. The app goes by how names begin and end (`gym…-now`, `gym…-app-<build>`, `gym…-copies`, `gym…-log`, and files marked `gym…` or `gryf`), in `app/sw.js`, `app/start.js`, `app/js/update.js`, `app/js/backup.js` and `app/js/db.js`. Leave that as it is.
- **Ids** of foods, products, exercises, workouts, programs, recipes and plates. Logs point to them. The build stops if one is missing (`tools/released-ids.json`). A product's id is `b` plus the first barcode in its line, so new barcodes go to the end.
- **The first gym in the list** (`gyms` in the store `kv`). Workouts that don't say where they were belong to it, so nothing ever goes in front of it,
  and a gym with workouts is only marked as `gone`.
- **The two addresses.** `normaldoctor.github.io` for the web version: with another domain, logs stay behind, and with another path, installed apps stop finding updates. `https://appassets.androidplatform.net/` inside the Android app.
- **What a QR code says**, because people keep pictures of them: the address, `#1`, and the order of the fields in `app/js/lib/packed.js`. New fields
  only go to the end of a list. Something entirely different would start with `#2`.
- **`docs/` stays flat**, and `version.json` keeps its form: installed apps read `build`, `files`, `name` and `news`. `sw.js` stays as it is, to the byte.
- **In the shell:** the class names of the widget, the notification channels, `log.db`, the settings file `app`, `io.github.normaldoctor.gymtracker.files`.
- **Never make a new repository under an earlier name of this one.** Links in versions from before 27 December 2026 go there, and GitHub forwards them only as long as that name is free.

If stored data needs a new form: raise `SCHEMA` and add a step to `STEPS` in `app/js/store.js`. New things have gone into the store `kv` so far.

## How the owner likes to work

Short messages, read on a phone. Work in steps, with something to look at after each one. Ask before big extra features. Files with personal
data go into the chat, never on GitHub.

Progress goes on a page, not into the chat: a private Claude artifact called "GymTracker work status" that says what is being done, what was just
done, what comes next and what waits for the owner. Bring it up to date after every step. Write in the chat only when there is something to try or
to decide.
