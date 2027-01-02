// The arithmetic behind reading text: the handful of steps a small neural network is made of, for WebAssembly with SIMD. js/letters.js calls them one
// after the other. A picture lies in memory pixel by pixel, each with its channels side by side, filled up to a multiple of four ("stride").
// Build: see build.sh. No library is used.
#include <wasm_simd128.h>
typedef float f; typedef v128_t v; typedef unsigned long size_t_;
#define OUT(n) __attribute__((export_name(n)))
#define L(p) wasm_v128_load(p)
#define S(p, x) wasm_v128_store(p, x)
#define MA(a, b, c) wasm_f32x4_add(a, wasm_f32x4_mul(b, c))
#define K(x) wasm_f32x4_splat(x)
#define UP4(n) (((n) + 3) & ~3)
#define copy __builtin_memcpy
#define zero(p, n) __builtin_memset(p, 0, n)

// ---------- Curves ----------
// 0 none, 1 relu, 2 hard swish, 3 hard sigmoid (x/6 + 1/2), 4 sigmoid, 5 swish, 6 gelu, 7 tanh, 8 relu6, 9 hard sigmoid (x/5 + 1/2)
static inline v vexp(v x) {
  x = wasm_f32x4_min(wasm_f32x4_max(x, K(-87.f)), K(88.f)); v n = wasm_f32x4_nearest(wasm_f32x4_mul(x, K(1.44269504f))), r = MA(MA(x, n, K(-0.693359375f)), n, K(2.12194440e-4f));
  v p = K(1.9875691500e-4f); p = MA(K(1.3981999507e-3f), p, r); p = MA(K(8.3334519073e-3f), p, r); p = MA(K(4.1665795894e-2f), p, r); p = MA(K(1.6666665459e-1f), p, r); p = MA(K(5.0000001201e-1f), p, r); p = MA(K(1.f), p, r); p = MA(K(1.f), p, r);
  return wasm_f32x4_mul(p, wasm_i32x4_shl(wasm_i32x4_add(wasm_i32x4_trunc_sat_f32x4(n), wasm_i32x4_splat(127)), 23));
}
static inline v sig(v x) { return wasm_f32x4_div(K(1.f), wasm_f32x4_add(K(1.f), vexp(wasm_f32x4_neg(x)))); }
// Abramowitz and Stegun 7.1.26, good to 1.5e-7
static inline v verf(v x) { v s = wasm_v128_and(x, wasm_i32x4_splat(0x80000000)), a = wasm_f32x4_abs(x), t = wasm_f32x4_div(K(1.f), MA(K(1.f), a, K(0.3275911f))), p = K(1.061405429f); p = MA(K(-1.453152027f), p, t); p = MA(K(1.421413741f), p, t); p = MA(K(-0.284496736f), p, t); p = MA(K(0.254829592f), p, t); p = wasm_f32x4_mul(p, t); return wasm_v128_or(s, wasm_f32x4_sub(K(1.f), wasm_f32x4_mul(p, vexp(wasm_f32x4_neg(wasm_f32x4_mul(a, a)))))); }
static inline v clamp(v x, f a, f b) { return wasm_f32x4_min(wasm_f32x4_max(x, K(a)), K(b)); }
static inline v curve(v x, int k) {
  switch (k) { case 1: return wasm_f32x4_max(x, K(0)); case 2: return wasm_f32x4_mul(x, clamp(MA(K(.5f), x, K(1.f / 6)), 0, 1)); case 3: return clamp(MA(K(.5f), x, K(1.f / 6)), 0, 1); case 4: return sig(x); case 5: return wasm_f32x4_mul(x, sig(x));
    case 6: return wasm_f32x4_mul(wasm_f32x4_mul(x, K(.5f)), wasm_f32x4_add(K(1.f), verf(wasm_f32x4_mul(x, K(.70710678f))))); case 7: { v e = vexp(wasm_f32x4_mul(x, K(2.f))); return wasm_f32x4_div(wasm_f32x4_sub(e, K(1.f)), wasm_f32x4_add(e, K(1.f))); } case 8: return clamp(x, 0, 6); case 9: return clamp(MA(K(.5f), x, K(.2f)), 0, 1); } return x;
}
OUT("act") void act(const f *a, f *o, int n, int k) { switch (k) {
#define C(i) case i: for (int j = 0; j < n; j += 4) S(o + j, curve(L(a + j), i)); break;
  C(1) C(2) C(3) C(4) C(5) C(6) C(7) C(8) C(9) } }

// ---------- Every pixel times a table of weights ----------
// o[row][j] = bias[j] + sum over k of a[row][k] * w[k][j]. The weights are packed in strips of eight outputs: for each strip, K rows of eight.
// as, os: how many numbers lie from one row to the next.
OUT("mix") void mix(const f *a, int rows, int Kn, int as, const f *w, const f *bias, f *o, int N, int os) {
  const int step = 96; static const f none[8];
  for (int r0 = 0; r0 < rows; r0 += step) { int r1 = r0 + step < rows ? r0 + step : rows;
    for (int j = 0; j < N; j += 8) { const f *wp = w + (long)j * Kn; const int half = N - j <= 4; const f *b = bias ? bias + j : none; v b0 = L(b), b1 = half ? K(0) : L(b + 4); int r = r0;
      for (; r + 4 <= r1; r += 4) {
        const f *a0 = a + (long)r * as, *a1 = a0 + as, *a2 = a1 + as, *a3 = a2 + as, *q = wp; v x0 = b0, x1 = b0, x2 = b0, x3 = b0, y0 = b1, y1 = b1, y2 = b1, y3 = b1;
        for (int k = 0; k < Kn; k++, q += 8) { v w0 = L(q), w1 = L(q + 4), t; t = wasm_v128_load32_splat(a0 + k); x0 = MA(x0, t, w0); y0 = MA(y0, t, w1); t = wasm_v128_load32_splat(a1 + k); x1 = MA(x1, t, w0); y1 = MA(y1, t, w1); t = wasm_v128_load32_splat(a2 + k); x2 = MA(x2, t, w0); y2 = MA(y2, t, w1); t = wasm_v128_load32_splat(a3 + k); x3 = MA(x3, t, w0); y3 = MA(y3, t, w1); }
        f *p = o + (long)r * os + j; S(p, x0); S(p + os, x1); S(p + 2 * os, x2); S(p + 3 * os, x3); if (!half) { S(p + 4, y0); S(p + os + 4, y1); S(p + 2 * os + 4, y2); S(p + 3 * os + 4, y3); }
      }
      for (; r < r1; r++) { const f *a0 = a + (long)r * as, *q = wp; v x = b0, y = b1; for (int k = 0; k < Kn; k++, q += 8) { v t = wasm_v128_load32_splat(a0 + k); x = MA(x, t, L(q)); y = MA(y, t, L(q + 4)); } f *p = o + (long)r * os + j; S(p, x); if (!half) S(p + 4, y); }
    } }
}
// Packs plain weights w[k][j] for "mix"
OUT("pack") void pack(const f *w, int Kn, int N, f *o) { for (int j = 0; j < N; j += 8) for (int k = 0; k < Kn; k++) for (int i = 0; i < 8; i++) *o++ = j + i < N ? w[(long)k * N + j + i] : 0; }

// ---------- Looking at the neighbours ----------
// Each channel for itself. w: for every place of the window (kh * kw), all channels, filled up to the stride. tmp: room for (kh + 1) * (W + 2 * pw + kw) pixels.
OUT("each") void each(const f *a, int H, int W, int C, int kh, int kw, int sh, int sw, int ph, int pw, const f *w, const f *bias, f *o, int oh, int ow, f *tmp) {
  const int s = UP4(C), line = (W + 2 * pw + kw) * s; zero(tmp, (size_t_)(kh + 1) * line * 4); f *rows = tmp + line; int have[16]; for (int i = 0; i < kh; i++) have[i] = -1;
  for (int y = 0; y < oh; y++) { const f *r[16];
    for (int k = 0; k < kh; k++) { int iy = y * sh - ph + k; if (iy < 0 || iy >= H) { r[k] = tmp; continue; } int at = iy % kh; f *d = rows + (long)at * line; if (have[at] != iy) { copy(d + pw * s, a + (long)iy * W * s, (size_t_)W * s * 4); have[at] = iy; } r[k] = d; }
    for (int x = 0; x < ow; x++) { const int x0 = x * sw * s; f *p = o + ((long)y * ow + x) * s; int c = 0;
      for (; c + 16 <= s; c += 16) { v e = L(bias + c), g = L(bias + c + 4), h = L(bias + c + 8), i = L(bias + c + 12); const f *q = w + c; for (int k = 0; k < kh; k++) { const f *m = r[k] + x0 + c; for (int l = 0; l < kw; l++, m += s, q += s) { e = MA(e, L(m), L(q)); g = MA(g, L(m + 4), L(q + 4)); h = MA(h, L(m + 8), L(q + 8)); i = MA(i, L(m + 12), L(q + 12)); } } S(p + c, e); S(p + c + 4, g); S(p + c + 8, h); S(p + c + 12, i); }
      for (; c < s; c += 4) { v e = L(bias + c); const f *q = w + c; for (int k = 0; k < kh; k++) { const f *m = r[k] + x0 + c; for (int l = 0; l < kw; l++, m += s, q += s) e = MA(e, L(m), L(q)); } S(p + c, e); }
    } }
}
// All channels together: the window of each place is laid out in a row, then it is a case for "mix". tmp: ow * kh * kw * C numbers.
OUT("window") void window(const f *a, int H, int W, int C, int kh, int kw, int sh, int sw, int ph, int pw, int dh, int dw, const f *w, const f *bias, f *o, int oh, int ow, int N, f *tmp) {
  const int s = UP4(C), n = kh * kw * C, os = UP4(N);
  for (int y = 0; y < oh; y++) { f *t = tmp; for (int x = 0; x < ow; x++) for (int k = 0; k < kh; k++) { int iy = y * sh - ph + k * dh; for (int l = 0; l < kw; l++, t += C) { int ix = x * sw - pw + l * dw; if (iy < 0 || iy >= H || ix < 0 || ix >= W) for (int c = 0; c < C; c++) t[c] = 0; else { const f *m = a + ((long)iy * W + ix) * s; for (int c = 0; c < C; c++) t[c] = m[c]; } } }
    mix(tmp, ow, n, n, w, bias, o + (long)y * ow * os, N, os); }
}
// Makes a picture larger with weights: every pixel becomes r times r new ones. tmp: W * UP4(N * r * r) numbers
OUT("grow") void grow(const f *a, int H, int W, int C, int r, const f *w, const f *bias, f *o, int N, f *tmp) {
  const int s = UP4(C), M = N * r * r, ms = UP4(M), os = UP4(N);
  for (int y = 0; y < H; y++) { mix(a + (long)y * W * s, W, C, s, w, bias, tmp, M, ms); for (int x = 0; x < W; x++) for (int i = 0; i < r; i++) for (int j = 0; j < r; j++) { f *d = o + (((long)y * r + i) * W * r + x * r + j) * os; const f *m = tmp + (long)x * ms + (i * r + j) * N; int c = 0; for (; c < N; c++) d[c] = m[c]; for (; c < os; c++) d[c] = 0; } }
}

// ---------- Small things ----------
// op: 0 add, 1 subtract, 2 multiply, 3 divide. b is as large as a (how = 0), one pixel for all (1), one number per pixel (2), or a single number (3).
OUT("join") void join(const f *a, const f *b, f *o, int px, int C, int op, int how) {
  const int s = UP4(C); for (int i = 0; i < px; i++) for (int c = 0; c < s; c += 4) { const long at = (long)i * s + c; v x = L(a + at), y = how == 0 ? L(b + at) : how == 1 ? L(b + c) : wasm_v128_load32_splat(b + (how == 2 ? i : 0)); S(o + at, op == 0 ? wasm_f32x4_add(x, y) : op == 1 ? wasm_f32x4_sub(x, y) : op == 2 ? wasm_f32x4_mul(x, y) : wasm_f32x4_div(x, y)); }
}
// The mean over all pixels, for each channel
OUT("mean") void mean(const f *a, int px, int C, f *o) { const int s = UP4(C); for (int c = 0; c < s; c += 4) { v t = K(0); const f *m = a + c; for (int i = 0; i < px; i++, m += s) t = wasm_f32x4_add(t, L(m)); S(o + c, wasm_f32x4_div(t, K((f)px))); } }
// Windows without weights: kind 0 mean, 1 largest. Places outside don't count.
OUT("pool") void pool(const f *a, int H, int W, int C, int kh, int kw, int sh, int sw, int ph, int pw, f *o, int oh, int ow, int kind, int all) {
  const int s = UP4(C); for (int y = 0; y < oh; y++) for (int x = 0; x < ow; x++) { f *p = o + ((long)y * ow + x) * s; for (int c = 0; c < s; c += 4) { v t = kind ? K(-3e38f) : K(0); int n = 0; for (int k = 0; k < kh; k++) { int iy = y * sh - ph + k; if (iy < 0 || iy >= H) continue; for (int l = 0; l < kw; l++) { int ix = x * sw - pw + l; if (ix < 0 || ix >= W) continue; v m = L(a + ((long)iy * W + ix) * s + c); t = kind ? wasm_f32x4_max(t, m) : wasm_f32x4_add(t, m); n++; } } S(p + c, kind ? t : wasm_f32x4_div(t, K((f)(all ? kh * kw : n)))); } }
}
// Larger by repeating pixels
OUT("repeat") void repeat(const f *a, int H, int W, int C, int rh, int rw, f *o) { const int s = UP4(C); for (int y = 0; y < H; y++) { f *d = o + (long)y * rh * W * rw * s, *p = d; for (int x = 0; x < W; x++) for (int i = 0; i < rw; i++, p += s) copy(p, a + ((long)y * W + x) * s, (size_t_)s * 4); for (int i = 1; i < rh; i++) copy(d + (long)i * W * rw * s, d, (size_t_)W * rw * s * 4); } }
// Puts C channels of a into the channels of o from "at" on
OUT("beside") void beside(const f *a, int px, int C, f *o, int N, int at) { const int s = UP4(C), t = UP4(N); for (int i = 0; i < px; i++) { const f *m = a + (long)i * s; f *d = o + (long)i * t + at; for (int c = 0; c < C; c++) d[c] = m[c]; } }
OUT("cut") void cut(const f *a, int px, int C, int at, f *o, int N) { const int s = UP4(C), t = UP4(N); for (int i = 0; i < px; i++) { const f *m = a + (long)i * s + at; f *d = o + (long)i * t; int c = 0; for (; c < N; c++) d[c] = m[c]; for (; c < t; c++) d[c] = 0; } }
// Every row to mean 0 and spread 1, then weights and bias for each channel
OUT("even") void even(const f *a, int rows, int C, const f *w, const f *bias, f eps, f *o) {
  const int s = UP4(C); for (int r = 0; r < rows; r++) { const f *m = a + (long)r * s; f *d = o + (long)r * s; f t = 0, u = 0; for (int c = 0; c < C; c++) t += m[c]; t /= C; for (int c = 0; c < C; c++) { f x = m[c] - t; u += x * x; } u = 1.f / __builtin_sqrtf(u / C + eps); for (int c = 0; c < s; c += 4) S(d + c, MA(L(bias + c), wasm_f32x4_mul(wasm_f32x4_sub(L(m + c), K(t)), K(u)), L(w + c))); for (int c = C; c < s; c++) d[c] = 0; }
}
OUT("share") void share(f *a, int rows, int C, int stride) { for (int r = 0; r < rows; r++) { f *m = a + (long)r * stride, top = -3e38f, t = 0; for (int c = 0; c < C; c++) if (m[c] > top) top = m[c]; int c = 0; for (; c + 4 <= C; c += 4) { v e = vexp(wasm_f32x4_sub(L(m + c), K(top))); S(m + c, e); t += wasm_f32x4_extract_lane(e, 0) + wasm_f32x4_extract_lane(e, 1) + wasm_f32x4_extract_lane(e, 2) + wasm_f32x4_extract_lane(e, 3); } for (; c < C; c++) { m[c] = wasm_f32x4_extract_lane(vexp(K(m[c] - top)), 0); t += m[c]; } t = 1.f / t; for (c = 0; c < C; c++) m[c] *= t; } }
// Attention of T places with "heads" heads. q, k, v: T rows of C each. tmp: T times T filled up to eight. Written for a few dozen places.
OUT("attend") void attend(const f *q, const f *k, const f *val, int T, int C, int heads, f scale, f *o, f *tmp) {
  const int s = UP4(C), d = C / heads; const int ts = (T + 7) & ~7; f *m = tmp;
  for (int h = 0; h < heads; h++) {
    for (int i = 0; i < T; i++) { f *r = m + (long)i * ts; const f *a = q + (long)i * s + h * d; for (int j = 0; j < T; j++) { const f *b = k + (long)j * s + h * d; v t = K(0); int c = 0; for (; c + 4 <= d; c += 4) t = MA(t, L(a + c), L(b + c)); f x = wasm_f32x4_extract_lane(t, 0) + wasm_f32x4_extract_lane(t, 1) + wasm_f32x4_extract_lane(t, 2) + wasm_f32x4_extract_lane(t, 3); for (; c < d; c++) x += a[c] * b[c]; r[j] = x * scale; } }
    share(m, T, T, ts);
    for (int i = 0; i < T; i++) { f *r = o + (long)i * s + h * d; const f *w = m + (long)i * ts; for (int c = 0; c < d; c++) r[c] = 0; for (int j = 0; j < T; j++) { const f *b = val + (long)j * s + h * d; v t = K(w[j]); int c = 0; for (; c + 4 <= d; c += 4) S(r + c, MA(L(r + c), t, L(b + c))); for (; c < d; c++) r[c] += w[j] * b[c]; } }
  }
}
// Weights are stored in one byte each, with a factor per output. This spreads them out again. "every": how many numbers share a factor
OUT("spread") void spread(const signed char *a, int n, int every, const f *by, f *o) { for (int i = 0; i < n; i++) o[i] = a[i] * by[i / every]; }
OUT("spread_last") void spread_last(const signed char *a, int n, int last, const f *by, f *o) { for (int i = 0; i < n; i += last) for (int j = 0; j < last; j++) o[i + j] = a[i + j] * by[j]; }

// ---------- Pictures ----------
// A picture from the camera (red, green, blue, alpha in bytes) made smaller, each new pixel the mean of what it covers. Blue comes first, as the networks
// learned it. o = (colour / 255 - m) / d for each channel.
OUT("shrink") void shrink(const unsigned char *a, int W, int H, f *o, int w, int h, const f *md) {
  for (int y = 0; y < h; y++) { int y0 = (long)y * H / h, y1 = (long)(y + 1) * H / h; if (y1 <= y0) y1 = y0 + 1; if (y1 > H) y1 = H; if (y0 >= H) y0 = H - 1; for (int x = 0; x < w; x++, o += 4) { int x0 = (long)x * W / w, x1 = (long)(x + 1) * W / w; if (x1 <= x0) x1 = x0 + 1; if (x1 > W) x1 = W; if (x0 >= W) x0 = W - 1; int r = 0, g = 0, b = 0, n = (y1 - y0) * (x1 - x0); for (int j = y0; j < y1; j++) { const unsigned char *p = a + ((long)j * W + x0) * 4; for (int i = x0; i < x1; i++, p += 4) { r += p[0]; g += p[1]; b += p[2]; } } f k = 1.f / (255.f * n); o[0] = (b * k - md[0]) * md[3]; o[1] = (g * k - md[1]) * md[4]; o[2] = (r * k - md[2]) * md[5]; o[3] = 0; } }
}
// A piece of it, at any slope: w times h pixels from (x, y) on, one step to the right is (ux, uy), one down (vx, vy). n: how many looks per pixel and side.
// row: how many pixels lie from one line of o to the next, so that several pieces can stand side by side.
OUT("take") void take(const unsigned char *a, int W, int H, f x, f y, f ux, f uy, f vx, f vy, int w, int h, int n, f *o, int row) {
  const f q = 1.f / n, k = 2.f / (255.f * n * n); for (int j = 0; j < h; j++, o += (row - w) * 4) for (int i = 0; i < w; i++, o += 4) { f r = 0, g = 0, b = 0;
    for (int s = 0; s < n; s++) for (int t = 0; t < n; t++) { f u = i + (t + .5f) * q, e = j + (s + .5f) * q, px = x + u * ux + e * vx - .5f, py = y + u * uy + e * vy - .5f; px = px < 0 ? 0 : px > W - 1.001f ? W - 1.001f : px; py = py < 0 ? 0 : py > H - 1.001f ? H - 1.001f : py; int ix = (int)px, iy = (int)py; f fx = px - ix, fy = py - iy; const unsigned char *p = a + ((long)iy * W + ix) * 4, *d = p + W * 4; f c0 = (1 - fx) * (1 - fy), c1 = fx * (1 - fy), c2 = (1 - fx) * fy, c3 = fx * fy; r += p[0] * c0 + p[4] * c1 + d[0] * c2 + d[4] * c3; g += p[1] * c0 + p[5] * c1 + d[1] * c2 + d[5] * c3; b += p[2] * c0 + p[6] * c1 + d[2] * c2 + d[6] * c3; }
    o[0] = b * k - 1; o[1] = g * k - 1; o[2] = r * k - 1; o[3] = 0; }
}

// Evens out light and shadow: every pixel is measured against the mean and the spread of its surroundings (a square of 2 r + 1). Black print on a dark red
// bag becomes as clear as on white. tmp: W + 1 numbers of 8 bytes, four times
OUT("clear") void clear_(const unsigned char *a, int W, int H, int r, unsigned char *o, double *tmp) {
  for (int c = 0; c < 3; c++) { double *m = tmp, *q = tmp + W; for (int x = 0; x < W; x++) m[x] = q[x] = 0; int lo = 0, hi = 0;
    for (int y = 0; y < H; y++) { int y0 = y - r < 0 ? 0 : y - r, y1 = y + r + 1 > H ? H : y + r + 1; for (; hi < y1; hi++) { const unsigned char *p = a + (long)hi * W * 4 + c; for (int x = 0; x < W; x++) { f v = p[x * 4]; m[x] += v; q[x] += v * v; } } for (; lo < y0; lo++) { const unsigned char *p = a + (long)lo * W * 4 + c; for (int x = 0; x < W; x++) { f v = p[x * 4]; m[x] -= v; q[x] -= v * v; } }
      double s = 0, t = 0; int l = 0, h = 0; const unsigned char *p = a + (long)y * W * 4 + c; unsigned char *d = o + (long)y * W * 4; for (int x = 0; x < W; x++) { int x0 = x - r < 0 ? 0 : x - r, x1 = x + r + 1 > W ? W : x + r + 1; for (; h < x1; h++) { s += m[h]; t += q[h]; } for (; l < x0; l++) { s -= m[l]; t -= q[l]; } double n = (double)(x1 - x0) * (y1 - y0), e = s / n, z = t / n - e * e; f v = 150.f + 62.f * (p[x * 4] - (f)e) / (__builtin_sqrtf(z > 0 ? (f)z : 0) + 7.f); d[x * 4 + c] = v < 0 ? 0 : v > 255 ? 255 : (unsigned char)v; if (!c) d[x * 4 + 3] = 255; }
    } }
}
