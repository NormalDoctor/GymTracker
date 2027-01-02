# GymTracker

A log for workouts, meals and body weight, made for the phone. It works without a connection, and everything you enter stays
on your phone. There is no account and no server.

## Two ways to get it

Both are the same app, made from the same files. A backup of one can be restored in the other.

| | Android app | Web version |
| --- | --- | --- |
| **Get it** | **[Download version 1.1](https://github.com/NormalDoctor/GymTracker/raw/main/download/GymTracker-1.1.apk)** | **[Open the web version](https://normaldoctor.github.io/GymTracker/)** |
| Runs on | Android 8 or newer | iPhone, Android, computer |
| Internet | Never. The app has no permission to use it, so Android blocks every connection | Once, to store the app on the device |
| When the rest is over | Rings even with the phone locked | Rings while the app is on the screen |
| Only here | Training without unlocking, automatic backup, reminders, home screen widget in five sizes, shortcuts | |
| New versions | Install the newer APK over the old one | Tap *Check for updates* in the settings |

Your log stays when you update, in both of them.

## What it does

- **Training**: workouts, a weekly plan or programs with an end, last time's values next to every set, suggestions for the next
  weight, a rest timer, records and what it takes to set one, sets per muscle for the week you plan, similar exercises for when a
  machine is taken, how you set up each exercise ("Seat 4, wide grip"), and more than one gym, each with its own setups and its own
  records on machines. Branches of one chain can share them. 250 exercises, 32 stretches among them.
- **Food**: 4,700 foods and products, among them what Albert Heijn, Jumbo, Lidl and five chains of restaurants sell, a barcode scanner
  and a scanner for the nutrition table on a pack that both work offline, recipes, batches of them with other amounts, a meal plan, a
  shopping list, about 40 nutrients, daily targets for calories and macros or only for protein, how much of the calories is protein,
  similar foods to swap, food prices, and your supplements as a daily checklist.
- **Body weight**: the trend, weekly averages, pace and goal.
- **Statistics** by day, week and month, and a monthly recap as a picture.
- **Your data**: backups, export and import, sharing by QR code from phone to phone, spreadsheets, and a prompt for a chatbot that
  turns data from other apps, tables or notes into a file you can import.

Most of it can be switched off. A guide to all of it is in the app, in the settings.

### Installing the Android app

The newest version is **1.1** from 2 January 2027. The app shows yours in its settings, under *The app*. If it says “pre-release” or “beta”
there, this one is newer, whatever the number.

1. On your phone, download [GymTracker-1.1.apk](https://github.com/NormalDoctor/GymTracker/raw/main/download/GymTracker-1.1.apk) (10 MB).
2. Open the file. Android asks once whether your browser may install apps. Allow it. If Google Play Protect wants to scan the
   app first, let it. On newer Samsung phones, Auto Blocker stops apps that don't come from a store. Switch it off in the
   phone's settings under *Security and privacy*, install GymTracker, and switch it on again.
3. Used the web version before? Save a backup there and restore it in the app: *Settings*, *Your data*.
4. On a phone by Xiaomi, Redmi or POCO, open *Switches on Xiaomi phones* in the app's settings. These phones hold new apps back
   until you allow it, and would silence the rest alarm and the reminders.

Don't uninstall an older version first, because that deletes your log. Just install the new one over it.

**Installed the Android app before 27 December 2026?** Your phone sees this one as a new app, so your log doesn't come along by
itself, just this once:

1. Install the new app as above, and keep the old one for now.
2. In the old app open *Settings*, tap *Save a backup*, then *Send it*, and choose *GymTracker* in the list of apps. The new
   app opens and shows what is in the backup. Tap *Restore it*.
3. Look around in the new app. When everything is there, uninstall the old one.
4. The widget, the folder for automatic backups, the ringtone and the permission for notifications belong to each app, so set them
   again.

Every version is signed with the same key, so Android only accepts updates that come from here. The fingerprint (SHA-256) of its
certificate is `EB:CF:2E:58:81:4C:90:B5:67:E3:0D:D0:08:7A:AA:DD:83:30:96:22:1B:14:0E:A8:D4:F2:AA:01:C0:A7:BA:26`.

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

The licences of everything that isn't ours are in `docs/licenses.txt`. The lists of products in `app/js/data/brands-data.js` and, for shops and
brands, in `app/js/data/shops-data.js` contain information from [Open Food Facts](https://openfoodfacts.org) and are offered under the
[Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). The names of shops, brands and restaurants belong to their owners.
GymTracker isn't connected with any of them.
