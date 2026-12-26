package io.github.normaldoctor.gymtracker;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import android.webkit.MimeTypeMap;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.util.List;

/** Hands one file to another app when you send it there. Only that app, and only that file. */
public final class Outside extends ContentProvider {
    private static final String NAME = "io.github.normaldoctor.gymtracker.files";
    static Uri address(File f) { return new Uri.Builder().scheme("content").authority(NAME).appendPath(f.getParentFile().getName()).appendPath(f.getName()).build(); }
    private static File find(Context c, Uri u) throws FileNotFoundException {
        List<String> p = u.getPathSegments(); if (p.size() != 2) throw new FileNotFoundException();
        try {
            File top = Outbox.folder(c).getCanonicalFile(), f = new File(new File(top, p.get(0)), p.get(1)).getCanonicalFile();
            if (!f.getPath().startsWith(top.getPath() + File.separator)) throw new FileNotFoundException(); return f;
        } catch (IOException e) { throw new FileNotFoundException(); }
    }
    @Override public boolean onCreate() { return true; }
    @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException { return ParcelFileDescriptor.open(find(getContext(), u), ParcelFileDescriptor.parseMode(mode)); }
    @Override public String getType(Uri u) { String n = u.getLastPathSegment(), t = n == null ? null : MimeTypeMap.getSingleton().getMimeTypeFromExtension(n.substring(n.lastIndexOf('.') + 1)); return t == null ? "application/octet-stream" : t; }
    @Override public Cursor query(Uri u, String[] what, String where, String[] with, String sort) {
        String[] cols = what == null ? new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE} : what; MatrixCursor m = new MatrixCursor(cols, 1); Object[] row = new Object[cols.length];
        try { File f = find(getContext(), u); for (int i = 0; i < cols.length; i++) row[i] = OpenableColumns.DISPLAY_NAME.equals(cols[i]) ? f.getName() : OpenableColumns.SIZE.equals(cols[i]) ? (Object) f.length() : null; m.addRow(row); } catch (FileNotFoundException e) { /* an empty answer */ }
        return m;
    }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String where, String[] with) { return 0; }
    @Override public int update(Uri u, ContentValues v, String where, String[] with) { return 0; }
}
