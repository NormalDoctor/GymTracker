# Making a release

Work on the branch `next`. `main` is what people get.

1. In `app/js/version.js` raise `VERSION`, `NAME` and `DATE`, and put what is new on top of `NEWS`. Bring the guide up to date.
2. `tools/site.sh`, which builds and puts the web version into `docs/`. Commit and push `next`. The workflow **Tests** has to be green.
3. `tools/phones.sh all`. It lets GitHub build and sign the Android app, try it on simulated phones, and install it over the version people have now. Everything in `out/phones/summary.txt` has to be ok. Look through the pictures in `out/phones/*/shots/`.
4. Put `out/phones/apk/GymTracker.apk` into `download/` as `GymTracker-<version>.apk`, in place of the old one. In `README.md` change the version, the date and the links.
5. **Ask the owner.** After their yes, bring everything to `main` as one commit and push it.
6. The workflow **Tests** checks on `main` that source, web version and Android app belong together and that the signature is right. Then look at the live page: version, build, does it start. Download the app once and compare its SHA-256.

A commit that changes nothing in `app/` doesn't need any of this, only a green **Tests**.

## The signing key

Android installs an update only if it is signed with the same key and certificate as the version on the phone. There is one of each for good. The
certificate is public: `android/certificate.pem`. Its fingerprint is in `README.md` and in `android/sign.sh`, which refuses any other key. It was
made on 27 December 2026 with the key that was already there, when the app got its new full name. The file with the key holds an older certificate,
which isn't used.

GitHub holds the key as two secrets of this repository. Nobody can read them there, not even the owner, so **the owner keeps the original
safe**. They are set on GitHub under *Settings*, *Secrets and variables*, *Actions*, *New repository secret*:

| Name | What goes in |
| --- | --- |
| `SIGNING_KEY` | The whole text of the file with the key in base64 |
| `SIGNING_PASSWORD` | The password of the key |

To try them: `tools/phones.sh`, or on GitHub under *Actions*, *Android*, *Run workflow*. The key never goes into a chat, a branch or a file here.

## Version numbers

`VERSION` in `app/js/version.js` is the number, `NAME` is what people see. They only differ for something like "1.1 beta". Android's own version code
is 20000 + the number: 1.0 is 30000, 1.0.1 is 30001, 1.1 is 30100. It may only go up. The web version goes by the build number, a fingerprint of all
files.

A test app for the owner needs a code between the last release and the next one, so that the release installs over it: "1.1 test" had the number
1.0.90, which is 30090. Such a name ends with "test". The number becomes the real one before the release.

The numbers people see have started again twice. The betas went from 1.0 to 1.2.1 (codes 10000 to 10201), the pre-releases from 1.0 to 1.2 (20000 to
20200; 1.2 was only tried by the owner and never released). 1.0 without anything behind it is the first full version.

## The website

GitHub Pages serves the folder `docs/` on `main` (*Settings*, *Pages*, branch `main`, folder `/docs`). It takes about a minute after a push. Never
rename the repository again: the address of the web version would change, and installed apps would stop finding updates.
