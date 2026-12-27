# Cuts a tall picture into columns side by side: tall.py out in [height per column] [first column] [columns]
import sys; from PIL import Image
out, src = sys.argv[1:3]; H = int(sys.argv[3]) if len(sys.argv) > 3 else 1900; a = int(sys.argv[4]) if len(sys.argv) > 4 else 0; n = int(sys.argv[5]) if len(sys.argv) > 5 else 3
im = Image.open(src).convert('RGB'); parts = [im.crop((0, y, im.width, min(im.height, y + H))) for y in range(a * H, min(im.height, (a + n) * H), H)]
c = Image.new('RGB', (sum(p.width for p in parts) + 20 * (len(parts) - 1), H), (150, 150, 150)); x = 0
for p in parts: c.paste(p, (x, 0)); x += p.width + 20
k = min(1, 2000 / max(c.size)); c.resize((int(c.width * k), int(c.height * k)), Image.LANCZOS).save(out); print(im.size, len(parts))
