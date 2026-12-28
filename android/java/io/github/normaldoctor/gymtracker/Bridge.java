package io.github.normaldoctor.gymtracker;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.graphics.Color;
import android.os.Build;
import android.webkit.JavascriptInterface;

import org.json.JSONObject;

/** What the page may ask of the phone. The page calls these as GymTrackerPhone.name(...), see js/phone.js. Answers come back through GYMTRACKER.on. */
final class Bridge {
    private final Main m;
    Bridge(Main m) { this.m = m; }

    // ---------- Starting ----------
    @JavascriptInterface public String info() {
        String web = "", app = ""; try { web = android.webkit.WebView.getCurrentWebViewPackage().versionName; app = m.getPackageManager().getPackageInfo(m.getPackageName(), 0).versionName; } catch (Exception e) { android.util.Log.w(Main.TAG, e); }
        String folder = Folder.name(m), nav = m.remembered();
        return Main.data("sdk", Build.VERSION.SDK_INT, "app", app, "web", web, "dark", m.isDark(), "notify", Notes.on(m), "folder", folder == null ? JSONObject.NULL : folder, "sound", Rest.soundName(m), "nav", nav == null ? "" : nav, "rest", Rest.news(m), "maker", Maker.name(), "canAdd", Widget.canAdd(m), "widgets", Widget.count(m)).toString();
    }
    @JavascriptInterface public String next() { return Inbox.next(); }
    @JavascriptInterface public void ready() { m.runOnUiThread(m::started); }
    @JavascriptInterface public void remember(String nav) { m.remember(nav); }

    // ---------- Look ----------
    @JavascriptInterface public void bars(String top, boolean dark) { int c; try { c = Color.parseColor(top); } catch (RuntimeException e) { c = dark ? Color.BLACK : Color.WHITE; } final int color = c; m.runOnUiThread(() -> m.bars(color, dark)); }
    @JavascriptInterface public void look(String theme) { m.runOnUiThread(() -> m.look(theme)); }

    // ---------- Training ----------
    @JavascriptInterface public void awake(boolean on) { m.runOnUiThread(() -> m.awake(on)); }
    @JavascriptInterface public void overLock(boolean on) { m.runOnUiThread(() -> m.overLock(on)); }
    @JavascriptInterface public void bright(boolean on) { m.runOnUiThread(() -> m.bright(on)); }
    @JavascriptInterface public boolean rest(String json) { if (json == null || json.isEmpty()) { Rest.end(m.getApplicationContext()); return true; } return Rest.begin(m.getApplicationContext(), json); }
    @JavascriptInterface public void ring(boolean sound, boolean vibrate) { Rest.ringNow(m, sound, vibrate); }

    // ---------- Asking you ----------
    @JavascriptInterface public String holds() { return Maker.holds(m).toString(); }
    @JavascriptInterface public void ask(String what) { m.runOnUiThread(() -> m.ask(what)); }
    @JavascriptInterface public void forget(String what) { if ("folder".equals(what)) Folder.forget(m); else if ("sound".equals(what)) Kept.of(m).edit().remove("sound").apply(); else if ("storage".equals(what)) m.runOnUiThread(m::startOver); }

    // ---------- Files. how: "save", "send", "folder", or "keep" for a photo in the second copy of the log ----------
    @JavascriptInterface public String begin(String name, String type) { return Outbox.begin(m, name, type); }
    @JavascriptInterface public boolean add(String id, String piece) { return Outbox.add(id, piece); }
    @JavascriptInterface public void end(String id, String how, String title) {
        Outbox.Out o = Outbox.close(id); if (o == null) { Main.tell("file", Main.data("id", id, "ok", false, "error", "There isn't enough space on this phone.")); return; }
        switch (how) {
            case "save": m.runOnUiThread(() -> m.save(o)); break;
            case "send": m.runOnUiThread(() -> m.send(o, title)); break;
            case "folder": Outbox.WORK.execute(() -> Folder.put(m.getApplicationContext(), o)); break;
            case "keep": Mirror.of(m).keepPhoto(o, title); break;
            default: Outbox.drop(o.file.getParentFile());
        }
    }
    @JavascriptInterface public void sendText(String title, String text) { m.runOnUiThread(() -> m.sendText(title, text)); }
    @JavascriptInterface public void copy(String text) { m.runOnUiThread(() -> m.getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("GymTracker", text))); }

    // ---------- The second copy of the log ----------
    @JavascriptInterface public void mirror(String changes, String how) { Mirror.of(m).write(changes, how); }
    @JavascriptInterface public String mirrored() { return Mirror.of(m).list(); }

    // ---------- Reminders and the widget ----------
    @JavascriptInterface public void remind(String json) { Reminders.set(m.getApplicationContext(), json); }
    @JavascriptInterface public String ticked() { return Reminders.ticked(m.getApplicationContext()); }
    @JavascriptInterface public void widget(String json) { Widget.set(m.getApplicationContext(), json); }
    @JavascriptInterface public boolean addWidget(String kind) { return Widget.add(m.getApplicationContext(), kind); }
    @JavascriptInterface public int widgets() { return Widget.count(m); }
}
