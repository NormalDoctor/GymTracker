package io.github.normaldoctor.gymtracker;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.appwidget.AppWidgetProviderInfo;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.util.DisplayMetrics;
import android.util.Log;
import android.util.SizeF;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.text.NumberFormat;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.TextStyle;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * The home screen widget. The page writes down the numbers whenever they change:
 * {date, set, kcal: [eaten, target], p: [..], c: [..], f: [..], next: [{date, name, color}], turn: {name, color}, running: name, done}.
 */
public class Widget extends AppWidgetProvider {
    public static final class Small extends Widget { }
    public static final class Square extends Widget { }
    public static final class Tall extends Widget { }
    public static final class Wide extends Widget { }
    public static final class Large extends Widget { }
    private static final Map<String, Class<? extends Widget>> KINDS = new LinkedHashMap<>();
    static { KINDS.put("21", Small.class); KINDS.put("22", Square.class); KINDS.put("23", Tall.class); KINDS.put("41", Wide.class); KINDS.put("42", Large.class); }

    static void set(Context c, String json) { Kept.of(c).edit().putString("widget", json).apply(); refresh(c); }
    static void refresh(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c); if (m == null) return;
        for (Class<?> k : KINDS.values()) for (int id : m.getAppWidgetIds(new ComponentName(c, k))) draw(c, m, id);
        midnight(c);
    }
    static int count(Context c) { AppWidgetManager m = AppWidgetManager.getInstance(c); int n = 0; if (m != null) for (Class<?> k : KINDS.values()) n += m.getAppWidgetIds(new ComponentName(c, k)).length; return n; }
    static boolean canAdd(Context c) { AppWidgetManager m = AppWidgetManager.getInstance(c); return m != null && m.isRequestPinAppWidgetSupported(); }
    static boolean add(Context c, String kind) {
        Class<?> k = KINDS.get(kind); if (k == null || !canAdd(c)) return false;
        try { return AppWidgetManager.getInstance(c).requestPinAppWidget(new ComponentName(c, k), null, null); } catch (RuntimeException e) { Log.w(Main.TAG, e); return false; }
    }

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { for (int id : ids) draw(c, m, id); midnight(c); }
    @Override public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) { draw(c, m, id); }
    // A new day starts at zero, also when the app isn't opened
    private static void midnight(Context c) {
        PendingIntent p = PendingIntent.getBroadcast(c, 7, new Intent(c, Reminders.class).setAction("io.github.normaldoctor.gymtracker.DAY"), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        AlarmManager a = c.getSystemService(AlarmManager.class); if (count(c) == 0) { a.cancel(p); return; }
        a.set(AlarmManager.RTC, LocalDate.now().plusDays(1).atStartOfDay(ZoneId.systemDefault()).toInstant().toEpochMilli() + 20_000, p);
    }

    // ---------- Which layout fits. Width and height are in dp. ----------
    // Home screens differ a lot: two columns are 180 dp wide on one phone and 130 on another. So every size is laid out on its own.
    private static RemoteViews at(Context c, Numbers n, float w, float h) {
        if (w >= 250) return h >= 110 ? large(c, n, w, h) : wide(c, n, w, h);
        return h >= 206 ? tall(c, n, w, h) : h >= 110 ? square(c, n, w, h) : small(c, n, w, h);
    }
    private static float[] usual(AppWidgetManager m, int id) {
        AppWidgetProviderInfo i = m.getAppWidgetInfo(id); String k = i == null ? "" : i.provider.getClassName(); boolean broad = k.endsWith("Wide") || k.endsWith("Large");
        return new float[]{broad ? 320 : 150, k.endsWith("Small") || k.endsWith("Wide") ? 70 : k.endsWith("Tall") ? 230 : 160};
    }
    @SuppressWarnings("deprecation") private static List<SizeF> sizes(Bundle o) { List<SizeF> l = Build.VERSION.SDK_INT >= 31 ? o.getParcelableArrayList(AppWidgetManager.OPTION_APPWIDGET_SIZES) : null; return l == null ? new ArrayList<>() : l; }
    private static void draw(Context c, AppWidgetManager m, int id) {
        try {
            Numbers n = new Numbers(Kept.of(c).getString("widget", null)); Bundle o = m.getAppWidgetOptions(id); float[] u = usual(m, id);
            // Upright and lying phone
            float w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH), h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT), w2 = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH), h2 = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT);
            if (w <= 0 || h <= 0) { w = u[0]; h = u[1]; } if (w2 <= 0 || h2 <= 0) { w2 = w; h2 = h; }
            RemoteViews v;
            if (Build.VERSION.SDK_INT >= 31) {
                Map<SizeF, RemoteViews> all = new LinkedHashMap<>(); for (SizeF x : sizes(o)) if (all.size() < 12) all.put(x, at(c, n, x.getWidth(), x.getHeight()));
                if (all.isEmpty()) { all.put(new SizeF(w, h), at(c, n, w, h)); all.put(new SizeF(w2, h2), at(c, n, w2, h2)); }
                v = new RemoteViews(all);
            } else v = new RemoteViews(at(c, n, w2, h2), at(c, n, w, h));
            m.updateAppWidget(id, v);
        } catch (RuntimeException e) { Log.w(Main.TAG, "widget", e); }
    }

    // ---------- How wide a text is, so that nothing gets cut off ----------
    private static final Typeface HEAVY = Typeface.create("sans-serif-black", Typeface.NORMAL), NAME = Typeface.create("sans-serif-medium", Typeface.BOLD), BOLD = Typeface.create("sans-serif", Typeface.BOLD), PLAIN = Typeface.create("sans-serif", Typeface.NORMAL);
    private static float width(Context c, String t, Typeface f, float sp) { DisplayMetrics d = c.getResources().getDisplayMetrics(); Paint p = new Paint(); p.setTypeface(f); p.setTextSize(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, sp, d)); return p.measureText(t) / d.density + 1; }
    /** A number with its unit. The number may shrink a little; then the unit gets shorter. */
    private static void number(Context c, RemoteViews v, int id, int unit, String t, String[] units, float room, int most, int least) {
        int size = least; String with = units[units.length - 1];
        search: for (String u : units) for (int s = most; s >= least; s--) if (width(c, t, HEAVY, s) + width(c, u, PLAIN, 13) <= room) { size = s; with = u; break search; }
        v.setTextViewText(id, t); v.setTextViewTextSize(id, TypedValue.COMPLEX_UNIT_SP, size); v.setTextViewText(unit, with);
    }
    /** The first of these texts that fits. */
    private static String line(Context c, float room, Typeface f, String... texts) { for (String t : texts) if (width(c, t, f, 13) <= room) return t; return texts[texts.length - 1]; }

    private static RemoteViews page(Context c, int layout, Numbers n, float room, int most, int least) {
        RemoteViews v = new RemoteViews(c.getPackageName(), layout);
        number(c, v, R.id.k, R.id.k_unit, n.left(), n.leftUnit(), room, most, least); bar(v, R.id.k_bar, n.kcal);
        v.setOnClickPendingIntent(android.R.id.background, Notes.open(c, "meals"));
        return v;
    }
    /** How far you are towards a target. Without a target there is no bar. */
    private static void bar(RemoteViews v, int id, double[] x) { show(v, id, x[1] > 0); v.setProgressBar(id, 1000, x[1] > 0 ? (int) Math.min(1000, Math.round(1000 * x[0] / x[1])) : 0, false); }
    private static void show(RemoteViews v, int id, boolean on) { v.setViewVisibility(id, on ? View.VISIBLE : View.GONE); }
    private static void macro(Context c, RemoteViews v, String name, int row, int value, int bar, double[] x, float room, boolean on) {
        show(v, row, on); if (!on) { show(v, bar, false); return; }
        String eaten = Numbers.big(x[0]), of = eaten + " / " + Numbers.big(x[1]); float left = room - width(c, name, PLAIN, 13) - 6;
        v.setTextViewText(value, x[1] > 0 ? line(c, left, BOLD, of + " g", of, eaten + " g") : eaten + " g"); bar(v, bar, x);
    }
    // The plate of a workout: a white disc in its colour, or a drawing of its own if it's a metal. The plates are listed in js/lib/plates.js,
    // the drawings (disc_gold, disc_silver and so on) are made by the same tool as the icons.
    private static void plate(Context c, RemoteViews v, String name) {
        int own = METALS.contains(name) ? c.getResources().getIdentifier("disc_" + name, "drawable", c.getPackageName()) : 0;
        v.setImageViewResource(R.id.disc, own != 0 ? own : R.drawable.disc); v.setInt(R.id.disc, "setColorFilter", own != 0 ? 0 : color(name));
    }
    private static final java.util.List<String> METALS = java.util.Arrays.asList("gold", "silver", "iron", "copper", "bronze", "jade", "cobalt");
    private static int color(String name) {
        switch (name) {
            case "burgundy": return 0xff7c1730;
            case "red": return 0xffd7261e;
            case "orange": return 0xfff07c16;
            case "yellow": return 0xfff5be0b;
            case "lime": return 0xffa3cf23;
            case "green": return 0xff1b8046;
            case "turquoise": return 0xff1fb8b4;
            case "sky": return 0xff74c0f2;
            case "blue": return 0xff1f5fc4;
            case "purple": return 0xff7038b4;
            case "pink": return 0xfff07bb2;
            case "white": return 0xfff6f6f4;
            case "black": return 0xff161616;
            default: return 0xffc3c9ce;
        }
    }
    private static void next(Context c, RemoteViews v, Numbers n, float room, boolean twoLines) {
        boolean small = width(c, n.name, NAME, 15) > room; v.setTextViewText(R.id.n, n.name); v.setTextViewTextSize(R.id.n, TypedValue.COMPLEX_UNIT_SP, small ? 13 : 15); v.setInt(R.id.n, "setMaxLines", small && twoLines && width(c, n.name, NAME, 13) > room ? 2 : 1);
        v.setTextViewText(R.id.n_when, n.when); plate(c, v, n.plate); v.setOnClickPendingIntent(R.id.next, Notes.open(c, n.running ? "log" : "train"));
    }

    private static RemoteViews small(Context c, Numbers n, float w, float h) { float room = w - 28; RemoteViews v = page(c, R.layout.w_small, n, room, 32, 24); show(v, R.id.p_line, h >= 66); v.setTextViewText(R.id.p_line, line(c, room, PLAIN, n.proteinLine(), Numbers.big(n.p[0]) + " g protein", Numbers.big(n.p[0]) + " g")); return v; }
    private static RemoteViews square(Context c, Numbers n, float w, float h) { float room = w - 28; RemoteViews v = page(c, R.layout.w_square, n, room, 32, 24); macro(c, v, "Protein", R.id.p_row, R.id.p, R.id.p_bar, n.p, room, true); show(v, R.id.next, h >= 160); next(c, v, n, room - 39, h >= 180); return v; }
    private static RemoteViews tall(Context c, Numbers n, float w, float h) {
        float room = w - 28; RemoteViews v = page(c, R.layout.w_tall, n, room, 32, 24); boolean all = h >= 290;
        macro(c, v, "Protein", R.id.p_row, R.id.p, R.id.p_bar, n.p, room, true); macro(c, v, "Carbs", R.id.c_row, R.id.c, R.id.c_bar, n.c, room, all); macro(c, v, "Fat", R.id.f_row, R.id.f, R.id.f_bar, n.f, room, all); next(c, v, n, room - 39, h >= (all ? 310 : 226)); buttons(c, v); return v;
    }
    private static RemoteViews wide(Context c, Numbers n, float w, float h) {
        float room = (w - 112) / 2; RemoteViews v = page(c, R.layout.w_wide, n, room, 22, 18); String k = n.eatenLine(), p = n.proteinLeft(); boolean more = h >= 74 && width(c, k, PLAIN, 13) <= room && width(c, p, PLAIN, 13) <= room; show(v, R.id.k_sub, more); show(v, R.id.p_sub, more);
        v.setTextViewText(R.id.k_sub, k); number(c, v, R.id.p_big, R.id.p_unit, Numbers.big(n.p[0]), new String[]{" g protein", " protein", " g"}, room, 22, 18); v.setTextViewText(R.id.p_sub, p); bar(v, R.id.p_bar, n.p);
        // With a target for protein only, the space of the other bar stays, so that both numbers are on one line
        if (n.kcal[1] <= 0 && n.p[1] > 0) v.setViewVisibility(R.id.k_bar, View.INVISIBLE);
        v.setOnClickPendingIntent(R.id.food, Notes.open(c, "food")); return v;
    }
    private static RemoteViews large(Context c, Numbers n, float w, float h) {
        float room = (w - 52) / 2; RemoteViews v = page(c, R.layout.w_large, n, room, 32, 24); boolean all = h >= 186;
        macro(c, v, "Protein", R.id.p_row, R.id.p, R.id.p_bar, n.p, room, true); macro(c, v, "Carbs", R.id.c_row, R.id.c, R.id.c_bar, n.c, room, all); macro(c, v, "Fat", R.id.f_row, R.id.f, R.id.f_bar, n.f, room, all); next(c, v, n, room - 43, true); buttons(c, v);
        show(v, R.id.start, h >= 124); show(v, R.id.foot, all); v.setTextViewText(R.id.start, n.running ? "Continue" : "Start"); v.setOnClickPendingIntent(R.id.start, Notes.open(c, n.running ? "log" : "start")); return v;
    }
    private static void buttons(Context c, RemoteViews v) { v.setOnClickPendingIntent(R.id.food, Notes.open(c, "food")); v.setOnClickPendingIntent(R.id.scan, Notes.open(c, "scan")); }

    /** The numbers as they are to be read today. */
    private static final class Numbers {
        double[] kcal = {0, 0}, p = {0, 0}, c = {0, 0}, f = {0, 0}; String name = "Pick a workout", when = "Tap to choose"; String plate = "steel"; boolean running;
        Numbers(String json) {
            try {
                JSONObject o = json == null ? new JSONObject() : new JSONObject(json); LocalDate today = LocalDate.now(); boolean fresh = today.toString().equals(o.optString("date"));
                kcal = pair(o, "kcal", fresh); p = pair(o, "p", fresh); c = pair(o, "c", fresh); f = pair(o, "f", fresh);
                JSONObject turn = o.optJSONObject("turn"); JSONArray next = o.optJSONArray("next"); String done = o.optString("done");
                if (fresh && !o.isNull("running") && !o.optString("running").isEmpty()) { running = true; name = o.getString("running"); when = "Running"; plate = o.optString("color"); return; }
                if (next != null) for (int i = 0; i < next.length(); i++) {
                    JSONObject x = next.getJSONObject(i); LocalDate d = LocalDate.parse(x.getString("date")); if (d.isBefore(today) || d.equals(today) && today.toString().equals(done)) continue;
                    name = x.getString("name"); plate = x.optString("color"); long far = d.toEpochDay() - today.toEpochDay();
                    when = far == 0 ? "Today" : far == 1 ? "Tomorrow" : d.getDayOfWeek().getDisplayName(TextStyle.FULL, Locale.ENGLISH); return;
                }
                if (turn != null) { name = turn.getString("name"); plate = turn.optString("color"); when = "Next in turn"; }
            } catch (JSONException | RuntimeException e) { Log.w(Main.TAG, "widget numbers", e); }
        }
        private static double[] pair(JSONObject o, String k, boolean fresh) { JSONArray a = o.optJSONArray(k); return a == null ? new double[]{0, 0} : new double[]{fresh ? a.optDouble(0, 0) : 0, a.optDouble(1, 0)}; }
        static String big(double v) { return NumberFormat.getIntegerInstance(Locale.UK).format(Math.round(v)); }
        String left() { return big(kcal[1] > 0 ? Math.abs(kcal[1] - kcal[0]) : kcal[0]); }
        String[] leftUnit() { return kcal[1] <= 0 ? new String[]{" kcal", ""} : kcal[0] > kcal[1] ? new String[]{" kcal over", " over", ""} : new String[]{" kcal left", " left", ""}; }
        String eatenLine() { return kcal[1] > 0 ? big(kcal[0]) + " of " + big(kcal[1]) : "Eaten today"; }
        String proteinLine() { return p[1] > 0 ? big(p[0]) + " of " + big(p[1]) + " g protein" : big(p[0]) + " g protein"; }
        String proteinLeft() { return p[1] <= 0 ? "Eaten today" : p[0] >= p[1] ? "Target reached" : big(p[1] - p[0]) + " g to go"; }
    }
}
