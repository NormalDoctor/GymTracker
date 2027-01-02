package io.github.normaldoctor.gymtracker;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.service.notification.StatusBarNotification;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;

/**
 * Reminders at the times you chose. The page writes down what to remind you of:
 * [{id, at: minutes after midnight, days: [0 = Monday], or on: {"2026-12-28": "text"}, title, text, done: "2026-12-26", last, within, go, tick, what}].
 * "done" is the last day it was already taken care of. On such a day nothing appears, nor when "last" was less than "within" ago.
 * "tick" is the label of a button that takes care of it right there, and "what" says for each day of "on" what that covers.
 * A reminder is for its day. At four in the morning it goes by itself, so that nobody takes yesterday's for today's.
 */
public final class Reminders extends BroadcastReceiver {
    private static final String REMIND = "io.github.normaldoctor.gymtracker.REMIND", TICK = "io.github.normaldoctor.gymtracker.TICK", ALL = "train weigh food supps";
    private static final long LATE = 2 * 3600_000L;                         // After that it stays away until the next day

    static void set(Context c, String json) { synchronized (Reminders.class) { Kept.of(c).edit().putString("reminders", json).apply(); } schedule(c); tidy(c); }
    private static JSONArray list(Context c) { try { return new JSONArray(Kept.of(c).getString("reminders", "[]")); } catch (JSONException e) { return new JSONArray(); } }
    private static JSONObject find(Context c, String id) { JSONArray l = list(c); for (int i = 0; i < l.length(); i++) { JSONObject r = l.optJSONObject(i); if (r != null && r.optString("id").equals(id)) return r; } return null; }
    private static int number(String id) { return 100 + ALL.indexOf(id); }
    private static PendingIntent alarm(Context c, String id) { return PendingIntent.getBroadcast(c, id.hashCode(), new Intent(c, Reminders.class).setAction(REMIND).addFlags(Intent.FLAG_RECEIVER_FOREGROUND).putExtra("id", id), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); }

    static void schedule(Context c) { for (String id : ALL.split(" ")) schedule(c, id, false); }
    /**
     * Sets the alarm for the next time. Android can hold one back for minutes, above all when two are due at once, and the phone may have been off.
     * Such a one still has to come when the list is written again meanwhile. So its time is kept until it is here ("came").
     */
    private static synchronized void schedule(Context c, String id, boolean came) {
        AlarmManager a = c.getSystemService(AlarmManager.class); JSONObject r = find(c, id); String key = "next " + id; long now = System.currentTimeMillis(), due = Kept.of(c).getLong(key, 0);
        boolean late = !came && r != null && due > 0 && due == today(r) && due <= now && now - due < LATE && needed(r); long t = r == null ? 0 : late ? now + 1000 : next(r, LocalDateTime.now());
        if (t == 0) { a.cancel(alarm(c, id)); Kept.of(c).edit().remove(key).apply(); return; }
        if (!late) Kept.of(c).edit().putLong(key, t).apply();
        try { if (Build.VERSION.SDK_INT < 31 || a.canScheduleExactAlarms()) a.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, alarm(c, id)); else a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, alarm(c, id)); } catch (SecurityException e) { Log.w(Main.TAG, e); }
    }
    private static long at(LocalDateTime t) { return t.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli(); }
    private static long today(JSONObject r) { int at = r.optInt("at", -1); return at < 0 || at > 1439 ? 0 : at(LocalDate.now().atTime(LocalTime.of(at / 60, at % 60))); }
    private static boolean onDay(JSONObject r, LocalDate d) {
        JSONObject on = r.optJSONObject("on"); if (on != null) return on.has(d.toString());
        JSONArray days = r.optJSONArray("days"); if (days != null) for (int i = 0; i < days.length(); i++) if (days.optInt(i, -1) == d.getDayOfWeek().getValue() - 1) return true;
        return false;
    }
    static long next(JSONObject r, LocalDateTime now) {
        int at = r.optInt("at", -1); if (at < 0 || at > 1439) return 0;
        for (int i = 0; i < 60; i++) {
            LocalDate d = now.toLocalDate().plusDays(i); LocalDateTime t = d.atTime(LocalTime.of(at / 60, at % 60));
            if (t.isAfter(now) && onDay(r, d)) return at(t);
        }
        return 0;
    }

    /** Whether today still needs it. */
    private static boolean needed(JSONObject r) { LocalDate d = LocalDate.now(); return onDay(r, d) && !d.toString().equals(r.optString("done")) && System.currentTimeMillis() - r.optLong("last") >= r.optLong("within"); }

    @Override public void onReceive(Context c, Intent in) {
        if (TICK.equals(in.getAction())) { tick(c, in); return; }
        if (REMIND.equals(in.getAction())) {
            String id = in.getStringExtra("id"); JSONObject r = find(c, id); if (r != null && needed(r)) { Notes.all(c).cancel(number(id)); show(c, r); }          // Yesterday's may still be there, and then this one would be silent
            schedule(c, id, true); return;                                  // Only this one. Another one may be due at the same minute
        }
        Widget.refresh(c); schedule(c);                                     // The phone was restarted, the app updated, or the clock changed
    }
    private static String text(JSONObject r) { JSONObject on = r.optJSONObject("on"); return on == null ? r.optString("text") : on.optString(LocalDate.now().toString(), r.optString("text")); }
    private static void show(Context c, JSONObject r) {
        Notes.channels(c); String id = r.optString("id"), today = LocalDate.now().toString(), text = text(r); JSONObject what = r.optJSONObject("what"); Bundle day = new Bundle(); day.putString("day", today);
        Notification.Builder b = new Notification.Builder(c, Notes.REMIND).setSmallIcon(R.drawable.mark).setColor(c.getColor(R.color.red)).setContentTitle(r.optString("title")).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setAutoCancel(true).setOnlyAlertOnce(true)
            .setTimeoutAfter(Math.max(60_000L, at(LocalDate.now().plusDays(1).atTime(4, 0)) - System.currentTimeMillis())).setCategory(Notification.CATEGORY_REMINDER).setContentIntent(Notes.open(c, r.optString("go"))).setVisibility(Notification.VISIBILITY_PUBLIC).addExtras(day);
        if (!r.optString("tick").isEmpty()) b.addAction(new Notification.Action.Builder(null, r.optString("tick"), PendingIntent.getBroadcast(c, id.hashCode(), new Intent(c, Reminders.class).setAction(TICK).addFlags(Intent.FLAG_RECEIVER_FOREGROUND).putExtra("id", id).putExtra("day", today).putExtra("what", what == null ? "" : what.optString(today)), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)).build());
        Notes.all(c).notify(number(id), b.build());
    }
    /** One that is still in the list of notifications goes away once it is taken care of, and names only what is left. */
    private static void tidy(Context c) {
        for (StatusBarNotification n : Notes.all(c).getActiveNotifications()) {
            Bundle x = n.getNotification().extras; if (n.getId() < 100 || !LocalDate.now().toString().equals(x.getString("day"))) continue;
            JSONObject mine = null; for (String id : ALL.split(" ")) if (number(id) == n.getId()) mine = find(c, id);
            if (mine == null || !needed(mine)) Notes.all(c).cancel(n.getId()); else if (!text(mine).equals(String.valueOf(x.getCharSequence(Notification.EXTRA_TEXT)))) show(c, mine);
        }
    }

    // ---------- The button ----------
    // The app may be closed, or sleep in the background. Some phones freeze such an app again the moment this is over, and end it later, so what the page
    // does then would be lost. That's why a tap is written down here, and the page asks for it once it is on the screen.
    private static void tick(Context c, Intent in) {
        String id = in.getStringExtra("id"), day = in.getStringExtra("day"); Notes.all(c).cancel(number(id)); done(c, id, day);
        synchronized (Reminders.class) { JSONArray l; try { l = new JSONArray(Kept.of(c).getString("ticked", "[]")); } catch (JSONException e) { l = new JSONArray(); } l.put(Main.data("id", id, "day", day, "what", in.getStringExtra("what"))); Kept.of(c).edit().putString("ticked", l.toString()).commit(); }
        if (Main.visible) Main.tell("ticked", new JSONObject());
    }
    /** Until the page writes the list anew, this one counts as taken care of. */
    private static synchronized void done(Context c, String id, String day) {
        JSONArray l = list(c); try { for (int i = 0; i < l.length(); i++) if (id.equals(l.getJSONObject(i).optString("id"))) l.getJSONObject(i).put("done", day); } catch (JSONException e) { return; } Kept.of(c).edit().putString("reminders", l.toString()).commit();
    }
    static String ticked(Context c) { synchronized (Reminders.class) { String l = Kept.of(c).getString("ticked", "[]"); Kept.of(c).edit().remove("ticked").commit(); return l; } }
}
