package io.github.normaldoctor.gymtracker;

import android.content.Context;
import android.net.Uri;
import android.util.Base64;
import android.util.Log;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Files on their way out of the app: a backup, an export, or a photo you are taking. The page hands them over piece by piece. */
final class Outbox {
    static final ExecutorService WORK = Executors.newSingleThreadExecutor();
    private static final Map<String, Out> OPEN = new ConcurrentHashMap<>();
    private static int count = 0;
    private Outbox() {}

    static final class Out {
        final String id, name, type; final File file; private OutputStream to; private boolean broken;
        Out(String id, String name, String type, File file) throws IOException { this.id = id; this.name = name; this.type = type; this.file = file; to = new FileOutputStream(file); }
        void done(boolean ok) { Main.tell("file", Main.data("id", id, "ok", ok)); }
        void failed(String why) { Main.tell("file", Main.data("id", id, "ok", false, "error", why)); }
        void copyTo(Context c, Uri where) {
            WORK.execute(() -> {
                try (InputStream in = new FileInputStream(file); OutputStream out = c.getContentResolver().openOutputStream(where, "wt")) { if (out == null) throw new IOException("no stream"); pour(in, out); done(true); }
                catch (Exception e) { Log.w(Main.TAG, e); failed("The file couldn't be saved there. Is there enough space?"); }
            });
        }
    }

    static String begin(Context c, String name, String type) {
        try {
            String id = "f" + System.currentTimeMillis() + "-" + (++count); File dir = new File(folder(c), id); if (!dir.mkdirs()) throw new IOException("no folder");
            Out o = new Out(id, clean(name), type, new File(dir, clean(name))); OPEN.put(id, o); return id;
        } catch (IOException e) { Log.w(Main.TAG, e); return ""; }
    }
    static boolean add(String id, String piece) {
        Out o = OPEN.get(id); if (o == null || o.broken) return false;
        try { o.to.write(Base64.decode(piece, Base64.DEFAULT)); return true; } catch (IOException | IllegalArgumentException e) { Log.w(Main.TAG, e); o.broken = true; return false; }
    }
    static Out close(String id) {
        Out o = OPEN.remove(id); if (o == null) return null;
        try { o.to.close(); return o.broken ? null : o; } catch (IOException e) { Log.w(Main.TAG, e); return null; }
    }
    static File shot(Context c) { File dir = new File(folder(c), "photo" + System.currentTimeMillis()); dir.mkdirs(); return new File(dir, "photo.jpg"); }

    static File folder(Context c) { return new File(c.getCacheDir(), "out"); }
    static String clean(String name) { String n = name == null ? "" : name.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_").trim(); return n.isEmpty() || n.startsWith(".") ? "file" + n : n.length() > 120 ? n.substring(n.length() - 120) : n; }
    static void pour(InputStream in, OutputStream out) throws IOException { byte[] b = new byte[1 << 16]; for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n); }
    static void drop(File f) { File[] in = f.listFiles(); if (in != null) for (File x : in) drop(x); f.delete(); }
    /** What was sent or received more than a day ago is no longer needed. */
    static void tidy(Context c) {
        Context app = c.getApplicationContext();
        WORK.execute(() -> { for (File dir : new File[]{folder(app), Inbox.folder(app)}) { File[] in = dir.listFiles(); if (in != null) for (File f : in) if (System.currentTimeMillis() - f.lastModified() > 864e5) drop(f); } });
    }
}
