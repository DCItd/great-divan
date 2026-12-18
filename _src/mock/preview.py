#!/usr/bin/env python3
"""Local look at the mockup artboards: plain-HTML copy of each, screenshot, contact sheets. Reports overflow."""
import re, os, sys, json, glob
from playwright.sync_api import sync_playwright
from PIL import Image
R='/home/claude/gd/mock'; OUT=R+'/shots'; os.makedirs(OUT,exist_ok=True)
PROJ=os.environ.get('PROJ','project'); gen=open(R+'/kit.py').read(); A=dict(re.findall(r"'(\w+)':'([0-9a-f]{32})'",gen)); A2=dict(re.findall(r"'(\w+)':'([0-9a-f]{32})'",open(R+'/gen2.py').read()))
loc={v:('file://'+R+'/assets/board.jpg' if k=='board' else f'file:///home/claude/gd/site/img/p/{k}.svg') for d in (A,A2) for k,v in d.items()}
FONT="<style>@font-face{font-family:Bangers;src:url(file:///home/claude/gd/site/fonts/bangers.woff2)}"+("" if os.environ.get('FALLBACK') else "@font-face{font-family:'Source Sans 3';font-weight:200 900;src:url(file:///home/claude/gd/site/fonts/sourcesans3.woff2)}")+"</style>"
order=json.load(open(R+'/'+PROJ+'/canvas.json'))['order']
JS='''()=>{const root=document.querySelector('x-dc > div');const mid=root.children[1];const out=[];
const rb=mid.getBoundingClientRect();let maxb=0;for(const c of mid.children){const r=c.getBoundingClientRect();maxb=Math.max(maxb,r.bottom)}
out.push('content bottom '+Math.round(maxb)+' / limit '+Math.round(rb.bottom)+' (spare '+Math.round(rb.bottom-maxb)+')');
for(const e of root.querySelectorAll('*')){if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=='visible')out.push('clip-x '+e.tagName+' '+e.textContent.slice(0,30));
 const r=e.getBoundingClientRect();if(r.right>390.5||r.left<-0.5)out.push('outside-x '+e.tagName+' '+Math.round(r.left)+'-'+Math.round(r.right)+' '+e.textContent.slice(0,30))}
return out}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    for f in order:
        s=open(f'{R}/{PROJ}/{f}').read()
        s=re.sub(r'<script src="./support.js"></script>',FONT,s); s=re.sub(r'<link href="https://fonts[^>]+>','',s)
        s=re.sub(r'/_blob/([0-9a-f]{32})',lambda m:loc[m.group(1)],s)
        if os.environ.get('FALLBACK'): s=s.replace("'Source Sans 3', ",'')
        t=f'{OUT}/{f}.html'; open(t,'w').write(s); pg.goto('file://'+t); pg.wait_for_timeout(350)
        pg.screenshot(path=f'{OUT}/{f[:-8]}.png'); print(f[:-8],'|',' ; '.join(pg.evaluate(JS)))
    b.close()
for n in range(0,len(order),5):
    part=order[n:n+5]
    ims=[Image.open(f'{OUT}/{f[:-8]}.png').resize((390,844),Image.LANCZOS) for f in part]
    sh=Image.new('RGB',(390*5+16*4,844),'#888')
    for i,im in enumerate(ims): sh.paste(im,(i*406,0))
    sh.save(f'{OUT}/{PROJ}_sheet{n//5+1}.png')
