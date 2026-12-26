# GymTracker

A log for workouts, meals and body weight, made for the phone. It works without a connection, and everything you enter stays
on your phone. There is no account and no server.

GymTracker is in **beta**, and so is every version up to now (1.0, 1.1 and 1.2). It is tested and made for every day, but it is
still growing, so a screen can look different after an update. Your log always comes along.

## Two ways to get it

Both are the same app, made from the same files. A backup of one can be restored in the other.

| | Android app | Web version |
| --- | --- | --- |
| **Get it** | **[Download version 1.2 beta](https://github.com/NormalDoctor/gymtracker/raw/main/download/GymTracker-1.2-beta.apk)** | **[Open the web version](https://normaldoctor.github.io/gymtracker/)** |
| Runs on | Android 8 or newer | iPhone, Android, computer |
| Internet | Never. The app has no permission to use it, so Android blocks every connection | Once, to store the app on the device |
| When the rest is over | Rings even with the phone locked | Rings while the app is on the screen |
| Only here | Training without unlocking, automatic backup, reminders, home screen widget in five sizes, shortcuts | |
| New versions | Install the newer APK over the old one | Tap *Check for updates* in the settings |

Your log stays when you update, in both of them.

### Installing the Android app

The newest version is **1.2 beta**, from 26 December 2026. The app shows yours in its settings, under *The app*.

1. On your phone, download [GymTracker-1.2-beta.apk](https://github.com/NormalDoctor/gymtracker/raw/main/download/GymTracker-1.2-beta.apk) (6 MB).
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

Open <https://normaldoctor.github.io/gymtracker/> on your phone, then follow “Put GymTracker on your home screen” in the app. On an
iPhone, install it before you log anything: the app on the home screen keeps a log of its own.

## The files

| File | What it is |
| --- | --- |
| `index.html`, `app.js`, `app.css` | The app |
| `start.js` | A safety net, in case the app doesn't start |
| `pictures.bin`, `reader.wasm`, `archivo*.woff2` | The exercise drawings, the barcode reader and the typeface |
| `sw.js`, `version.json`, `manifest.webmanifest`, `icon*` | Only for the web version: they store and update it on the device, and give it its name and icon |
| `download/` | The finished Android app, signed |
| `android/` | What turns the same files into the Android app. `android/build.sh` builds it, with nothing but the Android SDK |
| `licenses.txt` | Whose work is inside, and under which licence |

The app's files are built from its source. Don't edit them by hand: the web version checks the fingerprint of every file and would
refuse the update.
