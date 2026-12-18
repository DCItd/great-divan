#!/usr/bin/env python3
"""Screenshots of chosen screens at a chosen size, pasted side by side. Usage: look.py OUT.png WxH 'js1' 'js2' ...
Each js is evaluated after the app is ready; prefix 'wait:1200|' to pause first. Story cards are left open."""
import sys, asyncio
from playwright.async_api import async_playwright
from PIL import Image
OUT=sys.argv[1]; W,H=map(int,sys.argv[2].split('x')); STEPS=sys.argv[3:]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=W<700,is_mobile=W<700)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:160]))
        await pg.goto('http://localhost:8765/?test'); await pg.wait_for_function('window.__gd&&__gd.DATA'); await pg.mouse.click(4,4)
        shots=[]
        for i,s in enumerate(STEPS):
            ms=900
            if s.startswith('wait:'): a,s=s.split('|',1); ms=int(a[5:])
            await pg.evaluate(s); await pg.wait_for_timeout(ms); f=f'/tmp/look_{i}.png'; await pg.screenshot(path=f); shots.append(f)
        await b.close()
        ims=[Image.open(f) for f in shots]; sc=min(1.0,1900/(len(ims)*ims[0].width+8*(len(ims)-1)))
        ims=[im.resize((int(im.width*sc),int(im.height*sc)),Image.LANCZOS) for im in ims]
        sh=Image.new('RGB',(sum(i.width for i in ims)+8*(len(ims)-1),ims[0].height),'#777'); x=0
        for im in ims: sh.paste(im,(x,0)); x+=im.width+8
        sh.save(OUT); print('saved',OUT,sh.size,'errors',errs[:3])
asyncio.run(main())
