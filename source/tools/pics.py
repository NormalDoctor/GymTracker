# Puts pictures side by side. Usage: pics.py out.png height a.png b.png ...
import sys
from PIL import Image
out, h, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
ims = [Image.open(f).convert('RGB') for f in files]; ims = [i.resize((round(i.width * h / i.height), h), Image.LANCZOS) for i in ims]
s = Image.new('RGB', (sum(i.width + 12 for i in ims) - 12, h), '#888'); x = 0
for i in ims: s.paste(i, (x, 0)); x += i.width + 12
s.save(out)
