// Runs the two small networks that read text. Where they come from and how letters.bin and letters.wasm are made: data/README.md
const up4 = n => (n + 3) & ~3;

export function makeNets(wasm, bin) {
  const memory = new WebAssembly.Memory({ initial: 16, maximum: 16384 }), K = new WebAssembly.Instance(new WebAssembly.Module(wasm), { env: { memory } }).exports, file = bin instanceof Uint8Array ? bin : new Uint8Array(bin), size = new DataView(file.buffer, file.byteOffset).getUint32(4, true), nets = JSON.parse(new TextDecoder().decode(file.subarray(8, 8 + size))), body = (8 + size + 15) & ~15;
  let end = (K.__heap_base.value + 15) & ~15;
  const room = n => { if (n > memory.buffer.byteLength) memory.grow(Math.ceil((n - memory.buffer.byteLength) / 65536)); }, keep = n => { const at = end; end = (end + n + 15) & ~15; room(end); return at; }, F = (p, n) => new Float32Array(memory.buffer, p, n);
  // The weights get out of their bytes once and stay
  for (const net of Object.values(nets)) for (const s of net.steps) {
    const raw = (at, n) => file.subarray(body + at, body + at + n), num = (at, n) => new Float32Array(new Uint8Array(raw(at, n * 4)).buffer);
    if (s.op === 'even') { const p = keep(up4(s.n) * 8); F(p, up4(s.n) * 2).set(num(s.w, up4(s.n) * 2)); s.pw = p; s.pb = p + up4(s.n) * 4; continue; }
    if (s.rows == null) continue;
    const N = s.cols, all = s.rows * N, strips = ((N + 7) >> 3) * 8 * s.rows, w = keep((s.op === 'each' ? all : strips) * 4), b = keep((N + 8) * 4), from = end, by = from + ((all + 15) & ~15), plain = by + ((N * 4 + 15) & ~15); room(plain + all * 4);
    new Uint8Array(memory.buffer, from, all).set(raw(s.w, all)); F(by, N).set(num(s.by, N)); F(b, N + 8).set(num(s.b, N + 8)); if (s.f32 != null) F(s.op === 'each' ? w : plain, all).set(num(s.f32, all)); else K.spread_last(from, all, N, by, s.op === 'each' ? w : plain); if (s.op !== 'each') K.pack(plain, s.rows, N, w); s.pw = w; s.pb = b;
  }
  // Room for what comes and goes. Everything after "end" is free again with every new picture.
  let free = []; const give = n => { n = (n + 15) & ~15; for (const f of free) if (f[1] >= n) { const at = f[0]; f[0] += n; f[1] -= n; room(at + n); return at; } throw new Error('no room'); }, back = (at, n) => { n = (n + 15) & ~15; let i = free.findIndex(f => f[0] > at); if (i < 0) i = free.length; free.splice(i, 0, [at, n]); if (i + 1 < free.length && at + n === free[i + 1][0]) { free[i][1] += free[i + 1][1]; free.splice(i + 1, 1); } if (i && free[i - 1][0] + free[i - 1][1] === at) { free[i - 1][1] += free[i][1]; free.splice(i, 1); } };
  const clear = () => { free = [[end, 2 ** 30]]; }, tensor = (H, W, C) => { const n = H * W * up4(C) * 4; return { p: give(n), n, H, W, C }; }, drop = t => back(t.p, t.n), view = t => F(t.p, t.n / 4), out = (n, k, a, b, s) => Math.floor((n + a + b - k) / s) + 1, tmp = (n, f) => { const t = give(n * 4); f(t); back(t, n * 4); };
  function run(name, input) {
    const T = { 0: input }, net = nets[name]; let o;
    for (const s of net.steps) {
      const a = T[s.a];
      switch (s.op) {
        case 'conv': { const [kh, kw] = s.k, [sh, sw] = s.s, [t, l, b, r] = s.p; o = tensor(out(a.H, kh, t, b, sh), out(a.W, kw, l, r, sw), s.n); if (kh * kw === 1 && sh * sw === 1) K.mix(a.p, a.H * a.W, a.C, up4(a.C), s.pw, s.pb, o.p, s.n, up4(s.n)); else tmp(o.W * kh * kw * a.C, m => K.window(a.p, a.H, a.W, a.C, kh, kw, sh, sw, t, l, s.d[0], s.d[1], s.pw, s.pb, o.p, o.H, o.W, s.n, m)); break; }
        case 'each': { const [kh, kw] = s.k, [sh, sw] = s.s, [t, l, b, r] = s.p; o = tensor(out(a.H, kh, t, b, sh), out(a.W, kw, l, r, sw), s.n); tmp((kh + 1) * (a.W + 2 * l + kw) * up4(s.n), m => K.each(a.p, a.H, a.W, a.C, kh, kw, sh, sw, t, l, s.pw, s.pb, o.p, o.H, o.W, m)); break; }
        case 'grow': o = tensor(a.H * s.r, a.W * s.r, s.n); tmp(a.W * up4(s.n * s.r * s.r), m => K.grow(a.p, a.H, a.W, a.C, s.r, s.pw, s.pb, o.p, s.n, m)); break;
        case 'act': o = tensor(a.H, a.W, a.C); K.act(a.p, o.p, a.n / 4, s.act); break;
        case 'join': { let x = a, y = T[s.b]; if (x.H * x.W < y.H * y.W && s.f !== 1 && s.f !== 3) [x, y] = [y, x]; o = tensor(x.H, x.W, x.C); K.join(x.p, y.p, o.p, x.H * x.W, x.C, s.f, y.H * y.W === 1 && x.H * x.W > 1 ? 1 : 0); break; }
        case 'mean': o = tensor(1, 1, a.C); K.mean(a.p, a.H * a.W, a.C, o.p); break;
        case 'pool': { const [kh, kw] = s.k, [sh, sw] = s.s, [t, l, b, r] = s.p; o = tensor(out(a.H, kh, t, b, sh), out(a.W, kw, l, r, sw), a.C); K.pool(a.p, a.H, a.W, a.C, kh, kw, sh, sw, t, l, o.p, o.H, o.W, s.kind, 0); break; }
        case 'up': o = tensor(a.H * s.r[0], a.W * s.r[1], a.C); K.repeat(a.p, a.H, a.W, a.C, s.r[0], s.r[1], o.p); break;
        case 'cat': { const l = s.l.map(i => T[i]), C = l.reduce((n, t) => n + t.C, 0); o = tensor(l[0].H, l[0].W, C); view(o).fill(0); let at = 0; for (const t of l) { K.beside(t.p, t.H * t.W, t.C, o.p, C, at); at += t.C; } break; }
        case 'even': o = tensor(a.H, a.W, a.C); K.even(a.p, a.H * a.W, a.C, s.pw, s.pb, s.eps, o.p); break;
        case 'att': { const n = a.H * a.W, C = s.n, [q, k, v] = [0, 1, 2].map(i => { const t = tensor(a.H, a.W, C); K.cut(a.p, n, a.C, i * C, t.p, C); return t; }); o = tensor(a.H, a.W, C); tmp(n * ((n + 7) & ~7), m => K.attend(q.p, k.p, v.p, n, C, s.heads, s.scale, o.p, m)); [q, k, v].forEach(drop); break; }
        case 'soft': o = a; K.share(a.p, a.H * a.W, a.C, up4(a.C)); break;
        default: throw new Error(s.op);
      }
      if (s.act && s.op !== 'act') K.act(o.p, o.p, o.n / 4, s.act);
      T[s.o] = o; for (const i of s.free) if (T[i] !== o) { drop(T[i]); delete T[i]; }
    }
    return o;
  }
  return { nets, K, memory, F, clear, tensor, drop, view, give, back, run, get end() { return end; } };
}
