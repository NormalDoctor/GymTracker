package io.github.normaldoctor.gymtracker;

import android.content.Context;
import android.net.Uri;
import android.util.Log;
import android.webkit.WebResourceResponse;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/** Answers every request of the page from the phone. Whatever is not in here does not exist for the app. */
final class Files {
    private static final Map<String, String> TYPES = new HashMap<>();
    static {
        String[] t = {"html", "text/html", "js", "text/javascript", "css", "text/css", "json", "application/json", "svg", "image/svg+xml", "png", "image/png", "webp", "image/webp", "woff2", "font/woff2", "wasm", "application/wasm", "bin", "application/octet-stream", "txt", "text/plain"};
        for (int i = 0; i < t.length; i += 2) TYPES.put(t[i], t[i + 1]);
    }
    private Files() {}

    static WebResourceResponse answer(Context c, Uri u, String host) {
        if (!"https".equals(u.getScheme()) || !host.equals(u.getHost())) return "blob".equals(u.getScheme()) || "data".equals(u.getScheme()) ? null : none();
        String path = u.getPath() == null ? "" : u.getPath().substring(1);
        try {
            if (path.isEmpty()) path = "index.html";
            if (path.startsWith("~in/")) return give(new FileInputStream(Inbox.file(c, path.substring(4))), "application/octet-stream");
            if (path.equals("~copy")) { File f = Mirror.of(c).dump(); return give(new FileInputStream(f), "text/plain"); }
            if (path.startsWith("~photo/")) return give(new FileInputStream(Mirror.photo(c, path.substring(7))), "image/jpeg");
            return give(c.getAssets().open("www/" + path), TYPES.get(path.substring(path.lastIndexOf('.') + 1)));
        } catch (IOException | RuntimeException e) {
            if (!path.endsWith("favicon.ico") && !path.endsWith("manifest.webmanifest")) Log.w(Main.TAG, "not there: " + path);
            return none();
        }
    }
    private static WebResourceResponse give(InputStream in, String type) {
        if (type == null) type = "application/octet-stream";
        WebResourceResponse r = new WebResourceResponse(type, type.startsWith("text/") || type.endsWith("json") ? "utf-8" : null, in);
        Map<String, String> h = new HashMap<>(); h.put("Cache-Control", "no-store"); r.setResponseHeaders(h);
        return r;
    }
    private static WebResourceResponse none() { return new WebResourceResponse("text/plain", "utf-8", 404, "Not here", new HashMap<>(), new ByteArrayInputStream(new byte[0])); }
}
