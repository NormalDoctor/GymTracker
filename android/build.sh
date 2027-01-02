#!/bin/bash
# Builds the Android app from the finished web version (the folder docs/) and the few files in here.
# It needs nothing but the Android SDK and Java. Usage: android/build.sh [debug]
# The result is build/gymtracker.apk. Without "debug" it isn't signed yet, and a phone doesn't take it before it is.
set -euo pipefail
cd "$(dirname "$0")"; WEB=../docs
SDK=${ANDROID_HOME:?The Android SDK is missing}; TOOLS=$SDK/build-tools/${BUILD_TOOLS:-36.0.0}; LIB=$SDK/platforms/${PLATFORM:-android-36}/android.jar
OUT=build; rm -rf $OUT; mkdir -p $OUT/{assets/www,gen,classes,dex}
VERSION=$(node -p "JSON.parse(require('fs').readFileSync('$WEB/version.json')).version"); NAME=$(node -p "const v = JSON.parse(require('fs').readFileSync('$WEB/version.json')); v.name || v.version")
# Android only installs a higher number over an older app. The betas went up to 10201 (1.2.1 beta) and the pre-releases to 20200 (1.2), so 1.0 starts
# at 30000.
CODE=$(node -p "20000 + '$VERSION'.split('.').concat(0, 0).slice(0, 3).reduce((a, n) => a * 100 + +n, 0)")
# Everything the app needs. What only a website needs stays out.
for f in index.html app.js app.css start.js pictures.bin reader.wasm letters.js letters.wasm letters.bin archivo-latin.woff2 archivo-latin-ext.woff2 icon.svg licenses.txt; do cp $WEB/$f $OUT/assets/www/; done
$TOOLS/aapt2 compile --dir res -o $OUT/res.zip
$TOOLS/aapt2 link -I "$LIB" --manifest AndroidManifest.xml -A $OUT/assets --java $OUT/gen --min-sdk-version 26 --target-sdk-version 36 --version-code "$CODE" --version-name "$NAME" -0 bin -0 woff2 -0 wasm -0 ogg $([ "${1:-}" = debug ] && echo --debug-mode) -o $OUT/plain.apk $OUT/res.zip
javac --release 17 -Xlint:all,-options,-deprecation,-serial,-this-escape,-classfile -encoding UTF-8 -cp "$LIB" -d $OUT/classes $(find java $OUT/gen -name '*.java')
$TOOLS/d8 $([ "${1:-}" = debug ] && echo --debug || echo --release) --lib "$LIB" --min-api 26 --output $OUT/dex $(find $OUT/classes -name '*.class')
(cd $OUT/dex && zip -q -X ../plain.apk classes*.dex)
$TOOLS/zipalign -f -P 16 4 $OUT/plain.apk $OUT/gymtracker.apk
echo "GymTracker $NAME ($CODE): $(stat -c %s $OUT/gymtracker.apk) bytes, $(unzip -l $OUT/gymtracker.apk | tail -1 | awk '{print $2}') files"
