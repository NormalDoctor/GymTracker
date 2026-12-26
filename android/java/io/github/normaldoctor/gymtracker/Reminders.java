package io.github.normaldoctor.gymtracker;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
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
 * [{id, at: minutes after midnight, days: [0 = Monday], or on: {"2026-12-28": "text"}, title, text, done: "2026-12-26", last, within, go}].
 * "done" is the last day it was already taken care of. On such a day nothing appears, nor when "last" was less than "within" ago.
 */
public final class Reminders extends BroadcastReceiver {
    private static final String REMIND = "io.github.normaldoctor.gymtracker.REMIND", ALL = "train weigh food supps";

    static void set(Context c, String json) { Kept.of(c).edit().putString("reminders", json).apply(); schedule(c); }
    private static JSONArray list(Context c) { try { return new JSONArray(Kept.of(c).getString("reminders", "[]")); } catch (JSONException e) { return new JSONArray(); } }
    private static PendingIntent alarm(Context c, String id) { return PendingIntent.getBroadcast(c, id.hashCode(), new Intent(c, Reminders.class).setAction(REMIND).putExtra("id", id), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); }

    static void schedule(Context c) {
        AlarmManager a = c.getSystemService(AlarmManager.class); for (String id : ALL.split(" ")) a.cancel(alarm(c, id));
        JSONArray l = list(c);
        for (int i = 0; i < l.length(); i++) {
            JSONObject r = l.optJSONObject(i); if (r == null) continue; long t = next(r, LocalDateTime.now()); if (t == 0) continue;
            try { if (Build.VERSION.SDK_INT < 31 || a.canScheduleExactAlarms()) a.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, alarm(c, r.optString("id"))); else a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, alarm(c, r.optString("id"))); } catch (SecurityException e) { Log.w(Main.TAG, e); }
        }
    }
    private static boolean onDay(JSONObject r, LocalDate d) {
        JSONObject on = r.optJSONObject("on"); if (on != null) return on.has(d.toString());
        JSONArray days = r.optJSONArray("days"); if (days != null) for (int i = 0; i < days.length(); i++) if (days.optInt(i, -1) == d.getDayOfWeek().getValue() - 1) return true;
        return false;
    }
    static long next(JSONObject r, LocalDateTime now) {
        int at = r.optInt("at", -1); if (at < 0 || at > 1439) return 0;
        for (int i = 0; i < 60; i++) {
            LocalDate d = now.toLocalDate().plusDays(i); LocalDateTime t = d.atTime(LocalTime.of(at / 60, at % 60));
            if (t.isAfter(now) && onDay(r, d)) return t.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli();
        }
        return 0;
    }

    @Override public void onReceive(Context c, Intent in) {
        if (REMIND.equals(in.getAction())) {
            JSONArray l = list(c); String today = LocalDate.now().toString();
            for (int i = 0; i < l.length(); i++) { JSONObject r = l.optJSONObject(i); if (r != null && r.optString("id").equals(in.getStringExtra("id")) && onDay(r, LocalDate.now()) && !today.equals(r.optString("done")) && System.currentTimeMillis() - r.optLong("last") >= r.optLong("within")) show(c, r, today); }
        } else Widget.refresh(c);                                           // The phone was restarted, the app updated, or the clock changed
        schedule(c);
    }
    private static void show(Context c, JSONObject r, String today) {
        Notes.channels(c); JSONObject on = r.optJSONObject("on"); String text = on == null ? r.optString("text") : on.optString(today, r.optString("text"));
        Notes.all(c).notify(100 + ALL.indexOf(r.optString("id")), new Notification.Builder(c, Notes.REMIND).setSmallIcon(R.drawable.mark).setColor(c.getColor(R.color.red)).setContentTitle(r.optString("title")).setContentText(text).setAutoCancel(true)
            .setCategory(Notification.CATEGORY_REMINDER).setContentIntent(Notes.open(c, r.optString("go"))).setVisibility(Notification.VISIBILITY_PUBLIC).build());
    }
}
