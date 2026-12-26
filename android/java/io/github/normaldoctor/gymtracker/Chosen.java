package io.github.normaldoctor.gymtracker;

import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.IntentSender;
import android.os.Build;

/** Learns whether you picked an app in the "Send" list or closed it, so the app only says "saved" when it was. */
final class Chosen extends BroadcastReceiver {
    private static final String ACTION = "io.github.normaldoctor.gymtracker.CHOSEN";
    private static boolean listening;
    static IntentSender tell(Context c) {
        Context app = c.getApplicationContext();
        if (!listening) { listening = true; if (Build.VERSION.SDK_INT >= 33) app.registerReceiver(new Chosen(), new IntentFilter(ACTION), Context.RECEIVER_NOT_EXPORTED); else app.registerReceiver(new Chosen(), new IntentFilter(ACTION)); }
        // Android itself adds which app it was, so this one has to be open for changes
        return PendingIntent.getBroadcast(app, 1, new Intent(ACTION).setPackage(app.getPackageName()), PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0)).getIntentSender();
    }
    @Override public void onReceive(Context c, Intent in) { Main.sent(); }
}
