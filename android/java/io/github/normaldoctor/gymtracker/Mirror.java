package io.github.normaldoctor.gymtracker;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * A second copy of the log. The page keeps the log in its own storage, and Android may clear that when the phone runs out of
 * space. This copy is an ordinary database of the app, which Android never touches. Every change is written here too, and if
 * the page finds its storage empty, it takes everything back from here.
 */
final class Mirror extends SQLiteOpenHelper {
    private static final int PIECE = 400_000;     // Android hands out at most 2 MB of a row at a time
    private static final ExecutorService WORK = Executors.newSingleThreadExecutor();
    private static Mirror one;
    private final Context app;
    private boolean swapping;                     // only used on the worker

    static synchronized Mirror of(Context c) { if (one == null) one = new Mirror(c.getApplicationContext()); return one; }
    private Mirror(Context c) { super(c, "log.db", null, 1); app = c; }
    @Override public void onCreate(SQLiteDatabase d) { d.execSQL("CREATE TABLE rows (store TEXT NOT NULL, id TEXT NOT NULL, mark TEXT NOT NULL, text TEXT NOT NULL, PRIMARY KEY (store, id)) WITHOUT ROWID"); }
    @Override public void onUpgrade(SQLiteDatabase d, int from, int to) { }
    static File photos(Context c) { return new File(c.getFilesDir(), "photos"); }
    static File photo(Context c, String id) throws IOException { if (!id.matches("[A-Za-z0-9_-]+")) throw new IOException("bad name"); return new File(photos(c), id); }

    /** changes: a list of [store, id, mark, text], and [store, id] for what was deleted. how: "" for a change, "all" to begin with an empty copy, "more", and "end". */
    void write(String changes, String how) {
        WORK.execute(() -> {
            try {
                SQLiteDatabase d = getWritableDatabase(); boolean own = !swapping;
                if ("all".equals(how)) { if (swapping) d.endTransaction(); d.beginTransaction(); swapping = true; own = false; d.delete("rows", null, null); }
                if (own) d.beginTransaction();
                try {
                    JSONArray l = new JSONArray(changes);
                    for (int i = 0; i < l.length(); i++) {
                        JSONArray x = l.getJSONArray(i); String store = x.getString(0), id = x.getString(1);
                        if (x.length() < 4) { d.delete("rows", "store=? AND id=?", new String[]{store, id}); if ("photos".equals(store)) photo(app, id).delete(); continue; }
                        ContentValues v = new ContentValues(); v.put("store", store); v.put("id", id); v.put("mark", x.getString(2)); v.put("text", x.getString(3));
                        d.insertWithOnConflict("rows", null, v, SQLiteDatabase.CONFLICT_REPLACE);
                    }
                    if (own) d.setTransactionSuccessful();
                } finally { if (own) d.endTransaction(); }
                if ("end".equals(how) && swapping) { d.setTransactionSuccessful(); d.endTransaction(); swapping = false; sweep(d); }
            } catch (JSONException | IOException | RuntimeException e) { Log.w(Main.TAG, "second copy", e); if (swapping) { swapping = false; try { getWritableDatabase().endTransaction(); } catch (RuntimeException x) { Log.w(Main.TAG, x); } } }
        });
    }
    void keepPhoto(Outbox.Out o, String id) {
        WORK.execute(() -> {
            boolean ok = false;
            try { File f = photo(app, id), half = new File(f.getPath() + ".new"); photos(app).mkdirs(); try (InputStream in = new FileInputStream(o.file); FileOutputStream out = new FileOutputStream(half)) { Outbox.pour(in, out); out.getFD().sync(); } ok = half.renameTo(f); }
            catch (IOException e) { Log.w(Main.TAG, e); }
            Outbox.drop(o.file.getParentFile()); o.done(ok);
        });
    }
    /** Photos that no longer belong to anything. */
    private void sweep(SQLiteDatabase d) {
        File[] all = photos(app).listFiles(); if (all == null) return;
        for (File f : all) try (Cursor q = d.rawQuery("SELECT 1 FROM rows WHERE store='photos' AND id=?", new String[]{f.getName()})) { if (!q.moveToFirst()) f.delete(); }
    }

    /** What the copy holds, without the contents: {"store id": "mark"}. */
    String list() {
        JSONObject o = new JSONObject();
        try (Cursor q = getReadableDatabase().rawQuery("SELECT store, id, mark FROM rows", null)) { while (q.moveToNext()) o.put(q.getString(0) + " " + q.getString(1), q.getString(2)); }
        catch (JSONException | RuntimeException e) { Log.w(Main.TAG, e); return "{}"; }
        return o.toString();
    }
    /** All of it in one file, a line for each row. */
    File dump() throws IOException {
        File f = new File(app.getCacheDir(), "copy.txt");
        try (OutputStream s = new FileOutputStream(f); Writer w = new BufferedWriter(new OutputStreamWriter(s, StandardCharsets.UTF_8)); Cursor q = getReadableDatabase().rawQuery("SELECT store, id, length(text) FROM rows", null)) {
            while (q.moveToNext()) {
                w.write("[" + JSONObject.quote(q.getString(0)) + "," + JSONObject.quote(q.getString(1)) + ",");
                StringBuilder b = new StringBuilder(); int all = q.getInt(2);
                for (int at = 1; at <= all; at += PIECE) try (Cursor p = getReadableDatabase().rawQuery("SELECT substr(text, ?, ?) FROM rows WHERE store=? AND id=?", new String[]{String.valueOf(at), String.valueOf(PIECE), q.getString(0), q.getString(1)})) { if (p.moveToFirst()) b.append(p.getString(0)); }
                w.write(b.toString()); w.write("]\n");                       // The text is JSON already
            }
        }
        return f;
    }
}
