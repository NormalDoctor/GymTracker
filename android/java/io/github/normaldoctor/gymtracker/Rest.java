package io.github.normaldoctor.gymtracker;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.content.res.AssetFileDescriptor;
import android.media.AudioAttributes;
import android.media.AudioDeviceInfo;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.VibrationAttributes;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.util.Log;
import android.widget.RemoteViews;

import org.json.JSONException;
import org.json.JSONObject;

/**
 * The rest between two sets. It counts down in a notification and rings when the time is up, whatever the phone is doing by then.
 * The page says when a rest starts and ends: {at, end, total, title, text, over, sound, vibrate, long}. "at" tells one rest from the next.
 * With hold it is the target time of a timed exercise, such as a plank.
 */
public final class Rest extends Service {
    private static final String BEGIN = "begin", MORE = "more", SKIP = "skip", QUIET = "quiet", FIRE = "fire";
    private static final long LONGEST = 60_000, ONCE = 5_000, STAYS = 120_000;
    private static volatile Rest live;
    private static volatile JSONObject want;                           // the rest the page asked for last

    private final Handler main = new Handler(Looper.getMainLooper());
    private final Runnable fire = this::ring, quiet = () -> hush(true);
    private JSONObject now;
    private boolean over;
    private PowerManager.WakeLock awake;
    private static Player player;                                      // also used while no rest is running

    // ---------- Called by the page ----------
    static boolean begin(Context c, String json) {
        try { want = new JSONObject(json); } catch (JSONException e) { return false; }
        Kept.of(c).edit().putString("rest", json).apply();
        try { c.startForegroundService(new Intent(c, Rest.class).setAction(BEGIN)); return true; }
        catch (RuntimeException e) { Log.w(Main.TAG, e); want = null; return false; }           // Not allowed right now
    }
    static void end(Context c) {
        want = null; Kept.of(c).edit().remove("rest").apply();
        Rest r = live; if (r != null) r.main.post(() -> { if (want == null) r.finish(false); });
        if (player != null) player.stop();
        Notes.all(c).cancel(Notes.DONE);
    }
    /** What happened to a rest while the page wasn't looking, so it can catch up. */
    static String news(Context c) { return Kept.of(c).getString("restNews", ""); }
    static void touched() { Rest r = live; if (r != null && r.over) r.hush(false); }
    static void shown() { Rest r = live; if (r != null && r.now != null && !r.over) r.show(); }

    /** Rings right now, for trying it out and for the time being on the screen. */
    static void ringNow(Context c, boolean sound, boolean vibrate) { new Handler(Looper.getMainLooper()).post(() -> { if (player == null) player = new Player(c.getApplicationContext()); player.start(sound, vibrate, false); }); }

    // ---------- The service ----------
    @Override public IBinder onBind(Intent in) { return null; }
    @Override public void onCreate() { super.onCreate(); live = this; if (player == null) player = new Player(getApplicationContext()); Notes.channels(this); }
    @Override public void onDestroy() { main.removeCallbacksAndMessages(null); player.stop(); release(); if (live == this) live = null; super.onDestroy(); }

    @Override public int onStartCommand(Intent in, int flags, int id) {
        String what = in == null || in.getAction() == null ? "" : in.getAction();
        if (BEGIN.equals(what)) { JSONObject w = want; if (w != null) { boolean same = now != null && now.optLong("at") == w.optLong("at") && now.optLong("end") == w.optLong("end"); now = w; if (!same || !over) { over = false; player.stop(); } } }
        else if (now == null) try { String k = Kept.of(this).getString("rest", null); if (k != null) now = new JSONObject(k); } catch (JSONException e) { Log.w(Main.TAG, e); }
        // Android wants to see a notification from every service it started, even if there is nothing left to do
        if (now == null) { if (!over) { place(Notes.REST, new Notification.Builder(this, Notes.COUNT).setSmallIcon(R.drawable.mark).setContentTitle("Rest").build()); finish(false); } return START_NOT_STICKY; }
        switch (what) {
            case MORE: more(30); break;
            case SKIP: tell(true); finish(false); return START_NOT_STICKY;
            case QUIET: hush(false); return START_NOT_STICKY;
            case FIRE: if (!over && System.currentTimeMillis() < now.optLong("end") - 1500) break; if (!over) { place(Notes.REST, counting()); ring(); } return START_NOT_STICKY;
            default: break;
        }
        if (over) return START_NOT_STICKY;
        if (now.optLong("end") <= System.currentTimeMillis()) { place(Notes.REST, counting()); ring(); return START_NOT_STICKY; }
        show(); schedule();
        return START_NOT_STICKY;
    }
    private void more(int seconds) {
        try {
            long end = Math.max(now.optLong("end"), System.currentTimeMillis()) + seconds * 1000L;
            now.put("end", end).put("total", now.optInt("total") + seconds); over = false; player.stop(); main.removeCallbacks(quiet); Notes.all(this).cancel(Notes.DONE);
            want = now; Kept.of(this).edit().putString("rest", now.toString()).apply(); tell(false);
        } catch (JSONException e) { Log.w(Main.TAG, e); }
    }
    private void tell(boolean stop) {
        JSONObject n = Main.data("at", now.optLong("at"), "end", now.optLong("end"), "stop", stop);
        Kept.of(this).edit().putString("restNews", n.toString()).apply(); Main.tell("rest", n);
    }

    private PendingIntent self(String what) { return PendingIntent.getForegroundService(this, what.hashCode(), new Intent(this, Rest.class).setAction(what), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); }
    private void schedule() {
        long end = now.optLong("end"), left = end - System.currentTimeMillis();
        // Staying awake for a few minutes makes it exact to the moment. The alarm is there in case Android ends the app meanwhile
        release(); awake = getSystemService(PowerManager.class).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "gymtracker:rest"); awake.acquire(Math.min(left, 30 * 60_000) + LONGEST + 5000);
        main.removeCallbacks(fire); main.postDelayed(fire, left);
        AlarmManager a = getSystemService(AlarmManager.class);
        try { if (Build.VERSION.SDK_INT < 31 || a.canScheduleExactAlarms()) a.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, end + 400, self(FIRE)); else a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, end + 400, self(FIRE)); } catch (SecurityException e) { Log.w(Main.TAG, e); }
    }
    private void release() { if (awake != null && awake.isHeld()) awake.release(); awake = null; }

    private void ring() {
        if (over || now == null) return;
        over = true; main.removeCallbacks(fire); getSystemService(AlarmManager.class).cancel(self(FIRE));
        boolean lasting = now.optBoolean("long") && (now.optBoolean("sound") || now.optBoolean("vibrate"));
        if (!Main.visible) place(Notes.DONE, finished(lasting));            // On the screen the app itself says "Go"
        player.start(now.optBoolean("sound"), now.optBoolean("vibrate"), lasting);
        main.postDelayed(quiet, lasting ? LONGEST : ONCE);
    }
    /** Stops the noise. late: nobody reacted, so the notification stays for a while. */
    private void hush(boolean late) { player.stop(); main.removeCallbacks(quiet); finish(late); }
    private void finish(boolean leave) {
        main.removeCallbacksAndMessages(null); getSystemService(AlarmManager.class).cancel(self(FIRE)); player.stop(); release();
        if (leave && !Main.visible && now != null && over) { stopForeground(STOP_FOREGROUND_DETACH); Notes.all(this).notify(Notes.DONE, finished(false)); }          // "30 s more" still works on it
        else { stopForeground(STOP_FOREGROUND_REMOVE); Notes.all(this).cancel(Notes.DONE); Kept.of(this).edit().remove("rest").apply(); }
        now = null; over = false; stopSelf();
    }

    // ---------- What you see ----------
    private void place(int id, Notification n) { if (Build.VERSION.SDK_INT >= 34) startForeground(id, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE); else startForeground(id, n); }
    private void show() { place(Notes.REST, counting()); }
    private Notification.Action button(String text, String what) { return new Notification.Action.Builder(null, text, self(what)).build(); }
    private Notification.Builder basics(String channel) {
        Notification.Builder b = new Notification.Builder(this, channel).setSmallIcon(R.drawable.mark).setColor(getColor(R.color.red)).setVisibility(Notification.VISIBILITY_PUBLIC).setContentIntent(Notes.open(this, "log")).setLocalOnly(false);
        if (Build.VERSION.SDK_INT >= 31) b.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE);
        return b;
    }
    private Notification counting() {
        long end = now.optLong("end"); String title = now.optString("title", "Rest"), text = now.optString("text");
        Notification.Builder b = basics(Notes.COUNT).setContentTitle(title).setContentText(text).setOngoing(true).setOnlyAlertOnce(true).setCategory(Notification.CATEGORY_ALARM);
        if (!now.optBoolean("hold")) b.addAction(button("30 s more", MORE)).addAction(button("Skip", SKIP));
        if (Notes.live(this)) {
            // Newer phones show these in the status bar and at the top of the lock screen, but only if they look like any other notification
            b.setShowWhen(true).setWhen(end).setUsesChronometer(true).setChronometerCountDown(true); Bundle x = new Bundle(); x.putBoolean("android.requestPromotedOngoing", true); b.addExtras(x);
        } else {
            RemoteViews v = new RemoteViews(getPackageName(), R.layout.rest); v.setTextViewText(R.id.title, title); v.setTextViewText(R.id.text, text); v.setViewVisibility(R.id.text, text.isEmpty() ? android.view.View.GONE : android.view.View.VISIBLE);
            v.setChronometerCountDown(R.id.clock, true); v.setChronometer(R.id.clock, SystemClock.elapsedRealtime() + end - System.currentTimeMillis(), null, true);
            b.setShowWhen(false).setCustomContentView(v).setStyle(new Notification.DecoratedCustomViewStyle());
        }
        return b.build();
    }
    private Notification finished(boolean ringing) {
        Notification.Builder b = basics(Notes.OVER).setContentTitle(now.optString("over", "Rest is over")).setContentText(now.optString("text")).setCategory(Notification.CATEGORY_ALARM).setShowWhen(true).setWhen(now.optLong("end")).setAutoCancel(true);
        if (ringing) b.setOngoing(true).addAction(button("Stop", QUIET)); else b.setTimeoutAfter(STAYS).setOnlyAlertOnce(true);
        return (now.optBoolean("hold") ? b : b.addAction(button("30 s more", MORE))).build();
    }

    // ---------- What you hear and feel ----------
    static String soundName(Context c) {
        String s = Kept.of(c).getString("sound", null); if (s == null) return "";
        try { Ringtone r = RingtoneManager.getRingtone(c, Uri.parse(s)); return r == null ? "" : r.getTitle(c); } catch (RuntimeException e) { return ""; }
    }
    private static final class Player {
        private final Context c; private final AudioManager audio; private final Vibrator buzzer; private final Handler main = new Handler(Looper.getMainLooper());
        private MediaPlayer sound; private AudioFocusRequest focus; private final Runnable end = this::silence;
        Player(Context c) { this.c = c; audio = c.getSystemService(AudioManager.class); buzzer = Build.VERSION.SDK_INT >= 31 ? c.getSystemService(VibratorManager.class).getDefaultVibrator() : c.getSystemService(Vibrator.class); }

        private boolean headphones() {
            for (AudioDeviceInfo d : audio.getDevices(AudioManager.GET_DEVICES_OUTPUTS)) switch (d.getType()) {
                case AudioDeviceInfo.TYPE_WIRED_HEADPHONES: case AudioDeviceInfo.TYPE_WIRED_HEADSET: case AudioDeviceInfo.TYPE_BLUETOOTH_A2DP: case AudioDeviceInfo.TYPE_USB_HEADSET: case AudioDeviceInfo.TYPE_BLE_HEADSET: return true;
                default: }
            return false;
        }
        synchronized void start(boolean loud, boolean shake, boolean lasting) {
            stop();
            if (shake) {
                VibrationEffect e = VibrationEffect.createWaveform(lasting ? new long[]{0, 500, 250, 500, 1200} : new long[]{0, 400, 150, 400}, lasting ? 0 : -1);
                if (Build.VERSION.SDK_INT >= 33) buzzer.vibrate(e, VibrationAttributes.createForUsage(VibrationAttributes.USAGE_ALARM)); else buzzer.vibrate(e, new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
            }
            if (!loud) return;
            // With headphones it rings in your ears only, over the music. Otherwise it is an alarm, which also rings when the phone is set to silent
            AudioAttributes how = new AudioAttributes.Builder().setUsage(headphones() ? AudioAttributes.USAGE_MEDIA : AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build();
            focus = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK).setAudioAttributes(how).build(); audio.requestAudioFocus(focus);
            String own = Kept.of(c).getString("sound", null);
            if (own == null || !play(how, Uri.parse(own), lasting)) play(how, null, lasting);
        }
        private boolean play(AudioAttributes how, Uri from, boolean lasting) {
            MediaPlayer p = new MediaPlayer();
            try {
                p.setAudioAttributes(how); p.setWakeMode(c, PowerManager.PARTIAL_WAKE_LOCK);
                if (from != null) p.setDataSource(c, from); else try (AssetFileDescriptor f = c.getResources().openRawResourceFd(R.raw.rest)) { p.setDataSource(f.getFileDescriptor(), f.getStartOffset(), f.getLength()); }
                p.setLooping(lasting); p.setOnCompletionListener(x -> silence()); p.setOnErrorListener((x, a, b) -> { silence(); return true; });
                p.prepare(); p.start(); sound = p; if (!lasting) main.postDelayed(end, ONCE - 500);
                return true;
            } catch (Exception e) { Log.w(Main.TAG, e); p.release(); return false; }
        }
        private synchronized void silence() {
            main.removeCallbacks(end);
            if (sound != null) { try { sound.stop(); } catch (IllegalStateException e) { /* already over */ } sound.release(); sound = null; }
            if (focus != null) { audio.abandonAudioFocusRequest(focus); focus = null; }
        }
        synchronized void stop() { silence(); buzzer.cancel(); }
    }
}
