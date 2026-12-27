# A photo-like picture of a barcode, for the tests on the simulated phone
import sys
from PIL import Image, ImageDraw, ImageFilter
code, out = sys.argv[1], sys.argv[2]
L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011']; G = [''.join('1' if c == '0' else '0' for c in x)[::-1] for x in L]; R = [''.join('1' if c == '0' else '0' for c in x) for x in L]
P = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'][int(code[0])]
bits = '101' + ''.join((L if p == 'L' else G)[int(c)] for p, c in zip(P, code[1:7])) + '01010' + ''.join(R[int(c)] for c in code[7:]) + '101'
im = Image.new('RGB', (1600, 1200), (196, 170, 140)); d = ImageDraw.Draw(im); d.rectangle((330, 330, 1270, 850), fill=(250, 250, 248))
for i, b in enumerate(bits):
    if b == '1': d.rectangle((420 + i * 8, 390, 420 + i * 8 + 7, 780), fill=(15, 15, 18))
im.rotate(4, fillcolor=(196, 170, 140), resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.2)).save(out, quality=88)
