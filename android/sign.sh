#!/bin/bash
# Signs the Android app. Android only takes an update that is signed with the same key as the version on the phone, so there is one key for
# good. It isn't in this repository: GitHub holds it as the secrets SIGNING_KEY (the .p12 file as base64 text) and SIGNING_PASSWORD, and the
# owner has a copy. Usage: android/sign.sh unsigned.apk signed.apk
set -euo pipefail
# The certificate of every version so far, the same as in README.md
RIGHT=${EXPECT:-82889459cc86804ad43bcbd6a85ae062fe65ba2ba55fa64d89a923fe8cbf49e3}
TOOL=${ANDROID_HOME:?The Android SDK is missing}/build-tools/${BUILD_TOOLS:-36.0.0}/apksigner
[ -n "${SIGNING_KEY:-}" ] && [ -n "${SIGNING_PASSWORD:-}" ] || { echo "The secrets SIGNING_KEY and SIGNING_PASSWORD are not both there."; exit 2; }
SIGNING_PASSWORD=$(printf %s "$SIGNING_PASSWORD" | tr -d '\r\n' | sed 's/^ *//; s/ *$//'); export SIGNING_PASSWORD
KEY=$(mktemp); trap 'rm -f "$KEY"' EXIT; printf %s "$SIGNING_KEY" | tr -d ' \r\n\t' | base64 -d > "$KEY" 2>/dev/null || { echo "SIGNING_KEY is not base64 text. It has to be the whole text of the base64 file, nothing else."; exit 3; }
keytool -list -keystore "$KEY" -storepass:env SIGNING_PASSWORD > /dev/null 2>&1 || { echo "The key can't be opened: SIGNING_PASSWORD doesn't fit, or SIGNING_KEY is not complete."; exit 4; }
"$TOOL" sign --ks "$KEY" --ks-pass env:SIGNING_PASSWORD --out "$2" "$1"; rm -f "$2.idsig"
IS=$("$TOOL" verify --print-certs "$2" | grep -m1 'certificate SHA-256 digest' | awk '{print $NF}')
[ "$IS" = "$RIGHT" ] || { rm -f "$2"; echo "This is another key. Its certificate is $IS, but it has to be $RIGHT. Nothing was kept."; exit 5; }
echo "signed: $(basename "$2"), certificate $IS, SHA-256 of the file $(sha256sum "$2" | cut -d' ' -f1)"
