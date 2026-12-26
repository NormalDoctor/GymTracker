package io.github.normaldoctor.gymtracker;

import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.UriPermission;
import android.database.Cursor;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.time.LocalDate;

/** The folder for automatic backups. You pick it once. The app sees this folder and no other. */
final class Folder {
    private static final int KEEP = 5;
    private Folder() {}

    private static Uri tree(Context c) { String t = Kept.of(c).getString("folder", null); return t == null ? null : Uri.parse(t); }
    private static Uri root(Uri tree) { return DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree)); }

    static void keep(Main m, Uri tree) {
        ContentResolver r = m.getContentResolver(); int both = Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION;
        try {
            for (UriPermission p : r.getPersistedUriPermissions()) if (!p.getUri().equals(tree)) r.releasePersistableUriPermission(p.getUri(), both);
            r.takePersistableUriPermission(tree, both);
            if (!tree.equals(tree(m))) Kept.of(m).edit().putString("folder", tree.toString()).remove("folderFiles").apply();
            Main.tell("folder", Main.data("name", name(m)));
        } catch (RuntimeException e) { Log.w(Main.TAG, e); Main.tell("folder", Main.data("error", "Android doesn't allow this folder. Pick another one, or make a new one.")); }
    }
    static void forget(Context c) {
        Uri t = tree(c); Kept.of(c).edit().remove("folder").remove("folderFiles").apply();
        if (t != null) try { c.getContentResolver().releasePersistableUriPermission(t, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION); } catch (RuntimeException e) { Log.w(Main.TAG, e); }
    }
    /** The way people know it, such as "Documents/GymTracker". Null if there is none. */
    static String name(Context c) {
        Uri t = tree(c); if (t == null) return null;
        String id = DocumentsContract.getTreeDocumentId(t); int i = id.indexOf(':');
        if ("com.android.externalstorage.documents".equals(t.getAuthority()) && i >= 0) return i == id.length() - 1 ? "the phone's storage" : id.substring(i + 1);
        try (Cursor q = c.getContentResolver().query(root(t), new String[]{DocumentsContract.Document.COLUMN_DISPLAY_NAME}, null, null, null)) { if (q != null && q.moveToFirst()) return q.getString(0); } catch (RuntimeException e) { Log.w(Main.TAG, e); }
        return "your folder";
    }

    /** Puts a finished backup there and removes the oldest ones it put there itself. Anything else in the folder is left alone. */
    static void put(Context c, Outbox.Out o) {
        Uri t = tree(c); if (t == null) { o.failed("No folder is chosen."); return; }
        ContentResolver r = c.getContentResolver(); Uri made = null;
        try {
            JSONArray old = new JSONArray(Kept.of(c).getString("folderFiles", "[]")), now = new JSONArray();
            made = DocumentsContract.createDocument(r, root(t), o.type, o.name); if (made == null) throw new IOException("not created");
            try (InputStream in = new FileInputStream(o.file); OutputStream out = r.openOutputStream(made, "wt")) { if (out == null) throw new IOException("no stream"); Outbox.pour(in, out); }
            if (size(r, made) != o.file.length()) throw new IOException("incomplete");
            String day = LocalDate.now().toString(); now.put(Main.data("uri", made.toString(), "day", day));
            // The newest first. A second one from the same day replaces the first
            for (int i = 0; i < old.length(); i++) { JSONObject x = old.getJSONObject(i); if (now.length() < KEEP && !day.equals(x.optString("day"))) now.put(x); else drop(r, Uri.parse(x.getString("uri"))); }
            Kept.of(c).edit().putString("folderFiles", now.toString()).apply();
            o.done(true);
        } catch (Exception e) {
            Log.w(Main.TAG, e); if (made != null) drop(r, made);
            o.failed(e instanceof SecurityException || e instanceof java.io.FileNotFoundException || e instanceof IllegalArgumentException ? "The folder is gone, or GymTracker may no longer use it." : "The folder didn't take the file. Is there enough space?");
        }
        Outbox.drop(o.file.getParentFile());
    }
    private static long size(ContentResolver r, Uri u) { try (Cursor q = r.query(u, new String[]{DocumentsContract.Document.COLUMN_SIZE}, null, null, null)) { return q != null && q.moveToFirst() && !q.isNull(0) ? q.getLong(0) : -1; } }
    private static void drop(ContentResolver r, Uri u) { try { DocumentsContract.deleteDocument(r, u); } catch (Exception e) { Log.i(Main.TAG, "already gone: " + u); } }
}
