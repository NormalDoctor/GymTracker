# Puts pictures side by side for a look. Usage: sheet.py out.png width file...
import sys
from PIL import Image
out, w, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
ims = [Image.open(f).convert('RGB') for f in files]; ims = [m.resize((w, round(m.height * w / m.width))) for m in ims]
s = Image.new('RGB', (sum(m.width + 8 for m in ims), max(m.height for m in ims)), (200, 0, 200)); x = 0
for m in ims: s.paste(m, (x, 0)); x += m.width + 8
s.save(out)
