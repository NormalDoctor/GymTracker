package io.github.normaldoctor.gymtracker;

import android.content.Context;
import android.content.SharedPreferences;

/** The few things the Android side has to know by itself, also while the app is closed. */
final class Kept {
    private Kept() {}
    static SharedPreferences of(Context c) { return c.getApplicationContext().getSharedPreferences("app", Context.MODE_PRIVATE); }
}
