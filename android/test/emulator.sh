#!/bin/bash
# Starts a simulated phone on GitHub's machine. Usage: emulator.sh <Android API level> [kind of system image]
set -eu
API=${1:-36}; KIND=${2:-google_apis}; IMG="system-images;android-$API;$KIND;x86_64"; BIN=$ANDROID_HOME/cmdline-tools/latest/bin
export ANDROID_AVD_HOME=$HOME/.android/avd; mkdir -p "$ANDROID_AVD_HOME"
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm4all.rules > /dev/null; sudo udevadm control --reload-rules; sudo udevadm trigger --name-match=kvm
for i in 1 2 3; do $BIN/sdkmanager "emulator" "platform-tools" "$IMG" > /tmp/sdk.txt 2>&1 && break; tail -5 /tmp/sdk.txt; [ $i = 3 ] && exit 1; sleep 20; done      # Google breaks off a download now and then
echo no | $BIN/avdmanager create avd -f -n phone -k "$IMG" -d pixel_7 > /dev/null 2>&1
printf 'hw.ramSize=4096\ndisk.dataPartition.size=4G\nhw.keyboard=no\nhw.camera.back=emulated\n' >> "$ANDROID_AVD_HOME/phone.avd/config.ini"
nohup $ANDROID_HOME/emulator/emulator -avd phone -no-window -gpu swiftshader_indirect -no-snapshot -noaudio -no-boot-anim -cores 4 > /tmp/emulator.txt 2>&1 &
PATH=$PATH:$ANDROID_HOME/platform-tools; sleep 5; pgrep -f 'avd phone' > /dev/null || { cat /tmp/emulator.txt; exit 1; }
timeout 240 adb wait-for-device; for i in $(seq 1 120); do [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && break; sleep 2; done
adb shell input keyevent 82; adb shell settings put secure immersive_mode_confirmations confirmed; adb shell svc power stayon false; adb shell settings put system screen_off_timeout 600000; adb shell settings put global hide_error_dialogs 1
sleep 20
echo "Android $(adb shell getprop ro.build.version.release | tr -d '\r'), API $(adb shell getprop ro.build.version.sdk | tr -d '\r'), WebView $(adb shell dumpsys webviewupdate | grep -m1 'Current WebView' | tr -d '\r')"
