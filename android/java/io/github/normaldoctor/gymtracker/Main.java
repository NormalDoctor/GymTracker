package io.github.normaldoctor.gymtracker;

import android.Manifest;
import android.app.Activity;
import android.app.UiModeManager;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Insets;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Log;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewTreeObserver;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONObject;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/** The one window of the app. It shows the app's own files, which are inside the APK, and nothing from anywhere else. */
public final class Main extends Activity {
    static final String TAG = "GymTracker";
    static volatile Main here;                    // while the window exists
    static volatile boolean visible;              // while you can see it

    private static final int FILE = 1, SAVE = 2, FOLDER = 3, SOUND = 4, CAMERA = 5, NOTIFY = 6, PICTURE = 7, SCAN = 8;
    private static final int OLDEST_WEBVIEW = 100;

    private final Handler main = new Handler(Looper.getMainLooper());
    private FrameLayout root;
    private View strip;                           // the area behind the clock, in the colour of the page
    private WebView web;
    private Bridge bridge;
    private boolean ready, keys, dark;
    private volatile String nav;                  // the open screens, for when Android ends the app in the background
    private Object back;                          // the back callback on Android 13 and later

    private ValueCallback<Uri[]> picking;
    private WebChromeClient.FileChooserParams wanted;
    private File shot;
    private PermissionRequest camera;
    private Outbox.Out saving, sending;
    private boolean chosen;

    @Override protected void onCreate(Bundle old) {
        super.onCreate(old);
        here = this; dark = isDark(getResources().getConfiguration());
        Notes.channels(this); Outbox.tidy(this);
        root = new FrameLayout(this); strip = new View(this);
        root.addView(strip, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, Gravity.TOP));
        setContentView(root); edges();
        if (Kept.of(this).getBoolean("clear", false)) { Kept.of(this).edit().remove("clear").commit(); Outbox.drop(new File(getDataDir(), "app_webview")); }
        boolean tested = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;                 // Only in the version made for the simulated phones
        if (tested) Maker.pretend = getIntent().getStringExtra("maker");
        String missing = tested && getIntent().getBooleanExtra("anyway", false) ? null : webViewProblem();
        if (missing != null) { explain(missing); return; }
        if (old != null) nav = old.getString("nav"); else Inbox.take(this, getIntent());
        bridge = new Bridge(this);
        // The start picture stays until the first screen is drawn, or until it is clear that something is wrong
        root.getViewTreeObserver().addOnPreDrawListener(new ViewTreeObserver.OnPreDrawListener() {
            @Override public boolean onPreDraw() { if (!ready) return false; root.getViewTreeObserver().removeOnPreDrawListener(this); return true; }
        });
        main.postDelayed(this::started, 3000);
        open();
    }

    private void open() {
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        web = new WebView(this);
        FrameLayout.LayoutParams at = new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
        root.addView(web, at);
        web.setBackgroundColor(getColor(R.color.paper));
        web.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setGeolocationEnabled(false); s.setSaveFormData(false);
        s.setTextZoom(Math.min(130, s.getTextZoom()));                     // Larger text from the phone's settings, as far as the tables allow
        web.addJavascriptInterface(bridge, "GymTrackerPhone");
        web.setWebViewClient(new Pages()); web.setWebChromeClient(new Asks());
        web.loadUrl(Pages.HOME);
        root.requestApplyInsets();
    }

    /** The storage of the page is damaged. It has to be cleared before the page opens it again, so the app starts anew. */
    void startOver() {
        Kept.of(this).edit().putBoolean("clear", true).commit();
        startActivity(Intent.makeRestartActivityTask(new ComponentName(this, Main.class))); Runtime.getRuntime().exit(0);
    }

    void started() { ready = true; if (root != null) root.invalidate(); }

    // ---------- Telling the app something ----------
    static void tell(String name, JSONObject data) { Main m = here; if (m != null) m.say(name, data); }
    private void say(String name, JSONObject data) {
        String js = "window.GYMTRACKER&&GYMTRACKER.on&&GYMTRACKER.on(" + JSONObject.quote(name) + "," + data + ")";
        main.post(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }
    static JSONObject data(Object... pairs) {
        JSONObject o = new JSONObject();
        try { for (int i = 0; i < pairs.length; i += 2) o.put((String) pairs[i], pairs[i + 1]); } catch (Exception e) { Log.w(TAG, e); }
        return o;
    }

    // ---------- Edges, colours, keyboard ----------
    private void edges() {
        Window w = getWindow();
        w.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        w.setStatusBarColor(Color.TRANSPARENT); w.setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) w.setNavigationBarContrastEnforced(false);
        if (Build.VERSION.SDK_INT >= 30) w.setDecorFitsSystemWindows(false);
        else w.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        root.setOnApplyWindowInsetsListener((v, in) -> {
            int left, top, right, bottom; boolean open;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets b = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()), k = in.getInsets(WindowInsets.Type.ime());
                left = b.left; top = b.top; right = b.right; bottom = Math.max(b.bottom, k.bottom); open = k.bottom > b.bottom;
            } else {
                left = in.getSystemWindowInsetLeft(); top = in.getSystemWindowInsetTop(); right = in.getSystemWindowInsetRight(); bottom = in.getSystemWindowInsetBottom();
                open = bottom > 150 * getResources().getDisplayMetrics().density;
            }
            if (strip.getLayoutParams().height != top) { strip.getLayoutParams().height = top; strip.requestLayout(); }
            for (int i = 0; i < root.getChildCount(); i++) {
                View c = root.getChildAt(i); if (c == strip) continue;
                FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) c.getLayoutParams();
                if (p.leftMargin != left || p.topMargin != top || p.rightMargin != right || p.bottomMargin != bottom) { p.setMargins(left, top, right, bottom); c.setLayoutParams(p); }
            }
            if (open != keys) { keys = open; tell("keys", data("open", open)); }
            return Build.VERSION.SDK_INT >= 30 ? WindowInsets.CONSUMED : in.consumeSystemWindowInsets();
        });
        bars(getColor(R.color.paper), dark);
    }
    /** top: the colour behind the clock. night: whether the page is dark. */
    void bars(int top, boolean night) {
        strip.setBackgroundColor(top); root.setBackgroundColor(night ? Color.BLACK : Color.WHITE);
        if (web != null) web.setBackgroundColor(night ? Color.BLACK : Color.WHITE);
        boolean light = Color.luminance(top) > 0.32;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController(); if (c == null) return;
            int s = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS, n = WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            c.setSystemBarsAppearance((light ? s : 0) | (night ? 0 : n), s | n);
        } else {
            View d = getWindow().getDecorView(); int f = d.getSystemUiVisibility(), s = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR, n = View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            d.setSystemUiVisibility((f & ~s & ~n) | (light ? s : 0) | (night ? 0 : n));
        }
    }
    /** The look chosen in the app also counts for the start picture. */
    void look(String theme) {
        if (Build.VERSION.SDK_INT < 31) return;
        int m = "dark".equals(theme) ? UiModeManager.MODE_NIGHT_YES : "light".equals(theme) ? UiModeManager.MODE_NIGHT_NO : UiModeManager.MODE_NIGHT_AUTO;
        if (Kept.of(this).getInt("look", UiModeManager.MODE_NIGHT_AUTO) == m) return;
        Kept.of(this).edit().putInt("look", m).apply();
        getSystemService(UiModeManager.class).setApplicationNightMode(m);
    }
    private static boolean isDark(Configuration c) { return (c.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES; }
    boolean isDark() { return dark; }
    @Override public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        if (isDark(c) != dark) { dark = !dark; tell("dark", data("on", dark)); }
        if (web != null) web.getSettings().setTextZoom(Math.min(130, Math.round(c.fontScale * 100)));
    }

    // ---------- While you train ----------
    void awake(boolean on) { if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); }
    /** As bright as it gets while a QR code is on the screen, so that another phone can read it. */
    void bright(boolean on) { WindowManager.LayoutParams p = getWindow().getAttributes(); p.screenBrightness = on ? WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_FULL : WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE; getWindow().setAttributes(p); }
    void overLock(boolean on) { if (Build.VERSION.SDK_INT >= 27) setShowWhenLocked(on); else if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED); }
    // A ringing alarm stops as soon as you touch the app
    @Override public boolean dispatchTouchEvent(MotionEvent e) { if (e.getActionMasked() == MotionEvent.ACTION_DOWN) Rest.touched(); return super.dispatchTouchEvent(e); }

    // ---------- Coming and going ----------
    @Override protected void onStart() { super.onStart(); visible = true; tell("ticked", new JSONObject()); }        // A button in a notification may have been used meanwhile
    @Override protected void onStop() { visible = false; super.onStop(); }
    @Override protected void onNewIntent(Intent in) { super.onNewIntent(in); setIntent(in); Inbox.take(this, in); }
    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); out.putString("nav", nav); }
    @Override protected void onDestroy() { if (here == this) here = null; if (web != null) { root.removeView(web); web.destroy(); web = null; } super.onDestroy(); }
    void remember(String screens) { nav = screens; }
    String remembered() { return nav; }

    // ---------- Back ----------
    private void backWorks(boolean can) {
        if (Build.VERSION.SDK_INT < 33 || can == (back != null)) return;
        if (can) { OnBackInvokedCallback c = () -> { if (canBack()) goBack(); }; back = c; getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, c); }
        else { getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback((OnBackInvokedCallback) back); back = null; }
    }
    // Not WebView's canGoBack and goBack: they skip screens that got into the history without a tap, as they do when the app opens again where you left off.
    private boolean canBack() { return web != null && web.copyBackForwardList().getCurrentIndex() > 0; }
    private void goBack() { web.evaluateJavascript("history.back()", null); }
    @Override public void onBackPressed() { if (canBack()) goBack(); else moveTaskToBack(true); }

    // ---------- The app's files ----------
    private final class Pages extends WebViewClient {
        static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/";      // An address Android keeps free for this. It leads nowhere on the internet
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return Files.answer(Main.this, r.getUrl(), HOST); }
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl(); if (HOST.equals(u.getHost())) return false;
            // A link you added to an exercise or a recipe opens in your browser
            if ("https".equals(u.getScheme()) || "http".equals(u.getScheme())) launch(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE), 0);
            return true;
        }
        @Override public void doUpdateVisitedHistory(WebView v, String url, boolean again) { backWorks(canBack()); }
        // Android ended the page to free memory: start it again
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { if (v == web) { root.removeView(v); web = null; v.destroy(); backWorks(false); open(); } return true; }
    }

    private final class Asks extends WebChromeClient {
        @Override public Bitmap getDefaultVideoPoster() { return Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888); }
        @Override public boolean onConsoleMessage(ConsoleMessage m) { if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR) Log.w(TAG, m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")"); return true; }
        @Override public void onPermissionRequest(PermissionRequest r) {
            Log.i(TAG, "the page asks for " + Arrays.toString(r.getResources()) + ", allowed so far: " + may(Manifest.permission.CAMERA));
            boolean cam = false; for (String x : r.getResources()) if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(x)) cam = true;
            if (!cam || !Pages.HOST.equals(r.getOrigin().getHost())) { r.deny(); return; }
            if (may(Manifest.permission.CAMERA)) r.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
            else { camera = r; requestPermissions(new String[]{Manifest.permission.CAMERA}, CAMERA); }
        }
        @Override public void onPermissionRequestCanceled(PermissionRequest r) { Log.i(TAG, "the page no longer asks"); if (camera == r) camera = null; }
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> then, FileChooserParams p) {
            if (picking != null) picking.onReceiveValue(null);
            picking = then; wanted = p;
            if (pictures(p) && !may(Manifest.permission.CAMERA) && !Kept.of(Main.this).getBoolean("askedCamera", false)) { Kept.of(Main.this).edit().putBoolean("askedCamera", true).apply(); requestPermissions(new String[]{Manifest.permission.CAMERA}, PICTURE); }
            else pick();
            return true;
        }
    }
    private boolean may(String permission) { return checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED; }

    // ---------- Choosing files and photos ----------
    private static boolean pictures(WebChromeClient.FileChooserParams p) { for (String t : p.getAcceptTypes()) if (t.startsWith("image/")) return true; return false; }
    private void pick() {
        boolean photos = pictures(wanted), many = wanted.getMode() == WebChromeClient.FileChooserParams.MODE_OPEN_MULTIPLE;
        Intent get = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(photos ? "image/*" : "*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, many), take = photos && may(Manifest.permission.CAMERA) ? shoot() : null;
        if (take != null && wanted.isCaptureEnabled()) get = take;
        else if (photos) { get = Intent.createChooser(get, null); if (take != null) get.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{take}); }
        if (!launch(get, FILE)) picked(null);
    }
    private Intent shoot() {
        Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE); if (i.resolveActivity(getPackageManager()) == null) return null;
        shot = Outbox.shot(this); Uri to = Outside.address(shot);
        i.putExtra(MediaStore.EXTRA_OUTPUT, to).addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION); i.setClipData(android.content.ClipData.newRawUri("", to));
        return i;
    }
    private void fetch(Uri[] from) {
        Context c = getApplicationContext();
        Outbox.WORK.execute(() -> {
            List<Uri> got = new ArrayList<>(); for (Uri u : from) try { got.add(Outside.address(Inbox.copy(c, u, got.size()))); } catch (IOException | RuntimeException e) { Log.w(TAG, e); }
            main.post(() -> { picked(got.isEmpty() ? null : got.toArray(new Uri[0])); if (got.size() < from.length) Toast.makeText(c, from.length == 1 ? "The file couldn't be opened." : "Some of the files couldn't be opened.", Toast.LENGTH_LONG).show(); });
        });
    }
    private void picked(Uri[] files) { ValueCallback<Uri[]> c = picking; picking = null; wanted = null; if (c != null) c.onReceiveValue(files); }

    // ---------- Files that leave the app, only ever because you asked ----------
    void save(Outbox.Out o) { saving = o; if (!launch(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(o.type).putExtra(Intent.EXTRA_TITLE, o.name), SAVE)) { saving = null; o.failed("There is no app for files on this phone."); } }
    void send(Outbox.Out o, String title) {
        Uri u = Outside.address(o.file);
        Intent i = new Intent(Intent.ACTION_SEND).setType(o.type).putExtra(Intent.EXTRA_STREAM, u).putExtra(Intent.EXTRA_SUBJECT, title).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION); i.setClipData(android.content.ClipData.newRawUri("", u));
        sending = o; chosen = false;
        if (!launch(others(Intent.createChooser(i, title, Chosen.tell(this))), 0)) { sending = null; o.failed("Your phone didn't take the file. Save it instead."); }
    }
    void sendText(String title, String text) { launch(others(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_SUBJECT, title).putExtra(Intent.EXTRA_TEXT, text), title)), 0); }
    /** GymTracker opens such files as well, but there is no point in sending them to itself. */
    private Intent others(Intent list) { return list.putExtra(Intent.EXTRA_EXCLUDE_COMPONENTS, new ComponentName[]{new ComponentName(this, Main.class)}); }
    static void sent() { Main m = here; if (m != null) m.chosen = true; }
    @Override protected void onResume() {
        super.onResume();
        if (sending != null) main.postDelayed(() -> { Outbox.Out o = sending; sending = null; if (o != null) o.done(chosen); }, 700);
    }

    // ---------- What only the phone can ask ----------
    void ask(String what) {
        switch (what) {
            case "notify":
                if (Build.VERSION.SDK_INT >= 33 && !may(Manifest.permission.POST_NOTIFICATIONS) && (shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS) || !Kept.of(this).getBoolean("askedNotify", false))) { Kept.of(this).edit().putBoolean("askedNotify", true).apply(); requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIFY); }
                else if (!Notes.on(this)) launch(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName()), 0);
                else tell("notify", data("on", true));
                break;
            case "camera": if (may(Manifest.permission.CAMERA)) tell("camera", data("on", true)); else requestPermissions(new String[]{Manifest.permission.CAMERA}, SCAN); break;
            case "settings": launch(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getPackageName(), null)), 0); break;
            case "folder": if (!launch(new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION), FOLDER)) tell("folder", data("error", "There is no app for files on this phone.")); break;
            case "sound":
                String now = Kept.of(this).getString("sound", null);
                Intent s = new Intent(RingtoneManager.ACTION_RINGTONE_PICKER).putExtra(RingtoneManager.EXTRA_RINGTONE_TYPE, RingtoneManager.TYPE_ALARM | RingtoneManager.TYPE_NOTIFICATION).putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_DEFAULT, false).putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_SILENT, false).putExtra(RingtoneManager.EXTRA_RINGTONE_TITLE, "Rest alarm");
                if (now != null) s.putExtra(RingtoneManager.EXTRA_RINGTONE_EXISTING_URI, Uri.parse(now));
                if (!launch(s, SOUND)) tell("sound", data("error", "This phone has no list of sounds.")); break;
            default: if (what.startsWith("maker:")) Maker.open(this, what.substring(6)); else Log.w(TAG, "ask " + what);
        }
    }
    boolean launch(Intent i, int code) {
        try { if (code > 0) startActivityForResult(i, code); else startActivity(i); return true; }
        catch (ActivityNotFoundException | SecurityException e) { Log.w(TAG, e); return false; }
    }
    @Override protected void onActivityResult(int code, int result, Intent in) {
        super.onActivityResult(code, result, in);
        boolean ok = result == RESULT_OK; Uri u = ok && in != null ? in.getData() : null;
        if (code == FILE) {
            Uri[] files;
            if (ok && in != null && in.getClipData() != null && in.getClipData().getItemCount() > 0) { files = new Uri[in.getClipData().getItemCount()]; for (int i = 0; i < files.length; i++) files[i] = in.getClipData().getItemAt(i).getUri(); }
            else if (u != null) files = new Uri[]{u};
            else { picked(ok && shot != null && shot.length() > 0 ? new Uri[]{Outside.address(shot)} : null); return; }             // The photo you just took, or nothing
            fetch(files);
        } else if (code == SAVE) { Outbox.Out o = saving; saving = null; if (o != null) { if (u == null) o.done(false); else o.copyTo(this, u); } }
        else if (code == FOLDER) { if (u != null) Folder.keep(this, u); else tell("folder", data("cancel", true)); }
        else if (code == SOUND) { if (ok && in != null) { Uri s = in.getParcelableExtra(RingtoneManager.EXTRA_RINGTONE_PICKED_URI); Kept.of(this).edit().putString("sound", s == null ? null : s.toString()).apply(); } tell("sound", data("name", Rest.soundName(this))); }
    }
    @Override public void onRequestPermissionsResult(int code, String[] what, int[] how) {
        super.onRequestPermissionsResult(code, what, how);
        boolean ok = how.length > 0 && how[0] == PackageManager.PERMISSION_GRANTED;
        if (code == CAMERA) { Log.i(TAG, "camera: " + ok + " of " + how.length); PermissionRequest r = camera; camera = null; if (r != null) { if (ok) r.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE}); else r.deny(); } }
        else if (code == SCAN) tell("camera", data("on", ok));
        else if (code == PICTURE) { if (picking != null) pick(); }
        else if (code == NOTIFY) { tell("notify", data("on", Notes.on(this))); if (ok) Rest.shown(); }
    }

    // ---------- When the phone is too old ----------
    private static int major(PackageInfo p) { try { return Integer.parseInt(p.versionName.split("\\.")[0]); } catch (Exception e) { return 999; } }
    private String webViewProblem() {
        PackageInfo p = null; try { p = WebView.getCurrentWebViewPackage(); } catch (RuntimeException e) { Log.w(TAG, e); }
        if (p == null) return "GymTracker needs a part of Android called “Android System WebView”, and it is switched off or missing. Switch it on in the phone's settings under Apps, then open GymTracker again.";
        return major(p) >= OLDEST_WEBVIEW ? null : "GymTracker needs a newer version of a part of Android called “Android System WebView”. Update it in the Play Store, then open GymTracker again. Your log isn't affected.";
    }
    private void explain(String text) {
        TextView t = new TextView(this); int d = Math.round(24 * getResources().getDisplayMetrics().density);
        t.setText(text); t.setTextSize(17); t.setTextColor(getColor(R.color.ink)); t.setPadding(d, d * 4, d, d); t.setLineSpacing(0, 1.25f);
        root.addView(t, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }
}
