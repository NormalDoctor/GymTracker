package io.github.normaldoctor.gymtracker;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/** The three kinds of notifications. In the phone's settings each can be switched off on its own. */
final class Notes {
    static final String COUNT = "rest", OVER = "over", REMIND = "remind";
    static final int REST = 1, DONE = 2;
    private Notes() {}
    static NotificationManager all(Context c) { return c.getSystemService(NotificationManager.class); }
    static boolean on(Context c) { return all(c).areNotificationsEnabled(); }
    /** Whether this phone puts a running countdown into the status bar and at the top of the lock screen. */
    static boolean live(Context c) { return Build.VERSION.SDK_INT >= 36 && all(c).canPostPromotedNotifications(); }
    static void channels(Context c) {
        NotificationChannel count = new NotificationChannel(COUNT, "Rest countdown", NotificationManager.IMPORTANCE_DEFAULT), over = new NotificationChannel(OVER, "Rest is over", NotificationManager.IMPORTANCE_HIGH), remind = new NotificationChannel(REMIND, "Reminders", NotificationManager.IMPORTANCE_DEFAULT);
        count.setDescription("Shows the time left, also on the lock screen."); over.setDescription("Appears when the rest is over. The app itself makes the sound."); remind.setDescription("Training, weigh-in, food log and supplements, at the times you chose.");
        // Both are silent. But Android only shows the important ones on the lock screen, so the countdown must not be marked as unimportant
        for (NotificationChannel n : new NotificationChannel[]{count, over}) { n.setSound(null, null); n.enableVibration(false); n.setShowBadge(false); n.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC); }
        for (NotificationChannel n : new NotificationChannel[]{count, over, remind}) all(c).createNotificationChannel(n);
    }
    /** Opens the app at a certain place. */
    static PendingIntent open(Context c, String go) { return PendingIntent.getActivity(c, go.hashCode(), new Intent(c, Main.class).setAction("go." + go).putExtra("go", go).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); }
}
