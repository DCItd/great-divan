#!/usr/bin/env python3
"""Every lesson through the REAL path a learner takes: story card, Watch demo, then play it.
Catches lessons that die or stall mid run. Usage: soak.py [opl] [chrome|webkit-like flags]
Env: AUDIO=dead makes the spoken-word sprite never arrive; ENGINE=dead blocks the engine files."""
import sys, os, asyncio, json
from playwright.async_api import async_playwright
WHAT=sys.argv[1] if len(sys.argv)>1 else 'op'
VW=int(os.environ.get('VW','390')); VH=int(os.environ.get('VH','844'))
HOOK="""()=>{window.__errs=[];addEventListener('unhandledrejection',e=>__errs.push('REJ '+(e.reason&&e.reason.stack||e.reason)));addEventListener('error',e=>__errs.push('ERR '+e.message+' @'+e.lineno))}"""
JS="""async(kind)=>{const g=__gd,out=[],wait=ms=>new Promise(r=>setTimeout(r,ms));g.speed(30);
 const items=kind==='o'?g.DATA.openings.items:g.DATA.plans.items,mode=kind==='o'?'lesson':'plan';let n=0;
 for(const id in items){if(n>=(window.__limit||999))break;const e0=__errs.length;g.go(mode,{id});const t0=Date.now();let sawWatch=false,carded=false;
  while(g.M.phase!=='done'&&Date.now()-t0<25000){
   if(g.Story.fin){carded=true;const b=[...document.querySelectorAll('.card button')].map(x=>x.dataset.k);g.Story.fin(b.includes('watch')?'watch':b[0])}
   if(g.M.phase==='watch'||g.M.phase==='demo')sawWatch=true;
   if(g.M.phase==='play'&&!g.Board.locked){const w=g.M.want();if(!w){out.push([id,'no-want']);break}g.Board.h.move({from:w.from,to:w.to,promotion:w.promotion})}
   await wait(8)}
  if(g.M.phase!=='done')out.push([id,'STUCK in '+g.M.phase,g.G.history().slice(-3).join(' ')]);
  else if(!carded)out.push([id,'no story card']);
  if(__errs.length>e0)out.push([id,__errs.slice(e0).join(' | ').slice(0,300)]);n++}
 return {n,bad:out}}"""
JS_E="""async()=>{const g=__gd,out=[],wait=ms=>new Promise(r=>setTimeout(r,ms));g.speed(30);let n=0;
 for(const id in g.DATA.endings.items){if(n>=(window.__limit||999))break;const e0=__errs.length;g.go('ending',{id});const t0=Date.now();let moved=false,h0=0,why='';
  while(Date.now()-t0<45000){
   if(g.Story.fin){g.Story.fin('watch')}
   if(g.M.phase==='done'||g.M.phase==='lost'){why='ended';break}
   if(g.M.phase==='play'&&!g.Board.locked&&g.G.turn()===g.M.it.s){if(moved){why='reply came';break}const ms=g.G.moves({verbose:true});h0=g.G.history().length;g.Board.h.move({from:ms[0].from,to:ms[0].to,promotion:ms[0].promotion});moved=true}
   await wait(15)}
  if(!why)out.push([id,'STUCK in '+g.M.phase+(moved?' after my move':' before my move'),document.querySelector('#ctitle').textContent]);
  if(__errs.length>e0)out.push([id,__errs.slice(e0).join(' | ').slice(0,300)]);n++}
 return {n,bad:out}}"""
JS_G="""async()=>{const g=__gd,out=[],wait=ms=>new Promise(r=>setTimeout(r,ms));g.speed(30);
 g.Modes.play.cfg.vs='cpu';g.Modes.play.cfg.colour='w';g.Modes.play.cfg.level=3;g.Modes.play.cfg.clock=0;g.go('play',{});
 for(const mv of ['e4','Nf3','Bc4']){const t0=Date.now(),h=g.G.history().length;const m=g.G.moves({verbose:true}).find(x=>x.san===mv)||g.G.moves({verbose:true})[0];g.Board.h.move({from:m.from,to:m.to});
  while(g.G.history().length<h+2&&Date.now()-t0<20000)await wait(20);if(g.G.history().length<h+2){out.push(['play','STUCK waiting for the computer',g.G.history().join(' ')]);break}}
 return {n:1,bad:out,moves:g.G.history().join(' ')}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':VW,'height':VH},has_touch=VW<700,is_mobile=VW<700,device_scale_factor=2 if VW<700 else 1)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGEERROR: '+str(e)[:200]))
        if os.environ.get('AUDIO')=='dead': await pg.route('**/vocab.mp3*',lambda r: None)   # request hangs forever
        if os.environ.get('AUDIO')=='fail': await pg.route('**/*.mp3*',lambda r: r.abort())
        if os.environ.get('ENGINE')=='dead': await pg.route('**/sf/*',lambda r: None)
        if os.environ.get('ENGINE')=='fail': await pg.route('**/sf/*.wasm',lambda r: r.abort())
        await pg.add_init_script(HOOK.strip()[4:-1] if False else "window.__errs=[];addEventListener('unhandledrejection',e=>__errs.push('REJ '+(e.reason&&e.reason.stack||e.reason)));addEventListener('error',e=>__errs.push('ERR '+e.message+' @'+e.lineno));")
        await pg.goto('http://localhost:8765/?test'); await pg.wait_for_function('window.__gd&&__gd.DATA')
        await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_function('window.__gd&&__gd.DATA')
        await pg.mouse.click(5,5)
        await pg.evaluate('window.__limit='+os.environ.get('LIMIT','999'))
        for k in WHAT:
            r=await (pg.evaluate(JS_E) if k=='e' else pg.evaluate(JS_G) if k=='g' else pg.evaluate(JS,k)); print({'o':'OPENINGS','p':'PLANS','e':'ENDINGS','g':'GAME'}[k],r['n'],'run;',len(r['bad']),'bad',r.get('moves',''),flush=True)
            for x in r['bad'][:25]: print('  ',x)
        print('pageerrors',errs[:6])
        await b.close()
asyncio.run(main())
