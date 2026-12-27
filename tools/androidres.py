# Draws the icons, bars and widget layouts of the Android app. Run it after changing something here; the result is kept in the repository.
import re, os
A = 'xmlns:android="http://schemas.android.com/apk/res/android"'; X = '<?xml version="1.0" encoding="utf-8"?>\n'
HERE = os.path.dirname(os.path.abspath(__file__)); R = HERE + '/../android/res/'
def put(f, t): open(R + f, 'w').write(X + t + '\n')
def circle(cx, cy, r): n = lambda v: f'{v:.3f}'.rstrip('0').rstrip('.'); return f'M{n(cx - r)},{n(cy)}a{n(r)},{n(r)} 0 1,0 {n(2 * r)},0a{n(r)},{n(r)} 0 1,0 {n(-2 * r)},0Z'
def vector(size, view, body): return f'<vector {A} android:width="{size}dp" android:height="{size}dp" android:viewportWidth="{view}" android:viewportHeight="{view}">\n{body}\n</vector>'
def path(d, fill=None, stroke=None, w=0, even=False, cap=False):
    a = f'android:pathData="{d}"' + (f' android:fillColor="{fill}"' if fill else '') + (f' android:strokeColor="{stroke}" android:strokeWidth="{w:g}"' if stroke else '') + (' android:fillType="evenOdd"' if even else '') + (' android:strokeLineCap="round" android:strokeLineJoin="round"' if cap else '')
    return f'    <path {a} />'

# The plate from the app icon: red, with a white ring and a hub
def plate(c, k, red='#d7261e'): return '\n'.join([path(circle(c, c, 222 * k), red, '#000000', 22 * k), path(circle(c, c, 146 * k), None, '#ffffff', 13 * k), path(circle(c, c, 72 * k), '#ffffff', '#000000', 20 * k), path(circle(c, c, 28 * k), '#000000')])
put('drawable/icon_front.xml', vector(108, 108, plate(54, 32.5 / 233)))
flat = lambda c, r: ''.join(circle(c, c, x) for x in r)
put('drawable/icon_flat.xml', vector(108, 108, path(flat(54, (32.5, 21.5, 19.3, 9)), '#ffffff', even=True)))
put('drawable/mark.xml', vector(24, 24, path(flat(12, (11, 7.5, 6.4, 3)), '#ffffff', even=True)))
put('mipmap-anydpi-v26/icon.xml', f'<adaptive-icon {A}><background android:drawable="@android:color/white" /><foreground android:drawable="@drawable/icon_front" /><monochrome android:drawable="@drawable/icon_flat" /></adaptive-icon>')

# Icons for shortcuts and buttons, from the same set as in the app
icons = dict(re.findall(r"^\s+(\w+): '(.*)',$", open(HERE + '/../app/js/data/icons.js').read(), re.M))
def shapes(name):
    out = []
    for tag, at in re.findall(r'<(\w+) ([^>]*?)/?>', icons[name]):
        a = dict(re.findall(r'([\w-]+)="([^"]*)"', at)); f = lambda k, d=0: float(a.get(k, d))
        if tag == 'path': out.append(a['d'])
        elif tag == 'circle': out.append(circle(f('cx'), f('cy'), f('r')))
        elif tag == 'line': out.append(f"M{a['x1']},{a['y1']}L{a['x2']},{a['y2']}")
        elif tag == 'rect':
            x, y, w, h, r = f('x'), f('y'), f('width'), f('height'), f('rx'); out.append(f'M{x + r:g},{y:g}h{w - 2 * r:g}a{r:g},{r:g} 0 0,1 {r:g},{r:g}v{h - 2 * r:g}a{r:g},{r:g} 0 0,1 {-r:g},{r:g}h{-(w - 2 * r):g}a{r:g},{r:g} 0 0,1 {-r:g},{-r:g}v{-(h - 2 * r):g}a{r:g},{r:g} 0 0,1 {r:g},{-r:g}Z')
        elif tag == 'polygon': p = a['points'].split(); out.append('M' + 'L'.join(p) + 'Z')
        else: raise SystemExit(f'{name}: {tag}')
    return out
def icon(name, color, w=2.1, fill=False): return '\n'.join(path(d, color if fill else None, color, w, cap=True) for d in shapes(name))
for f, n in (('s_play', 'play'), ('s_plus', 'plus'), ('s_scan', 'scan'), ('s_weigh', 'scale')):
    put(f'drawable/{f}.xml', vector(48, 48, path(circle(24, 24, 22), '#f1f1f1') + '\n    <group android:translateX="12" android:translateY="12">\n' + icon(n, '#000000', fill=n == 'play') + '\n    </group>'))
for f, n, c in (('i_plus', 'plus', '@color/ink'), ('i_plus_on', 'plus', '@color/paper'), ('i_scan', 'scan', '@color/ink'), ('i_play', 'play', '@color/paper')): put(f'drawable/{f}.xml', vector(24, 24, icon(n, c, fill=n == 'play')))

# Widget: background, bars, buttons, and a plate that takes the colour of the workout
put('drawable/w_bg.xml', f'<shape {A}><solid android:color="@color/paper" /><corners android:radius="18dp" /></shape>')
put('drawable-v31/w_bg.xml', f'<shape {A}><solid android:color="@color/paper" /><corners android:radius="@android:dimen/system_app_widget_background_radius" /></shape>')
for c in ('ink', 'red', 'blue', 'yellow'): put(f'drawable/bar_{c}.xml', f'<layer-list {A}>\n    <item android:id="@android:id/background"><shape><solid android:color="@color/mat" /><corners android:radius="3dp" /></shape></item>\n    <item android:id="@android:id/progress"><clip><shape><solid android:color="@color/{c}" /><corners android:radius="3dp" /></shape></clip></item>\n</layer-list>')
put('drawable/b_ink.xml', f'<ripple {A} android:color="#66888888"><item><shape><solid android:color="@color/ink" /><corners android:radius="10dp" /></shape></item></ripple>')
put('drawable/b_line.xml', f'<ripple {A} android:color="#66888888"><item><shape><solid android:color="@color/paper" /><stroke android:width="2dp" android:color="@color/ink" /><corners android:radius="10dp" /></shape></item></ripple>')
put('drawable/disc.xml', vector(44, 44, path(circle(22, 22, 20.4), '#ffffff')))
# Metals: the shades of the app (js/lib/plates.js), as Android draws them
import json, subprocess
P = json.loads(subprocess.run(['node', '-e', f"import('{os.path.realpath(HERE)}/../app/js/lib/plates.js').then(p => console.log(JSON.stringify(p.METALS)))"], capture_output=True, text=True, check=True).stdout)
def items(stops): return ''.join(f'<item android:offset="{at:g}" android:color="{c}" />' for at, c in stops)
def linear(x1, y1, x2, y2, stops): return f'<aapt:attr name="android:fillColor"><gradient android:type="linear" android:startX="{x1:g}" android:startY="{y1:g}" android:endX="{x2:g}" android:endY="{y2:g}">{items(stops)}</gradient></aapt:attr>'
def shine(r, back, stops):
    a, b = [round(22 + (v - .5) * 2 * r, 2) for v in (.12, .88)], [round(22 + (v - .5) * 2 * r, 2) for v in (.05, .95)]; (x1, x2), (y1, y2) = (a[::-1], b[::-1]) if back else (a, b)
    return f'    <path android:pathData="{circle(22, 22, r)}">{linear(x1, y1, x2, y2, stops)}</path>'
def disc(name, body): put(f'drawable/disc_{name}.xml', vector(44, 44, body).replace(A, A + ' xmlns:aapt="http://schemas.android.com/aapt"', 1))
for m, (dim, lit, light, mid) in P.items(): disc(m, shine(20.4, False, [(0, lit), (.24, mid), (.4, light), (.56, mid), (.8, dim), (1, mid)]) + '\n' + shine(13.4, True, [(0, lit), (.3, light), (.55, mid), (1, dim)]))
put('drawable/disc_lines.xml', vector(44, 44, '\n'.join([path(circle(22, 22, 20.4), None, '@color/ink', 2), path(circle(22, 22, 13.4), None, '#80ffffff', 1.5), path(circle(22, 22, 6.4), '@color/paper', '@color/ink', 2)])))

# ---------- Widget layouts. The texts are samples, for the list of widgets. ----------
W, M = 'android:layout_width', 'android:layout_height'
def box(inner, at='', ver=False, w='match_parent', h='wrap_content'): return f'<LinearLayout {W}="{w}" {M}="{h}" android:orientation="{"vertical" if ver else "horizontal"}" {at}>{inner}</LinearLayout>'
def text(i, style, sample, at='', w='wrap_content'): return f'<TextView android:id="@+id/{i}" style="@style/W.{style}" {W}="{w}" {M}="wrap_content" android:text="{sample}" {at} />'
def bar(i, color, v, at='android:layout_marginTop="4dp"'): return f'<ProgressBar android:id="@+id/{i}" style="?android:attr/progressBarStyleHorizontal" {W}="match_parent" {M}="6dp" android:minHeight="6dp" android:maxHeight="6dp" android:progressDrawable="@drawable/bar_{color}" android:max="1000" android:progress="{v}" {at} />'
grow = 'android:layout_weight="1"'
def head(style, sub=False): return box(text('k', style, '950') + text('k_unit', 'Soft', ' kcal left', grow, '0dp'), 'android:baselineAligned="true"') + bar('k_bar', 'ink', 604) + (text('k_sub', 'Soft', '1,450 of 2,400', 'android:layout_marginTop="4dp"') if sub else '')
def macro(i, name, color, v, val, gap=9): return box(text(f'{i}_name', 'Soft', name, grow, '0dp') + text(i, 'Soft', val, 'android:textColor="@color/ink" android:textStyle="bold"'), f'android:id="@+id/{i}_row" android:layout_marginTop="{gap}dp"') + bar(f'{i}_bar', color, v, 'android:layout_marginTop="3dp"')
P, C, F = macro('p', 'Protein', 'red', 594, '95 / 160 g'), macro('c', 'Carbs', 'blue', 615, '160 / 260 g'), macro('f', 'Fat', 'yellow', 640, '48 / 75 g')
def nxt(size, gap, lines=1): return box(f'<FrameLayout {W}="{size}dp" {M}="{size}dp"><ImageView android:id="@+id/disc" {W}="match_parent" {M}="match_parent" android:src="@drawable/disc" android:tint="#1f5fc4" android:contentDescription="@null" /><ImageView android:id="@+id/disc_top" {W}="match_parent" {M}="match_parent" android:src="@drawable/disc_lines" android:contentDescription="@null" /></FrameLayout>' + box(text('n', 'Name', 'Push day', f'android:maxLines="{lines}"', 'match_parent') + text('n_when', 'Soft', 'Tomorrow', '', 'match_parent'), f'android:layout_marginStart="9dp" {grow}', True, '0dp'), f'android:id="@+id/next" android:gravity="center_vertical" android:layout_marginTop="{gap}dp"')
def img(i, src, back, h=42, at='', w='0dp', label=''): return f'<ImageButton android:id="@+id/{i}" {W}="{w}" {M}="{h}dp" android:background="@drawable/{back}" android:src="@drawable/{src}" android:contentDescription="{label}" {at} />'
start = f'<TextView android:id="@+id/start" style="@style/W.Name" {W}="match_parent" {M}="42dp" android:layout_marginTop="10dp" android:gravity="center" android:background="@drawable/b_ink" android:textColor="@color/paper" android:text="Start" />'
def page(inner, pad, at='android:gravity="center_vertical"', ver=True): return f'<LinearLayout {A} android:id="@android:id/background" {W}="match_parent" {M}="match_parent" android:orientation="{"vertical" if ver else "horizontal"}" android:background="@drawable/w_bg" {pad} {at}>\n{inner}\n</LinearLayout>'
pad = lambda x, y: f'android:paddingStart="{x}dp" android:paddingEnd="{x}dp" android:paddingTop="{y}dp" android:paddingBottom="{y}dp"'
foot = lambda gap: box(img('food', 'i_plus_on', 'b_ink', at=grow, label='Log food') + img('scan', 'i_scan', 'b_line', at=grow + ' android:layout_marginStart="8dp"', label='Scan a barcode'), f'android:id="@+id/foot" android:layout_marginTop="{gap}dp"')
layouts = {
  'w_small': page(head('Mid') + text('p_line', 'Soft', '95 of 160 g protein', 'android:layout_marginTop="5dp"'), pad(14, 8)),
  'w_square': page(head('Big') + P + nxt(30, 12), pad(14, 12)),
  'w_tall': page(head('Big') + P + C + F + nxt(30, 12) + foot(12), pad(14, 12)),
  'w_wide': page(box(head('Mid', True), grow, True, '0dp') + box(box(text('p_big', 'Mid', '95') + text('p_unit', 'Soft', ' g protein', grow, '0dp'), 'android:baselineAligned="true"') + bar('p_bar', 'red', 594) + text('p_sub', 'Soft', '65 g to go', 'android:layout_marginTop="4dp"'), f'{grow} android:layout_marginStart="18dp"', True, '0dp') + img('food', 'i_plus_on', 'b_ink', 46, 'android:layout_marginStart="16dp"', '46dp', 'Log food'), pad(16, 8), ver=False),
  'w_large': page(box(head('Big') + P + C + F, grow, True, '0dp') + box(nxt(34, 0, 2) + start + foot(8), f'{grow} android:layout_marginStart="20dp"', True, '0dp'), pad(16, 12), ver=False),
}
for n, t in layouts.items(): put(f'layout/{n}.xml', re.sub(r'  +', ' ', t).replace('><', '>\n<'))
# The countdown on the lock screen, for phones before Android 16
put('layout/rest.xml', box(box(text('title', 'Name', 'Rest', 'android:textColor="?android:attr/textColorPrimary"', 'match_parent') + text('text', 'Soft', 'Next', 'android:textColor="?android:attr/textColorSecondary" android:layout_marginTop="2dp"', 'match_parent'), grow, True, '0dp') + f'<Chronometer android:id="@+id/clock" style="@style/W.Big" {W}="wrap_content" {M}="wrap_content" android:layout_marginStart="12dp" android:textColor="?android:attr/textColorPrimary" />', f'{A} android:gravity="center_vertical"').replace('><', '>\n<'))
print(len(os.listdir(R + 'drawable')), 'drawables,', len(os.listdir(R + 'layout')), 'layouts')
