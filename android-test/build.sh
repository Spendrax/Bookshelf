#!/bin/sh
# Needs: apt install aapt apksigner dalvik-exchange zipalign libandroid-23-java default-jdk
# Usage: ./build.sh [folder for the result]
set -e
cd "$(dirname "$0")"
SDK=/usr/lib/android-sdk/platforms/android-23/android.jar
OUT=${1:-/tmp/listening-test}
rm -rf "$OUT/build" && mkdir -p "$OUT/build/classes"
javac -nowarn --release 8 -cp "$SDK" -d "$OUT/build/classes" $(find src -name '*.java')
dalvik-exchange --dex --min-sdk-version=23 --output="$OUT/build/classes.dex" "$OUT/build/classes"
aapt package -f -M AndroidManifest.xml -I "$SDK" -F "$OUT/build/raw.apk"
(cd "$OUT/build" && aapt add raw.apk classes.dex >/dev/null)
zipalign -f 4 "$OUT/build/raw.apk" "$OUT/build/aligned.apk"
[ -f "$OUT/test.jks" ] || keytool -genkeypair -keystore "$OUT/test.jks" -storepass testtest -alias test \
  -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=Listening test"
apksigner sign --ks "$OUT/test.jks" --ks-pass pass:testtest --out "$OUT/listening-test.apk" "$OUT/build/aligned.apk"
apksigner verify --verbose "$OUT/listening-test.apk"
