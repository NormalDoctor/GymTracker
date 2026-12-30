# Open points

**Before the final version.** 1.1 is out as a pre-release since 28 December 2026. What the last polish is, hasn't been agreed yet. The final version needs a new number, such as 1.1.1 or 1.2, so that Android can tell the two apart.

**With the next version.** The guide in the app still calls it "a pre-release of version 1.0" (`app/js/data/guide.js`, the first article). Leave the number out there.

**With the next version, too.** Adding a file with many foods is slow: after each food the page of the import works out again what is new (`X.summary` and `X.news` in
`app/js/screens/share.js`), so the time grows with the square of their number. On a computer 141 foods take 6 seconds and 338 take 28, on a slow phone about four times as
long. Working it out once before adding is enough. Files made for the import hold about 150 foods at most until then.

**Not tried on a real device yet**

- Android app: the rest alarm through headphones and with Do not disturb. With the screen locked it rings on the owner's phone (28 December 2026). The four switches on Xiaomi phones, and whether their pages open directly. A real camera. The widget on HyperOS. The button in the reminder for supplements.
- A QR code from one real phone to another. In the tests the reader gets a tilted, blurred picture and a played-back camera.
- iPhone: everything. Safari's engine passes the tests, but only on Linux.
- The prompt for chatbots: only tried with answers written for the tests, never with a real chatbot.

**Known gaps in the tests**

- Two reminders at the same minute, and the one for food staying quiet after something was logged, are only tried on Android 8 to 12 (`native`). Both had a fault once.
- In the test `plates` the simulated phone with Android 14 often quits, the whole phone and not the app, with 1.0.1 just the same (28 December 2026).
  `emulator.txt` then ends with "The simulated phone is gone." Run it again. Android 15 and 16 didn't do that so far.

**Parked**

- The plates that move, in `later/thematic-plates`.

**Coming up**

- Google's developer verification for apps from outside the Play Store. Worldwide it starts in January 2027 and reaches one country after the other over
  several months. Where it applies, an app that isn't registered can only be installed **or updated** after a setup on the phone that takes a day of
  waiting once, or over a cable (ADB). Registering takes an account in the Android Developer Console, which only the owner can make. The free one needs no
  ID and is for up to 50 phones, whose owners accept an invitation. The full one costs 25 US dollars, needs an ID and has no limit. The free one can
  become the full one later. Google then wants an APK signed with the key, as proof that the package name is ours. Looked up on 28 December 2026 at
  developer.android.com/developer-verification.
