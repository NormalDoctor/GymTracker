# GymTracker

A log for workouts, meals and body weight, made for the phone. It works without a connection, and everything you enter stays
on your phone. There is no account and no server.

This is a **pre-release of version 1.0**: complete and made for every day, before the last polish.
Your log comes along with every update.

## Two ways to get it

Both are the same app, made from the same files. A backup of one can be restored in the other.

| | Android app | Web version |
| --- | --- | --- |
| **Get it** | **[Download version 1.0 (pre-release)](https://github.com/NormalDoctor/GymTracker/raw/main/download/GymTracker-1.0.apk)** | **[Open the web version](https://normaldoctor.github.io/GymTracker/)** |
| Runs on | Android 8 or newer | iPhone, Android, computer |
| Internet | Never. The app has no permission to use it, so Android blocks every connection | Once, to store the app on the device |
| When the rest is over | Rings even with the phone locked | Rings while the app is on the screen |
| Only here | Training without unlocking, automatic backup, reminders, home screen widget in five sizes, shortcuts | |
| New versions | Install the newer APK over the old one | Tap *Check for updates* in the settings |

Your log stays when you update, in both of them.

## What it does

- **Training**: workouts, a weekly plan or programs with an end, last time's values next to every set, suggestions for the next
  weight, a rest timer, records, a muscle map, similar exercises for when a machine is taken, and several gyms.
- **Food**: 1,400 foods and brand products, a barcode scanner that works offline, recipes, a meal plan, a shopping list, about 40
  nutrients, food prices and supplements to tick off.
- **Body weight**: the trend, weekly averages, pace and goal.
- **Statistics** by day, week and month, and a monthly recap as a picture.
- **Your data**: backups, export and import, spreadsheets, and a prompt for a chatbot that turns data from other apps, tables or notes
  into a file you can import.

Most of it can be switched off. A guide to all of it is in the app, in the settings.

### Installing the Android app

The newest version is **1.0**, a pre-release from 26 December 2026. The app shows yours in its settings, under *The app*.

1. On your phone, download [GymTracker-1.0.apk](https://github.com/NormalDoctor/GymTracker/raw/main/download/GymTracker-1.0.apk) (6 MB).
2. Open the file. Android asks once whether your browser may install apps. Allow it. If Google Play Protect wants to scan the
   app first, let it. On newer Samsung phones, Auto Blocker stops apps that don't come from a store. Switch it off in the
   phone's settings under *Security and privacy*, install GymTracker, and switch it on again.
3. Used the web version before? Save a backup there and restore it in the app: *Settings*, *Your data*.
4. On a phone by Xiaomi, Redmi or POCO, open *Switches on Xiaomi phones* in the app's settings. These phones hold new apps back
   until you allow it, and would silence the rest alarm and the reminders.

Don't uninstall an older version first, because that deletes your log. Just install the new one over it.

Every version is signed with the same key, so Android only accepts updates that come from here. The fingerprint (SHA-256) of its
certificate is `82:88:94:59:CC:86:80:4A:D4:3B:CB:D6:A8:5A:E0:62:FE:65:BA:2B:A5:5F:A6:4D:89:A9:23:FE:8C:BF:49:E3`.

### Installing the web version

Open <https://normaldoctor.github.io/GymTracker/> on your phone, then follow “Put GymTracker on your home screen” in the app. On an
iPhone, install it before you log anything: the app on the home screen keeps a log of its own.

**Installed it before 27 December 2026?** The address has changed. The app on your home screen keeps working and keeps your log, but it
doesn't find updates any more. Open the new address, install it there, and remove the old icon:

- On Android and on a computer your log is there already, as long as you use the same browser.
- On an iPhone, save a backup in the old app first (*Settings*, *Your data*) and restore it in the new one.

## What is in this repository

| Folder | What it is |
| --- | --- |
| `app/` | The source of the app |
| `android/` | What turns it into the Android app, and its tests on simulated phones |
| `docs/` | The finished web version, built from `app/`. This is what the address above shows. Don't edit it by hand: the app checks the fingerprint of every file and would refuse the update |
| `download/` | The finished Android app, signed |
| `data/` | What the foods, products, exercises and drawings are made from |
| `tests/`, `tools/` | The browser tests, and the tools to build and release |
| `later/` | Finished, but kept for later: plates that move |
| `notes/` | What was decided, what is open, how a release is made |

`node tools/build.mjs` builds the web version and `android/build.sh` the Android app. `CLAUDE.md` explains how to work on it.

The licences of everything that isn't ours are in `docs/licenses.txt`. The list of products in `app/js/data/brands-data.js` contains information from
[Open Food Facts](https://openfoodfacts.org) and is offered under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/).
