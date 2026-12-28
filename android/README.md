# The Android app

A thin shell in Java, with no third-party code and no Gradle. A WebView shows the files of `docs/`, which are packed into the APK, under the
address `https://appassets.androidplatform.net/`. Android 8 or newer (API 26), made for API 36, WebView 100 or newer. It has no permission to
use the internet.

- `build.sh` builds it with nothing but the Android SDK and Java. The version comes from `docs/version.json`.
- `sign.sh` signs it with the key from GitHub's secrets and the certificate in `certificate.pem`. See `notes/releasing.md`.
- `res/` comes from `tools/androidres.py` for the most part: icons, bars, widget layouts, metal plates. `res/raw/rest.ogg` is the sound of the rest alarm. How it was made isn't known any more.
- `test/` has the tests for simulated phones. `all.txt` is the full list: test, Android API level, kind of system image.

## The parts

The page calls the shell as `GymTrackerPhone.name(…)`, and the shell answers through `GYMTRACKER.on(name, data)` (`app/js/phone.js`). What the app hands
to the phone is worked out in `app/js/android.js`.

| Class | What it does |
| --- | --- |
| `Main` | The one window: page, back key, camera, full screen |
| `Bridge` | What the page may ask for |
| `Files` | Answers every request of the page from inside the APK. Whatever isn't in there doesn't exist |
| `Mirror` | The second copy of the log (`log.db`), because Android may clear the storage of a page |
| `Rest` | The rest between sets: countdown, alarm, buttons |
| `Notes` | The three kinds of notifications |
| `Reminders` | Weigh-in, training, food, supplements. A reminder can have a button. A tap on it is kept until the page asks for it (`ticked`). Android before 12 holds back the second of two alarms, so when each one is due is written down (`next …`) until it is here |
| `Widget` | Five sizes. The page writes down the numbers |
| `Folder` | The automatic backup, into a folder you pick |
| `Inbox`, `Outbox`, `Outside`, `Chosen` | Files and taps from outside, files on their way out |
| `Maker` | Phones by Xiaomi, Redmi and POCO hold new apps back. This leads to their switches |
| `Kept` | The few things the shell has to know while the app is closed |

## Learned the hard way

- **Leave `BarcodeDetector` alone.** It belongs to Google Play services and ends the whole app. The app's own reader does the work (`app/js/scan.js`).
- **Chosen files are copied first.** The first time Android opens its photo list, the page can't read the picture.
- **The channel of the countdown is "important" without a sound.** With less, the lock screen leaves the countdown out.
- **`canBack` in `Main` counts the history itself.** WebView skips screens that got into it without a tap, which happens when the app opens again in the middle of a workout.
- **The shell asks for the camera before the page does.** Older phones keep the page waiting for ever.
- **Before Android 12 an app gets one alarm in five seconds, and one in nine minutes while the phone sleeps.** The next one is held back that long. So setting alarms again must not drop one that is due but not here yet (`Reminders.schedule`).
- **The app leaves itself out of its own "Send" list.**
- **The widget lays out every size on its own.** Home screens have four or five columns, so two of them are 130 to 180 dp wide.

## Simulated phones

`tools/phones.sh all`, or a list such as `tools/phones.sh "rest 36 default, update 34 default"`. The pictures and logs land in `out/phones/`.

- `default` images settle quickly, `google_apis` ones are slow. API 37 is written `37.0`.
- The images up to Android 12 have a WebView that is too old for the app. There only `native` and `late` run, which call the shell by hand. `native` isn't meant for Android 13 and newer, because nobody answers the question about notifications.
- `final` and `update` try the signed app, so they need the signing key. `update` installs it over the version in `download/` on `main`.
- `update` compares pictures of the page, because Android can't read the screen while the clock of a workout runs.
- An APK is never built twice to the same byte: a time inside changes. Compare the files in it.
