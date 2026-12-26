package io.github.normaldoctor.gymtracker;

import android.app.AppOpsManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.os.Process;
import android.provider.Settings;
import android.util.Log;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Phones by Xiaomi (also sold as Redmi and POCO) hold every new app back, on top of what Android asks: it may not start by itself,
 * is ended in the background, and isn't shown on the lock screen. You allow that in the phone's settings, and this leads there.
 */
final class Maker {
    private static final int AUTOSTART = 10008, ON_LOCK = 10020;                             // Xiaomi's own numbers for two of these switches
    static String pretend;                                                                    // For the simulated phones, which are all made by Google
    private Maker() {}

    static String name() { return pretend != null ? pretend : Build.MANUFACTURER == null ? "" : Build.MANUFACTURER.toLowerCase(Locale.ROOT); }
    static boolean xiaomi() { return "xiaomi".equals(name()); }

    /** What is allowed so far: 1 yes, 0 no, -1 the phone doesn't say. */
    static JSONObject holds(Context c) {
        PowerManager p = c.getSystemService(PowerManager.class); boolean free = p != null && p.isIgnoringBatteryOptimizations(c.getPackageName());
        return Main.data("start", state(c, AUTOSTART), "battery", free ? 1 : -1, "lock", state(c, ON_LOCK), "notes", Notes.on(c) ? -1 : 0);
    }
    private static int state(Context c, int which) {
        if (!"xiaomi".equalsIgnoreCase(Build.MANUFACTURER)) return -1;
        try {
            Object r = AppOpsManager.class.getMethod("checkOpNoThrow", int.class, int.class, String.class).invoke(c.getSystemService(AppOpsManager.class), which, Process.myUid(), c.getPackageName());
            return r instanceof Integer ? (Integer) r == AppOpsManager.MODE_ALLOWED ? 1 : 0 : -1;
        } catch (ReflectiveOperationException | RuntimeException e) { Log.i(Main.TAG, "this phone doesn't say: " + e); return -1; }
    }

    /** Opens the page with the switch. If this phone doesn't have that page, the one about GymTracker, which leads to all of them. */
    static void open(Main m, String what) {
        String p = m.getPackageName(); List<Intent> ways = new ArrayList<>();
        if ("notes".equals(what)) ways.add(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, p));
        if ("start".equals(what)) ways.add(new Intent().setClassName("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"));
        if ("lock".equals(what)) ways.add(new Intent("miui.intent.action.APP_PERM_EDITOR").setClassName("com.miui.securitycenter", "com.miui.permcenter.permissions.PermissionsEditorActivity").putExtra("extra_pkgname", p));
        ways.add(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", p, null)));
        for (Intent i : ways) if (m.launch(i, 0)) return;
    }
}
