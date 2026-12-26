package io.github.normaldoctor.gymtracker;

import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.SystemClock;
import android.provider.OpenableColumns;
import android.util.Log;
import android.webkit.MimeTypeMap;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** What you tapped outside the app: a shortcut, a notification, the widget, or a file someone sent you. */
final class Inbox {
    private static JSONObject waiting;
    private Inbox() {}

    static File folder(Context c) { return new File(c.getCacheDir(), "in"); }
    static File file(Context c, String id) throws IOException { if (!id.matches("[a-z0-9]+")) throw new IOException("bad name"); return new File(folder(c), id); }

    static void take(Main m, Intent in) {
        if (in == null || (in.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        String go = in.getStringExtra("go"); if (go != null) { pass(Main.data("go", go)); in.removeExtra("go"); return; }
        Uri u = Intent.ACTION_VIEW.equals(in.getAction()) ? in.getData() : Intent.ACTION_SEND.equals(in.getAction()) ? stream(in) : null;
        String text = u == null && Intent.ACTION_SEND.equals(in.getAction()) ? in.getStringExtra(Intent.EXTRA_TEXT) : null;
        if (u == null && text == null) return;
        Context c = m.getApplicationContext(); String id = "i" + System.currentTimeMillis();
        Outbox.WORK.execute(() -> {
            try {
                File f = file(c, id); f.getParentFile().mkdirs();
                try (OutputStream out = new FileOutputStream(f)) {
                    if (u == null) out.write(text.getBytes(StandardCharsets.UTF_8));
                    else try (InputStream s = c.getContentResolver().openInputStream(u)) { if (s == null) throw new IOException("empty"); Outbox.pour(s, out); }
                }
                pass(Main.data("file", id, "name", u == null ? "text.txt" : name(c, u)));
            } catch (Exception e) { Log.w(Main.TAG, e); pass(Main.data("error", "The file couldn't be opened.")); }
        });
    }
    /**
     * A picture or file you chose. It is copied before the page gets it: the first time Android starts its list of photos, the
     * photo itself can't be read for a moment, and the page would give up right away.
     */
    static File copy(Context c, Uri u, int n) throws IOException {
        File dir = new File(Outbox.folder(c), "chosen" + System.currentTimeMillis() + "-" + n); dir.mkdirs();
        String name = Outbox.clean(name(c, u)), type = c.getContentResolver().getType(u), end = type == null || name.lastIndexOf('.') > 0 ? null : MimeTypeMap.getSingleton().getExtensionFromMimeType(type);
        File f = new File(dir, end == null ? name : name + "." + end); Exception why = null;
        for (int i = 0; i < 6; i++) {
            try (InputStream in = c.getContentResolver().openInputStream(u); OutputStream out = new FileOutputStream(f)) { if (in == null) throw new IOException("empty"); Outbox.pour(in, out); if (f.length() > 0) return f; throw new IOException("nothing in it"); }
            catch (IOException | RuntimeException e) { why = e; Log.w(Main.TAG, "chosen file, try " + (i + 1), e); SystemClock.sleep(400); }
        }
        throw new IOException(why);
    }
    @SuppressWarnings("deprecation") private static Uri stream(Intent in) { return in.getParcelableExtra(Intent.EXTRA_STREAM); }
    private static String name(Context c, Uri u) {
        try (Cursor q = c.getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) { if (q != null && q.moveToFirst() && q.getString(0) != null) return q.getString(0); } catch (Exception e) { Log.w(Main.TAG, e); }
        return "file.json";
    }
    /** Kept until the app asks for it, and announced in case it is already running. */
    private static void pass(JSONObject what) { synchronized (Inbox.class) { waiting = what; } Main.tell("open", new JSONObject()); }
    static String next() { synchronized (Inbox.class) { JSONObject w = waiting; waiting = null; return w == null ? "" : w.toString(); } }
}
