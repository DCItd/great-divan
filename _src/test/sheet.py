#!/usr/bin/env python3
"""Paste /tmp/look_0..N-1.png into rows: sheet.py OUT_PREFIX N PER_ROW WIDTH_EACH -> OUT_PREFIX_0.png, _1.png ..."""
import sys
from PIL import Image
out,n,per,we=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
ims=[Image.open(f'/tmp/look_{i}.png') for i in range(n)]
ims=[im.resize((we,int(im.height*we/im.width)),Image.LANCZOS) for im in ims]
for r in range(0,n,per):
    row=ims[r:r+per]; sh=Image.new('RGB',(per*(we+6),max(i.height for i in row)),'#777')
    for k,im in enumerate(row): sh.paste(im,(k*(we+6),0))
    sh.save(f'{out}_{r//per}.png'); print(f'{out}_{r//per}.png',sh.size)
