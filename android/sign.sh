#!/bin/bash
# Signs the Android app. Android only takes an update that is signed with the same key and certificate as the version on the phone, so there
# is one of each for good. The key isn't in this repository: GitHub holds it as the secrets SIGNING_KEY (the .p12 file as base64 text) and
# SIGNING_PASSWORD, and the owner has a copy. The certificate is public, it is in every signed app: certificate.pem.
# Usage: android/sign.sh unsigned.apk signed.apk
set -euo pipefail
# The certificate of every version, the same as in README.md
RIGHT=${EXPECT:-ebcf2e58814c90b567e30dd0087aaadd833096221b140ea8d4f2aa01c0a7ba26}
CERT=${CERT:-$(dirname "$0")/certificate.pem}
TOOL=${ANDROID_HOME:?The Android SDK is missing}/build-tools/${BUILD_TOOLS:-36.0.0}/apksigner
[ -n "${SIGNING_KEY:-}" ] && [ -n "${SIGNING_PASSWORD:-}" ] || { echo "The secrets SIGNING_KEY and SIGNING_PASSWORD are not both there."; exit 2; }
SIGNING_PASSWORD=$(printf %s "$SIGNING_PASSWORD" | tr -d '\r\n' | sed 's/^ *//; s/ *$//'); export SIGNING_PASSWORD
umask 077; D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; printf %s "$SIGNING_KEY" | tr -d ' \r\n\t' | base64 -d > "$D/key.p12" 2>/dev/null || { echo "SIGNING_KEY is not base64 text. It has to be the whole text of the base64 file, nothing else."; exit 3; }
openssl pkcs12 -in "$D/key.p12" -nocerts -nodes -passin env:SIGNING_PASSWORD -out "$D/key.pem" 2> /dev/null || { echo "The key can't be opened: SIGNING_PASSWORD doesn't fit, or SIGNING_KEY is not complete."; exit 4; }
openssl pkcs8 -topk8 -nocrypt -in "$D/key.pem" -outform DER -out "$D/key.pk8"
[ "$(openssl pkey -in "$D/key.pem" -pubout)" = "$(openssl x509 -in "$CERT" -noout -pubkey)" ] || { echo "This is another key: it doesn't go with $(basename "$CERT"). Nothing was signed."; exit 5; }
"$TOOL" sign --key "$D/key.pk8" --cert "$CERT" --out "$D/signed.apk" "$1"
IS=$("$TOOL" verify --print-certs "$D/signed.apk" | grep -m1 'certificate SHA-256 digest' | awk '{print $NF}')
[ "$IS" = "$RIGHT" ] || { echo "This is another certificate. It is $IS, but it has to be $RIGHT. Nothing was kept."; exit 6; }
umask 022; cat "$D/signed.apk" > "$2"
echo "signed: $(basename "$2"), certificate $IS, SHA-256 of the file $(sha256sum "$2" | cut -d' ' -f1)"
