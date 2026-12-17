import sys,asyncio,json,time
from playwright.async_api import async_playwright
WHAT=sys.argv[1] if len(sys.argv)>1 else 'opl'
JS_OPEN="""async()=>{const g=__gd,out=[],wait=ms=>new Promise(r=>setTimeout(r,ms));g.speed(40);
 for(const id in g.DATA.openings.items){g.go('lesson',{id,quiet:true});let n=0,wrongOk=null;const t0=Date.now();
  while(g.M.phase!=='done'&&Date.now()-t0<15000){if(g.M.phase==='play'&&!g.Board.locked){const w=g.M.want();if(!w){out.push([id,'no-want',g.M.i]);break}
    if(wrongOk===null){const bad=g.G.moves({verbose:true}).find(m=>m.san!==w.san);const h=g.G.history().length;g.Board.h.move({from:bad.from,to:bad.to,promotion:bad.promotion});wrongOk=g.G.history().length===h}
    g.Board.h.move({from:w.from,to:w.to,promotion:w.promotion});n++}await wait(5)}
  if(g.M.phase!=='done')out.push([id,'stuck',g.M.i,g.G.history().join(' ')]);else if(!wrongOk)out.push([id,'wrong-move-accepted']);else if(!g.ST.deck[id])out.push([id,'no-deck'])}
 return {bad:out,done:Object.keys(g.ST.done.o).length}}"""
JS_PLAN="""async()=>{const g=__gd,out=[],wait=ms=>new Promise(r=>setTimeout(r,ms));g.speed(40);
 for(const id in g.DATA.plans.items){g.go('plan',{id,quiet:true});const t0=Date.now();let wrongOk=null;
  while(g.M.phase!=='done'&&Date.now()-t0<15000){if(g.M.phase==='play'&&!g.Board.locked){const w=g.M.want();if(!w){out.push([id,'no-want',g.M.i]);break}
    if(wrongOk===null){const acc=(g.M.it.accept||[]).map(s=>s.replace(/[+#]/g,''));const bad=g.G.moves({verbose:true}).find(m=>m.san!==w.san&&!acc.includes(m.san.replace(/[+#]/g,''))&&!m.san.includes('#'));if(bad){const h=g.G.history().length;g.Board.h.move({from:bad.from,to:bad.to,promotion:bad.promotion});wrongOk=g.G.history().length===h}else wrongOk=true}
    g.Board.h.move({from:w.from,to:w.to,promotion:w.promotion})}await wait(5)}
  if(g.M.phase!=='done')out.push([id,'stuck',g.M.i,g.G.fen()]);else if(!wrongOk)out.push([id,'wrong-accepted'])}
 return {bad:out,done:Object.keys(g.ST.done.p).length}}"""
JS_END="""async(ids)=>{const g=__gd,out={},wait=ms=>new Promise(r=>setTimeout(r,ms));g.speed(8);
 for(const id of ids){g.go('ending',{id,quiet:true});const t0=Date.now();let n=0;
  while(g.M.phase==='play'&&n<70&&Date.now()-t0<150000){if(!g.Board.locked&&g.G.turn()===g.M.it.s){const fen=g.G.fen(),r=await g.Engine.run(fen,{ms:500,depth:22,group:'t',pri:5});if(g.M.phase!=='play')break;if(fen!==g.G.fen()||g.Board.locked)continue;if(!r||!r[0]){await wait(50);continue}g.Board.h.move(g.mvU(r[0].uci));n++}await wait(20)}
  out[id]=[g.M.phase,n,g.M.slips,document.querySelector('#ctitle').textContent]}
 return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1280,'height':800}); errs=[]
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR: '+str(e)))
        await pg.goto('http://localhost:8765/?test'); await pg.wait_for_function('window.__gd&&__gd.DATA'); await pg.evaluate("localStorage.clear()")
        await pg.reload(); await pg.wait_for_function('window.__gd&&__gd.DATA')
        await pg.evaluate("()=>{document.body.classList.add('calm')}")
        if 'o' in WHAT: print('OPENINGS',json.dumps(await pg.evaluate(JS_OPEN)),flush=True)
        if 'p' in WHAT: print('PLANS',json.dumps(await pg.evaluate(JS_PLAN)),flush=True)
        if 'e' in WHAT:
            ids=await pg.evaluate("Object.keys(__gd.DATA.endings.items)")
            if len(sys.argv)>2: ids=sys.argv[2].split(',')
            for i in range(0,len(ids),6):
                r=await pg.evaluate(JS_END,ids[i:i+6]); print('END',json.dumps(r),flush=True)
        print('errors',errs[:10])
        await b.close()
asyncio.run(main())
