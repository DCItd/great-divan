#!/usr/bin/env python3
"""The ten add-ons, one by one, at phone size. Lichess is replaced by a recorded-style answer so My Leaks can be checked."""
import sys, os, json, asyncio
from playwright.async_api import async_playwright
VW=int(os.environ.get('VW','390')); VH=int(os.environ.get('VH','844')); BASE='http://localhost:8765/'
ok_all=True
def check(name,cond,extra=''):
    global ok_all; ok_all=ok_all and bool(cond); print(('PASS ' if cond else 'FAIL ')+name,str(extra)[:200],flush=True)
def fixture():
    out=[]; t=1797000000000
    def g(i,white,moves,winner,name,rating):
        me={'user':{'name':'tester','id':'tester'},'rating':rating}; op={'user':{'name':'opp%d'%i,'id':'opp%d'%i},'rating':1500}
        d={'id':'g%d'%i,'rated':True,'variant':'standard','speed':'rapid','perf':'rapid','createdAt':t+i*86400000,'players':{'white':me if white else op,'black':op if white else me},'opening':{'eco':'C50','name':name,'ply':6},'moves':moves}
        if winner: d['winner']=winner
        return json.dumps(d)
    ital='e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 d6 Bg5 h6 Bh4 g5 Bg3 Bg4'
    lond='d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O'
    for i in range(9): out.append(g(i,True,ital,'black' if i<7 else 'white','Italian Game: Giuoco Pianissimo',1440+i*3))
    for i in range(4): out.append(g(10+i,True,'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+','white' if i<3 else 'black','Italian Game: Classical Variation',1460+i*3))
    for i in range(11): out.append(g(20+i,True,lond,'white' if i<8 else 'black','London System',1470+i*4))
    return '\n'.join(out)+'\n'
async def ready(pg):
    await pg.wait_for_function('window.__gd&&__gd.DATA',timeout=30000)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':VW,'height':VH},has_touch=VW<700,is_mobile=VW<700,device_scale_factor=2 if VW<700 else 1)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)[:220]))
        await pg.add_init_script("window.__errs=[];addEventListener('unhandledrejection',e=>__errs.push('REJ '+(e.reason&&e.reason.stack||e.reason)));")
        await pg.route('https://lichess.org/api/games/user/**',lambda r: r.fulfill(status=200,content_type='application/x-ndjson',body=fixture(),headers={'access-control-allow-origin':'*'}))
        await pg.goto(BASE+'?test'); await ready(pg); await pg.evaluate("localStorage.clear()"); await pg.reload(); await ready(pg); await pg.mouse.click(5,5)
        ev=pg.evaluate; W=pg.wait_for_function
        # the Story page tiles and the add-ons list
        check('story page shows twelve new tiles',await ev("document.querySelectorAll('#newad .adt').length")==12)
        await ev("__gd.UI.addons()"); await pg.wait_for_timeout(300)
        check('add-ons list has every add-on',await ev("document.querySelectorAll('#sbody .item').length")>=27,await ev("document.querySelectorAll('#sbody .item').length"))
        # 1 Cool Head
        await ev("__gd.go('explore')"); await pg.wait_for_timeout(400); await ev("__gd.Cool.slip();__gd.Cool.slip()")
        await W("document.querySelector('#sheet.on')&&document.querySelector('#sttl').textContent==='Cool Head'",timeout=8000)
        await pg.wait_for_timeout(1300); n1=await ev("document.querySelector('#cnum').textContent"); await ev("document.querySelector('#cfeel .chip').click()")
        check('Cool Head opens after two slips and counts down',n1 in ('3','2','1') and await ev("__gd.Cool.on"),n1)
        await ev("document.querySelector('#sbody [data-x]').click()"); await pg.wait_for_timeout(300)
        check('Cool Head closes, timer off, feeling kept',not await ev("__gd.Cool.on") and await ev("(__gd.ST.cool||[]).length")==1)
        # 2 Describe the Board
        await ev("__gd.Describe.open()"); await pg.wait_for_timeout(300); t=await ev("document.querySelector('#dtxt').textContent")
        check('Describe reads the whole position','king e1' in t and 'Black:' in t and 'Material is level' in t,t[:70])
        await ev("document.querySelector('#sbody [data-q=queen]').click()"); t=await ev("document.querySelector('#dtxt').textContent"); check('Describe answers where the queen is','d1' in t,t)
        await ev("document.querySelector('#sbody [data-w=thr]').click()"); t=await ev("document.querySelector('#dtxt').textContent"); check('Describe lists threats','Nothing of yours is hanging' in t,t)
        await ev("__gd.Sheet&&0;document.querySelector('#sclose').click()")
        # 3 Table Mode
        await ev("__gd.go('table',{id:'italian'})"); await pg.wait_for_timeout(300)
        t0=await ev("document.querySelector('#big').textContent"); await ev("document.querySelectorAll('#acts button')[2].click()"); t1=await ev("document.querySelector('#big b').textContent")
        await ev("document.querySelectorAll('#acts button')[2].click();document.querySelectorAll('#acts button')[2].click()"); t3=await ev("document.querySelector('#big b').textContent"); await ev("document.querySelectorAll('#acts button')[0].click()"); t2=await ev("document.querySelector('#big b').textContent")
        check('Table Mode steps through the line in big type','Set up the board' in t0 and t1=='Pawn to e4' and t3=='Knight to f3' and t2=='Pawn to e5',[t1,t3,t2])
        await ev("document.querySelectorAll('#acts button')[4].click()"); await pg.wait_for_timeout(300); check('Table Mode hands back to the lesson',await ev("__gd.M===__gd.Modes.lesson&&document.querySelector('#big').hidden"))
        # 4 The Champions' Table
        bad=await ev("""()=>{const out=[];for(const g of __gd.GAMES){const c=new Chess(),ms=g.m.split(' ');for(let i=0;i<ms.length;i++){if(!c.move(ms[i])){out.push(g.id+' ply '+i+' '+ms[i]);break}}if(!out.length&&['immortal','opera','evergreen'].includes(g.id)&&!c.in_checkmate())out.push(g.id+' does not end in mate')}return out}""")
        check('every champion game replays legally to its finish',not bad,bad)
        await ev("__gd.speed(25);__gd.go('guess',{id:'opera'})"); await W("!!__gd.Story.fin",timeout=8000); await ev("__gd.Story.fin('go')")
        res=await ev("""async()=>{const g=__gd,wait=ms=>new Promise(r=>setTimeout(r,ms)),t0=Date.now();let wrong=false;while(g.M.phase!=='done'&&Date.now()-t0<40000){if(g.M.phase==='play'&&!g.Board.locked){const w=g.M.want();if(!wrong){wrong=true;const o=g.G.moves({verbose:true}).find(m=>m.san!==w.san);g.Board.h.move({from:o.from,to:o.to,promotion:o.promotion})}else g.Board.h.move({from:w.from,to:w.to,promotion:w.promotion})}await wait(10)}return [g.M.phase,g.M.hit,g.M.tot,g.ST.champ&&g.ST.champ.opera,g.G.in_checkmate()]}""")
        check('Champions game plays to mate and scores the guesses',res[0]=='done' and res[4] and res[2]==12 and 10.5<=res[1]<=11.5,res)
        # 5 Pocket Cards
        await ev("__gd.speed(1);window.print=()=>{window.__printed=(window.__printed||0)+1};__gd.Cards.open()"); await pg.wait_for_timeout(300)
        n=await ev("document.querySelectorAll('#pcprev .pcard').length"); await ev("document.querySelector('#sbody [data-x=print]').click()"); await pg.wait_for_timeout(500)
        check('Pocket Cards preview and print sheet',n==2 and await ev("window.__printed")==1 and await ev("document.querySelectorAll('#print .pcard').length")>=6 and await ev("document.querySelectorAll('#print .dia image').length")>100,n)
        await ev("document.querySelector('#sclose').click()")
        # 6 Blindfold Ladder: climb all eight steps with right answers
        await ev("__gd.speed(30);__gd.go('blind',{step:1})")
        r=await ev("""async()=>{const g=__gd,wait=ms=>new Promise(r=>setTimeout(r,ms)),t0=Date.now(),seen={};while(g.ST.blind.step<=8&&Date.now()-t0<110000){const M=g.M,q=M.q;if(q){seen[g.ST.blind.step]=q.type;if(q.type==='yn')M.answer(q.yes);else if(q.type==='tap'&&!g.Board.locked)M.tap(q.ok[0]);else if(q.type==='play'&&!g.Board.locked){const w=strip(q.it.m[q.i]),m=g.G.moves({verbose:true}).find(x=>x.san.replace(/[+#!?]/g,'')===w);g.Board.h.move({from:m.from,to:m.to,promotion:m.promotion})}}await wait(12)}return [g.ST.blind.step,seen]}""".replace("strip(q.it.m[q.i])","q.it.m[q.i].replace(/[+#!?]/g,'')"))
        check('Blindfold Ladder climbs all eight steps',r[0]==9 and r[1].get('1')=='yn' and r[1].get('2')=='tap' and r[1].get('4')=='tap' and r[1].get('8')=='play',r)
        # 7 Memory Palace
        await ev("__gd.speed(1);__gd.Palace.open()"); await pg.wait_for_timeout(300); rooms=await ev("document.querySelectorAll('#sbody .proom').length")
        await ev("document.querySelector('#sbody .proom').click()"); await pg.wait_for_timeout(300); pics=await ev("document.querySelectorAll('#sbody .ppic .mn').length")
        await ev("document.querySelector('#sbody [data-x=walk]').click()"); await pg.wait_for_timeout(300); await ev("document.querySelector('#sbody .pans .item').click()"); await pg.wait_for_timeout(200)
        check('Memory Palace: twenty rooms, pictures inside, a walk question',rooms==20 and pics==4 and await ev("!document.querySelector('#pres').hidden") and await ev("__gd.ST.pal.n")==1,[rooms,pics])
        await ev("document.querySelector('#sclose').click()")
        # 8 My Leaks
        await ev("__gd.Leaks.open()"); await pg.wait_for_timeout(200); await pg.fill('#lku','tester'); await ev("document.querySelector('#sbody [data-x=go]').click()")
        await W("document.querySelector('#lkout .lbar')",timeout=15000); t=await ev("document.querySelector('#lkout').textContent")
        check('My Leaks finds the losing move and the strongest opening','Italian Game, move 4: you play d3, you do better with c3' in t and 'lost 7 of 9' in t and 'London System as White' in t and 'four weeks' in t,t[:150])
        await ev("document.querySelector('#lkout [data-d]').click()"); await pg.wait_for_timeout(1200)
        check('Drill opens the map at the leak position',await ev("__gd.M===__gd.Modes.explore&&__gd.G.history().join(' ')")=='e4 e5 Nf3 Nc6 Bc4 Bc5',await ev("document.querySelector('#cmsg').textContent"))
        # 9 The Regulars
        await ev("__gd.Regulars.open()"); await pg.wait_for_timeout(300); n=await ev("document.querySelectorAll('#sbody .regc').length"); await ev("__gd.Modes.play.cfg.colour='w';document.querySelector('#sbody [data-r=gambler]').click()"); await pg.wait_for_timeout(500)
        await ev("__gd.Board.h.move({from:'e2',to:'e4'})"); await W("__gd.G.history().length>=2",timeout=25000)
        check('The Regulars: three characters, and one answers a move',n==3 and await ev("__gd.Modes.play.reg.k")=='gambler' and await ev("__gd.Regulars.src")=='engine',await ev("__gd.G.history().join(' ')+' | '+document.querySelector('#bttl').textContent+' | '+document.querySelector('#bsub').textContent"))
        # 10 A Friend at the Table: two phones passing links
        await ev("__gd.Table.open()"); await pg.wait_for_timeout(300); await ev("document.querySelector('#sbody [data-n=w]').click()"); await pg.wait_for_timeout(400)
        await ev("__gd.Board.h.move({from:'e2',to:'e4'})"); ph=await ev("__gd.M.phase"); link=await ev("__gd.Table.link(__gd.M.t)")
        ctx2=await b.new_context(viewport={'width':VW,'height':VH}); pg2=await ctx2.new_page(); pg2.on('pageerror',lambda e: errs.append('B: '+str(e)[:200]))
        await pg2.goto(link.replace('#','?test#')); await ready(pg2); await pg2.wait_for_function("__gd.M===__gd.Modes.friend",timeout=10000)
        st2=await pg2.evaluate("[__gd.M.phase,__gd.M.t.me,__gd.G.history().join(' ')]"); await pg2.evaluate("__gd.Board.h.move({from:'e7',to:'e5'})"); link2=await pg2.evaluate("__gd.Table.link(__gd.M.t)")
        await ev("location.hash='"+link2.split('#')[1]+"'"); await pg.wait_for_timeout(700); st1=await ev("[__gd.M.phase,__gd.G.history().join(' ')]")
        await ev("location.hash='"+link.split('#')[1]+"'"); await pg.wait_for_timeout(500); st3=await ev("__gd.G.history().join(' ')")
        check('Friend by link: the move travels there and the reply travels back',ph=='send' and st2==['move','b','e4'] and st1==['move','e4 e5'] and st3=='e4 e5',[ph,st2,st1,st3,link2[-22:]])
        # Bigger text must only change the type size, never the page frame or the bold words
        bt=await ev("(()=>{const f=()=>{const cs=getComputedStyle(document.body),h=document.querySelector('#newad .note');return [cs.display,cs.paddingLeft,cs.flexDirection,cs.gap,h?getComputedStyle(h).fontFamily.slice(0,9):''].join('|')};const a=f();document.body.classList.add('big');const b=f();document.body.classList.remove('big');return [a,b]})()")
        check('Bigger text leaves the page frame alone',bt[0]==bt[1],bt)
        # the walk-through
        await ev("__gd.Tour.open()"); await pg.wait_for_timeout(500); a=await ev("[!!document.querySelector('#tour .th.act'),document.querySelector('#tsay').textContent.slice(0,22),document.querySelectorAll('#tdots i').length]")
        clips=await ev("Promise.all(TOURKEYS.map(k=>fetch(__gd.Tour.url(k)).then(r=>r.ok)))".replace('TOURKEYS',json.dumps(['t1','t2','t3','t4','t5','t6','t7','s1','s2','s3','s4'])))
        await ev("__gd.Tour.show(7)"); await pg.wait_for_timeout(400); heads=await ev("document.querySelectorAll('#tour .tchoir .th').length"); await ev("document.querySelector('#tx').click()")
        check('walk-through: a master speaks, eight parts, song with five heads, every clip present',a[0] and a[1].startswith('Welcome to the Divan') and a[2]==8 and all(clips) and heads==5 and not await ev("!!document.querySelector('#tour')"),[a,heads])
        rej=await ev("__errs"); check('no errors on either phone',not errs and not rej,(errs+rej)[:3])
        await b.close()
    print('ALL PASS' if ok_all else 'SOME FAILED'); sys.exit(0 if ok_all else 1)
asyncio.run(main())
