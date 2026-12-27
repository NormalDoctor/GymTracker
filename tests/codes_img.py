# Draws realistic pictures of barcodes for testing the scanner: tilted, blurred, dark, noisy, on a curved pack, and a short video.
import cv2, numpy as np, subprocess, sys, os
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'files/scan'); rng = np.random.default_rng(7)
L = '0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(); R = [''.join('10'[int(x)] for x in s) for s in L]; G = [s[::-1] for s in R]
P = 'LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL'.split()
def bits(c):
    if len(c) == 8: return '101' + ''.join(L[int(d)] for d in c[:4]) + '01010' + ''.join(R[int(d)] for d in c[4:]) + '101'
    return '101' + ''.join((L if s == 'L' else G)[int(d)] for d, s in zip(c[1:7], P[int(c[0])])) + '01010' + ''.join(R[int(d)] for d in c[7:]) + '101'
def label(c, m=6, h=260):
    b = '0' * 11 + bits(c) + '0' * 9; im = np.full((h + 70, len(b) * m, 3), 255, np.uint8)
    for i, x in enumerate(b):
        if x == '1': im[20:20 + h, i * m:(i + 1) * m] = 20
    cv2.putText(im, c, (13 * m, h + 60), cv2.FONT_HERSHEY_SIMPLEX, m * .24, (20, 20, 20), 3); return im
def scene(c, W=1080, H=1920, size=.62, angle=0, tilt=0., blur=0., noise=6, light=1., curve=0., glare=False, pos=(.5, .5), color=(170, 120, 60)):
    bg = np.full((H, W, 3), color, np.float32); bg += rng.normal(0, 8, (H // 24, W // 24, 3)).astype(np.float32).repeat(24, 0).repeat(24, 1)[:H, :W] if H % 24 == 0 and W % 24 == 0 else 0
    lab = label(c).astype(np.float32); lh, lw = lab.shape[:2]
    if curve:
        x = np.linspace(-1, 1, lw); src = (np.arcsin(np.clip(x * curve, -1, 1)) / np.arcsin(curve) + 1) / 2 * (lw - 1); mx = np.tile(src.astype(np.float32), (lh, 1)); my = np.tile(np.arange(lh, dtype=np.float32)[:, None], (1, lw)); lab = cv2.remap(lab, mx, my, cv2.INTER_LINEAR)
    w = W * size; h = w * lh / lw; q = np.float32([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]); q[:, 0] *= 1 + q[:, 1] / h * tilt; a = np.deg2rad(angle); q = q @ np.float32([[np.cos(a), np.sin(a)], [-np.sin(a), np.cos(a)]]); q += np.float32([W * pos[0], H * pos[1]])
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [lw, 0], [lw, lh], [0, lh]]), q.astype(np.float32)); im = cv2.warpPerspective(lab, M, (W, H), dst=bg.copy(), borderMode=cv2.BORDER_TRANSPARENT, flags=cv2.INTER_AREA)
    if glare: yy, xx = np.mgrid[0:H, 0:W]; g = np.exp(-(((xx - W * .62) / 90) ** 2 + ((yy - H * .47) / 260) ** 2)); im += g[..., None].astype(np.float32) * 200
    if blur: im = cv2.GaussianBlur(im, (0, 0), blur)
    im = im * light + rng.normal(0, noise, im.shape).astype(np.float32); return np.clip(im, 0, 255).astype(np.uint8)
CASES = {
 'straight': ('5900531004544', {}), 'tilted': ('5900259128706', dict(angle=17, tilt=.25)), 'sideways': ('5900049003107', dict(angle=90)), 'upside-down': ('7622210309792', dict(angle=183)),
 'blurred': ('5900783000424', dict(blur=3.2)), 'dark': ('5908230535994', dict(light=.28, noise=9)), 'can': ('9002490287580', dict(curve=.86)), 'small': ('4001686301555', dict(size=.24, pos=(.3, .7))), 'glare': ('5901588016016', dict(glare=True)), 'ean8': ('40144177', dict(angle=-8)), 'diagonal': ('5900617000415', dict(angle=45, size=.7)), 'far-blur': ('5900512501635', dict(size=.35, blur=1.6)), 'unknown': ('5900531999996', {}), 'shop': ('2901234004508', {}),
}
def fix(c):
    d = [int(x) for x in c[:-1]][::-1]; return c[:-1] + str((10 - sum(x * (3 if i % 2 == 0 else 1) for i, x in enumerate(d)) % 10) % 10)
if __name__ == '__main__':
    os.makedirs(out, exist_ok=True); names = []
    for n, (c, k) in CASES.items(): c = fix(c); cv2.imwrite(f'{out}/{n}.jpg', scene(c, **k), [cv2.IMWRITE_JPEG_QUALITY, 88]); names.append(f'{n}={c}')
    cv2.imwrite(f'{out}/nothing.jpg', scene('5900531004544', size=.62)[:500]); open(f'{out}/list.txt', 'w').write('\n'.join(names)); print(' '.join(names))
    # A shaky hand moving closer, for the live camera
    code = sys.argv[1] if len(sys.argv) > 1 else '5900531004544'; W, H, F = 720, 1280, 45
    p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '15', '-i', '-', '-c:v', 'mjpeg', '-pix_fmt', 'yuvj420p', '-q:v', '3', f'{out}/cam-{code}.mjpeg'], stdin=subprocess.PIPE)
    for i in range(F): t = i / F; p.stdin.write(scene(code, W, H, size=.2 + .55 * min(1, t * 1.6), angle=9 * np.sin(i * .5), blur=max(0, 4 * (1 - t * 2.2)), noise=5, pos=(.5 + .03 * np.sin(i * .7), .47 + .02 * np.cos(i * .9))).tobytes())
    p.stdin.close(); p.wait()
