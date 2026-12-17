import asyncio,json
from playwright.async_api import async_playwright
JS="""async()=>{const g=__gd,out={},wait=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),until=async(f,ms)=>{const t=Date.now();while(!f()&&Date.now()-t<(ms||8000))await wait(40);return !!f()};
 g.go('explore');await wait(150);for(const m of ['e4','e5','Nf3','Nc6','Bc4']){const v=g.G.moves({verbose:true}).find(x=>x.san===m);g.Board.h.move({from:v.from,to:v.to})}await wait(100);
 // open My web from the toolbar, save
 const btn=[...document.querySelectorAll('#acts button')].find(b=>b.textContent.includes('My web'));out.toolbar=[...document.querySelectorAll('#acts button')].map(b=>b.textContent.trim());btn.click();await wait(150);
 out.title=$('#sttl').textContent;$('#wname').value='My Italian';$('[data-a=save]').click();await wait(150);out.saved=g.Web.list.map(e=>[e.name,e.moves.join(' '),e.s]);
 // second line that shares a trunk, saved as new
 $('#sclose').click();g.G.undo();g.Board.render();{const v=g.G.moves({verbose:true}).find(x=>x.san==='Bb5');g.Board.h.move({from:v.from,to:v.to})}await wait(100);g.UI.web();await wait(100);
 out.hasUpdate=!!$('[data-a=update]');$('#wname').value='My Spanish';$('[data-a=save]').click();await wait(150);out.count=g.Web.list.length;out.tree=document.querySelectorAll('.webv .wn').length;out.leafNames=[...document.querySelectorAll('.webv text')].map(t=>t.textContent).filter(t=>t.startsWith('My'));
 // change: play one more move, update the current one
 $('#sclose').click();{const v=g.G.moves({verbose:true}).find(x=>x.san==='a6');g.Board.h.move({from:v.from,to:v.to})}await wait(80);g.UI.web();await wait(80);$('[data-a=update]').click();await wait(120);out.afterUpdate=g.Web.list.map(e=>[e.name,e.moves.length]);
 // rename
 let li=[...document.querySelectorAll('.wl')].find(l=>l.textContent.includes('My Italian'));li.querySelector('[data-a=rename]').click();await wait(60);li.querySelector('.wren').value='Giuoco';li.querySelector('[data-a=rename-ok]').click();await wait(120);out.renamed=g.Web.list.map(e=>e.name);
 // go back to it (open), from a different place
 g.go('hub',{k:'end'});await wait(100);g.UI.web();await wait(100);out.hubNoMoves=!!document.querySelector('[data-a=map]');
 li=[...document.querySelectorAll('.wl')].find(l=>l.textContent.includes('Giuoco'));li.querySelector('[data-a=open]').click();await wait(200);out.opened=[g.M===g.Modes.explore,g.G.history().join(' '),g.Web.cur===g.Web.list.find(e=>e.name==='Giuoco').id];
 // tap a move in the web picture
 g.UI.web();await wait(100);const wn=[...document.querySelectorAll('.webv .wn')].find(n=>n.textContent==='Nf3');wn.dispatchEvent(new MouseEvent('click',{bubbles:true}));await wait(200);out.treeJump=g.G.history().join(' ');
 // share link and reopen it as a stranger would
 const e=g.Web.list.find(x=>x.name==='My Spanish');out.link=g.Web.link(e);const h=out.link.slice(out.link.indexOf('#'));out.hashOk=g.UI.hash(h);await wait(250);out.afterHash=[g.G.history().join(' '),$('#wname')&&$('#wname').value,g.Web.list.length];
 $('[data-a=save]').click();await wait(120);out.afterHashSave=g.Web.list.length;
 // practise my own line
 g.speed(30);const it=g.Web.list.find(x=>x.name==='Giuoco');g.go('lesson',{custom:it,quiet:true});await wait(100);out.drillHead=$('#bttl').textContent;const t0=Date.now();let wrongOk=null;
 while(g.M.phase!=='done'&&Date.now()-t0<8000){if(g.M.phase==='play'&&!g.Board.locked){const w=g.M.want();if(wrongOk===null){const bad=g.G.moves({verbose:true}).find(m=>m.san!==w.san);const n=g.G.history().length;g.Board.h.move({from:bad.from,to:bad.to});wrongOk=g.G.history().length===n}g.Board.h.move({from:w.from,to:w.to,promotion:w.promotion})}await wait(5)}
 out.drill=[g.M.phase,wrongOk,$('#ctitle').textContent,g.Web.get(it.id).ok,Object.keys(g.ST.done.o).length];
 // delete needs two taps
 g.UI.web();await wait(100);li=[...document.querySelectorAll('.wl')].find(l=>l.textContent.includes('Giuoco'));const d=li.querySelector('[data-a=del]');d.click();await wait(60);out.armed=[d.textContent,g.Web.list.length];d.click();await wait(150);out.afterDelete=g.Web.list.map(e=>e.name);
 out.stored=JSON.parse(localStorage.getItem('gd-web')).length;
 // bad links are refused
 out.bad=[g.UI.hash('#web=x~e4_Ke2_zz'),g.UI.hash('#web=onlyname')];
 // add-ons list and counters
 g.UI.addons();await wait(1500);out.addons=document.querySelectorAll('#sbody .item').length;out.usage=g.ST.use;out.lst=$('#lst').textContent;
 // weak-move arrows are dashed
 g.go('explore');await until(()=>g.Modes.explore.top,9000);g.Board.arrows([{from:'a2',to:'a4',kind:'r',label:'31%'},{from:'e2',to:'e4',kind:'g',label:'53%'}]);out.dashed=[...document.querySelectorAll('#arrows g.a')].map(a=>!!a.querySelector('line[stroke-dasharray]'));
 return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':390,'height':664},device_scale_factor=2,has_touch=True,is_mobile=True)
        pg=await ctx.new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type=='error' and 'ERR_' not in m.text and 'lichess' not in m.text.lower() else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR: '+str(e)))
        reqs=[]
        pg.on('request',lambda r: reqs.append(r.url.split('/')[-1].split('?')[0]))
        await pg.goto('http://localhost:8765/?test'); await pg.wait_for_function('window.__gd&&__gd.DATA'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_function('window.__gd&&__gd.DATA')
        await pg.wait_for_timeout(2500)
        print('story-page requests include engine?', any('stockfish' in r for r in reqs), '| vocab sprite?', any('vocab.mp3' in r for r in reqs), '| count', len(reqs))
        r=await pg.evaluate(JS)
        for k,v in r.items(): print(k,':',json.dumps(v,ensure_ascii=False)[:260])
        await pg.evaluate("()=>{__gd.go('explore');['e4','e5','Nf3'].forEach(m=>{const v=__gd.G.moves({verbose:true}).find(x=>x.san===m);__gd.Board.h.move({from:v.from,to:v.to})});__gd.UI.web()}"); await pg.wait_for_timeout(700); await pg.screenshot(path='/tmp/w1.png')
        await pg.evaluate("()=>{document.querySelector('#sclose').click()}"); await pg.wait_for_timeout(2500); await pg.screenshot(path='/tmp/w2.png')
        await pg.evaluate("()=>__gd.UI.addons()"); await pg.wait_for_timeout(600); await pg.screenshot(path='/tmp/w3.png')
        print('errors',errs[:8]); await b.close()
asyncio.run(main())
