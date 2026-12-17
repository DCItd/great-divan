import sys,asyncio,json
from playwright.async_api import async_playwright
# usage: shot.py out.png WxH [mobile] [js-steps...]   each step: "wait:ms" | "click:selector" | "eval:js" | "shot:file"
async def main():
    out=sys.argv[1]; W,H=map(int,sys.argv[2].split('x')); mob='mobile' in sys.argv; steps=[a for a in sys.argv[3:] if a!='mobile']
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=2 if mob else 1,has_touch=mob,is_mobile=mob)
        pg=await ctx.new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type in('error','warning') else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR: '+str(e)))
        await pg.goto('http://localhost:8765/'+(steps.pop(0)[4:] if steps and steps[0].startswith('url:') else ''))
        for s in steps:
            k,_,v=s.partition(':')
            if k=='wait': await pg.wait_for_timeout(int(v))
            elif k=='click': await pg.click(v,timeout=5000)
            elif k=='tap': await pg.tap(v,timeout=5000)
            elif k=='eval': print('eval>',json.dumps(await pg.evaluate(v))[:1500])
            elif k=='shot': await pg.screenshot(path=v)
        await pg.screenshot(path=out)
        print('errors:',errs[:12])
        await b.close()
asyncio.run(main())
