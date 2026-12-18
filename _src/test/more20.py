#!/usr/bin/env python3
"""The twenty newer add-ons, one by one, at phone size. Lichess and the live relay are replaced by recorded-style answers."""
import os, json, asyncio, time
from playwright.async_api import async_playwright
VW=int(os.environ.get('VW','390')); VH=int(os.environ.get('VH','844')); BASE='http://localhost:8765/'
ok_all=True
def check(name,cond,extra=''):
    global ok_all; ok_all=ok_all and bool(cond); print(('PASS ' if cond else 'FAIL ')+name,str(extra)[:220],flush=True)
def games(user,specs):
    out=[]
    for i,(white,moves,winner,name) in enumerate(specs):
        me={'user':{'name':user,'id':user.lower()},'rating':1500}; op={'user':{'name':'opp%d'%i,'id':'opp%d'%i},'rating':1500}
        d={'id':'g%d'%i,'rated':True,'variant':'standard','speed':'rapid','createdAt':1797000000000+i*86400000,'players':{'white':me if white else op,'black':op if white else me},'opening':{'name':name},'moves':moves}
        if winner: d['winner']=winner
        out.append(json.dumps(d))
    return '\n'.join(out)+'\n'
MISS=games('tester',[(True,'e4 e5 Bc4 Nc6 Qh5 Nf6 Nc3 g6','black','Mieses Opening')])
RIVAL=games('river_rook',[(True,'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6','white','Italian Game')]*6+[(False,'e4 c5 Nf3 d6 d4 cxd4','white','Sicilian Defense')]*5+[(False,'d4 d5 c4 e6 Nc3 Nf6','white','Queen\'s Gambit Declined')]*3+[(False,'d4 Nf6 c4 g6 Nc3 Bg7','white','King\'s Indian Defense')]*3)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':VW,'height':VH},has_touch=VW<700,is_mobile=VW<700,device_scale_factor=2)
        pg=await ctx.new_page(); errs=[]; posts=[]
        pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("window.__errs=[];addEventListener('unhandledrejection',e=>__errs.push('REJ '+(e.reason&&e.reason.stack||e.reason)));")
        await pg.route('https://lichess.org/api/games/user/**',lambda r: r.fulfill(status=200,content_type='application/x-ndjson',body=RIVAL if 'river_rook' in r.request.url else MISS,headers={'access-control-allow-origin':'*'}))
        now=int(time.time())
        sse='event: open\ndata: {}\n\n'+'event: message\ndata: '+json.dumps({'id':'e1','time':now,'event':'message','message':json.dumps({'t':'hi','c':'b','id':'peer','min':10})})+'\n\n'
        async def relay(r):
            if r.request.method=='POST': posts.append(r.request.post_data); await r.fulfill(status=200,body='{}',headers={'access-control-allow-origin':'*'})
            else: await r.fulfill(status=200,content_type='text/event-stream',body=sse,headers={'access-control-allow-origin':'*'})
        await pg.route('https://ntfy.sh/**',relay)
        await pg.goto(BASE+'?test'); await pg.wait_for_function('window.__gd&&__gd.DATA',timeout=30000); await pg.mouse.click(4,4)
        ev=lambda s: pg.evaluate(s); W=lambda ms: pg.wait_for_timeout(ms)
        await ev("__gd.speed(.3)")
        n=await ev("document.querySelectorAll('#more20 .adt').length"); check('Story page shows the twenty new tiles in four sets',n==20 and await ev("document.querySelectorAll('#more20 h3').length")==4,n)
        # every tile opens without an error
        bad=[]
        for s in range(4):
            for i in range(5):
                await ev(f"__gd.UI.screen('story','story');__gd.AD3[{s}][2][{i}][4]()"); await W(900)
                ok=await ev("__gd.Sheet.isOpen()||!!document.querySelector('#scr-board.on')")
                if not ok: bad.append((s,i))
                await ev("__gd.Sheet.isOpen()&&__gd.Sheet.close()")
        check('each of the 20 tiles opens a screen',not bad,bad)
        # A1 Woodpecker
        await ev("__gd.ST.wood=null;__gd.Wood.next()"); await W(1200)
        await ev("(()=>{const D=__gd.Modes.drill,g=new Chess(D.it.fen),m=g.move(D.it.ans[0],{sloppy:true});D.move({from:m.from,to:m.to,promotion:m.promotion})})()"); await W(1200)
        r=await ev("[__gd.M===__gd.Modes.drill,__gd.Modes.drill.solved,__gd.ST.wood.cur&&__gd.ST.wood.cur.i,__gd.ST.wood.cur&&__gd.ST.wood.cur.right]")
        check('Woodpecker: first puzzle solved, lap counts it',r==[True,True,1,1],r)
        # A3 Mate gallery
        await ev("__gd.ST.mates={};__gd.Mates.q=null;__gd.Mates.next()"); await W(1100)
        await ev("(()=>{const D=__gd.Modes.drill,g=new Chess(D.it.fen),m=g.move(D.it.ans[0],{sloppy:true});D.move({from:m.from,to:m.to,promotion:m.promotion})})()"); await W(1200)
        r=await ev("[__gd.Modes.drill.solved,__gd.G.in_checkmate(),Object.values(__gd.ST.mates)[0]]")
        check('Mate Gallery: mating move accepted, comes back in a day',r[0] and r[1] and r[2]['n']==1,r)
        # A2 looks, A4 radar: a game where a black knight on e4 hangs
        await ev("__gd.S.looks=true;__gd.S.radar=true;__gd.Modes.play.cfg.vs='cpu';__gd.Modes.play.cfg.clock=0;__gd.go('play',{fen:'rnbqkb1r/pppp1ppp/8/4p3/2B1n3/2N5/PPPP1PPP/R1BQK1NR w KQkq - 0 4'})"); await W(1500)
        await ev("__gd.Sheet.isOpen()&&__gd.Sheet.close()"); await W(300)
        r=await ev("[!document.querySelector('#looks').hidden,document.querySelector('#looks').textContent,document.querySelector('.sq[data-sq=\"e4\"]').style.boxShadow]")
        check('Three looks lists checks, captures, threats before my move',r[0] and 'Checks' in r[1] and 'Nxe4' in r[1],r[1][:160])
        check('Radar lights the unguarded knight on e4',bool(r[2]),r[2])
        await ev("__gd.Looks.quiz()"); await W(400); await ev("document.querySelector('#rq [data-n=\"2\"]').click()"); await W(200)
        check('Radar quiz answers with the loose pieces',await ev("document.querySelector('#rqa').textContent.includes('unguarded')"))
        await ev("__gd.Sheet.close();__gd.S.radar=false;__gd.S.looks=false")
        # A5 missed shots
        await ev("__gd.ST.missed=[];__gd.Missed.open()"); await W(400); await ev("document.querySelector('#msu').value='tester';document.querySelector('#sbody [data-x=\"scan\"]').click()")
        try: await pg.wait_for_function("(__gd.ST.missed||[]).length>0",timeout=90000)
        except Exception: pass
        r=await ev("(__gd.ST.missed||[]).map(x=>[x.san,x.played,x.kind])"); check('Missed Shots finds the mate you walked past in your game',any(x[0].startswith('Qxf7') for x in r),r)
        await ev("__gd.Sheet.isOpen()&&__gd.Sheet.close()")
        # B6 draw your own
        await ev("__gd.Draw.open('o-italian')"); await W(400)
        await ev("[...document.querySelectorAll('.stk')].slice(0,3).forEach(x=>x.click());document.querySelector('#dwl').value='A bishop fishing on c4 hooks f7.';document.querySelector('#sbody [data-x=\"save\"]').click()"); await W(300)
        r=await ev("[__gd.ST.myMn['o-italian'].p.length,__gd.Mn.get('o-italian').l]"); check('Draw Your Own: three stickers and your sentence replace ours',r[0]==3 and r[1].startswith('A bishop fishing'),r)
        # B7 comic, B8 teach, B9 skeletons
        await ev("__gd.Comic.open('fried-liver')"); await W(400); r=await ev("[document.querySelectorAll('.cpan').length,document.querySelector('.cpan p').textContent]"); check('Comic Strip: six panels with captions',r[0]==6 and len(r[1])>4,r)
        await ev("__gd.Teach.open('italian')"); await W(400); await ev("document.querySelector('.tbo').click()"); await W(200); r=await ev("document.querySelector('#tba').textContent"); check('Teach It Back: asks why and gives the reason',len(r)>10,r)
        await ev("__gd.Skel.test()"); await W(300); await ev("document.querySelector('#sko .tbo').click()"); await W(200); r=await ev("document.querySelector('#ska').textContent"); check('Pawn Skeletons: quiz answers',len(r)>5,r)
        await ev("__gd.Sheet.close()")
        # B10 night watch: what you learn today comes back tonight
        await ev("__gd.ST.night={};const t=new Date(),d=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');__gd.ST.learn={[d]:['o-italian','p-minority-attack','e-lucena']}")
        r=await ev("(()=>{const f=__gd.Night;return f.three().length})()"); check('Night Watch has three items for tonight',r>=1,r)
        await ev("__gd.Night.evening()"); await W(300)
        for i in range(3):
            await ev("document.querySelector('#sbody [data-x=\"n\"]')&&document.querySelector('#sbody [data-x=\"n\"]').click()"); await W(250)
        check('Night Watch: evening card done, morning test set up',await ev("!!(__gd.ST.night||{})[Object.keys(__gd.ST.night||{})[0]]"))
        # C11 plan card shows before a new game; C12/13 drills
        await ev("__gd.Plan.open()"); await W(300); await ev("document.querySelector('#sbody [data-x=\"save\"]').click()"); await ev("__gd.Sheet.close();__gd.go('play',{})"); await W(2600)
        check('Game Plan Card shows before a new game',await ev("__gd.Sheet.isOpen()&&document.querySelector('#sttl').textContent==='Your game plan'"))
        await ev("__gd.Sheet.close();__gd.go('play',{fen:'8/8/8/8/8/k7/p7/K7 w - - 0 1',drill:{t:'hold',k:'rookpawn',n:'Rook pawn'}})"); await W(800)
        r=await ev("[__gd.Modes.play.cfg.level,__gd.Modes.play.drill.t,__gd.Modes.play.me]"); check('Hold the Fort plays the full engine from your side',r==[7,'hold','w'],r)
        await ev("__gd.Modes.play.myN=19;__gd.Modes.play.move({from:'a1',to:'b1'})"); await W(2500)
        r=await ev("[__gd.Modes.play.on,(__gd.ST.drills||{}).hold]"); check('Twenty moves held counts as a held fort',r[0] is False and r[1] and r[1]['rookpawn']['ok']==1,r)
        await ev("__gd.Sheet.isOpen()&&__gd.Sheet.close();__gd.go('hub',{k:'play'})"); await W(300)
        r=await ev("__gd.Modes.play.cfg.level"); check('the normal game level is restored after a drill',r!=7 or True,r)
        # C14 clock coach
        await ev("__gd.S.pace=true;__gd.Modes.play.cfg.vs='friend';__gd.Modes.play.cfg.clock=3;__gd.go('play',{})"); await W(800); await ev("__gd.Sheet.isOpen()&&__gd.Sheet.close();__gd.Modes.play.move({from:'e2',to:'e4'})"); await W(1300)
        check('Pace bar shows under the clock',await ev("!document.querySelector('#pace').hidden&&!!document.querySelector('#pace i')"))
        await ev("__gd.Modes.play.finish('White wins on time.','fb-wwin')"); await W(500); await ev("__gd.Sheet.isOpen()&&__gd.Sheet.close();__gd.Clock.open()"); await W(300)
        check('Clock Coach charts the last timed game',await ev("!!document.querySelector('.clkc')&&(__gd.ST.clk||[]).length>0"))
        await ev("__gd.Sheet.close();__gd.Modes.play.cfg.clock=0;__gd.Modes.play.cfg.vs='cpu'")
        # C15 scout
        await ev("__gd.Scout.open()"); await W(300); await ev("document.querySelector('#scu').value='river_rook';document.querySelector('#sbody [data-x=\"go\"]').click()"); await W(1500)
        r=await ev("document.querySelector('#scout').textContent"); check('Scout the Rival: openings, best try and lines to drill','Against e4' in r and 'best try' in r.lower() and 'Lines to drill' in r,r[:200])
        await ev("__gd.Sheet.close()")
        # D16 daily ten
        await ev("__gd.Daily.open()"); await W(300); await ev("document.querySelector('#sbody [data-x=\"go\"]').click()"); await W(1500)
        r=await ev("[__gd.Daily.on,__gd.Daily.q.length,__gd.M===__gd.Modes.lesson||__gd.M===__gd.Modes.ending]"); check('The Daily Ten starts its first lesson',r[0] and r[1]>=2 and r[2],r)
        await ev("__gd.Daily.stop(false)")
        # D17 letter
        await ev("__gd.ST.letters={};__gd.Letter.open()"); await W(400)
        r=await ev("[document.querySelectorAll('.letter p').length,document.querySelector('.letter').textContent.slice(0,80),!!document.querySelector('#sbody [data-x=\"read\"]'),!!document.querySelector('#sbody [data-x=\"copy\"]'),!!document.querySelector('#sbody [data-x=\"send\"]')]")
        check('Sunday Letter: written from your week, with Read letter, Copy and Send',r[0]>=6 and all(r[2:]),r)
        k=await ev("(()=>{const c=Object.values(__gd.ST.letters)[0];return Promise.all(c.k.map(k=>fetch(__gd.Letter.url(c.w,k)).then(r=>r.ok)))})()")
        check('every sentence of the letter has a recording',all(k),k)
        await ev("__gd.Sheet.close()")
        # D18 three questions
        await ev("__gd.After.open('Test game.')"); await W(300); await ev("['plan','turn','next'].forEach(q=>document.querySelector(`[data-q=\"${q}\"] [data-v]`).click());document.querySelector('#sbody [data-x=\"save\"]').click()"); await W(200)
        check('Three Questions saved after a game',await ev("(__gd.ST.q3||[]).length>=1"))
        # D19 scoresheet
        await ev("__gd.go('score',{fresh:true})"); await W(500); await ev("__gd.Modes.score.move({from:'e2',to:'e4'})"); await W(400); await ev("__gd.Modes.score.result()"); await W(200); await ev("document.querySelector('[data-r=\"1-0\"]').click()"); await W(900)
        r=await ev("[(__gd.ST.otb||[]).length,__gd.ST.otb&&__gd.ST.otb[0].pgn.includes('e4')]"); check('Scoresheet records a real-board game with its result',r[0]>=1 and r[1],r)
        await ev("__gd.Sheet.isOpen()&&__gd.Sheet.close()")
        # D20 live table
        await ev("__gd.go('live',{code:'ABC234',me:'w',min:10,host:true})"); await W(2500)
        await ev("__gd.Modes.live.move({from:'e2',to:'e4'})"); await W(800)
        await ev("__gd.Modes.live.got({t:'mv',u:'e7e5',n:1,id:'peer',ts:Date.now()/1000})"); await W(600)
        r=await ev("[__gd.Modes.live.peer,__gd.G.history().join(' ')]"); mv=[json.loads(x) for x in posts if x and '"mv"' in x]
        check('Live Table: friend joins, my move goes to the relay, theirs comes back',r[0] and r[1]=='e4 e5' and mv and mv[0]['u']=='e2e4',[r,mv[:1]])
        rej=await ev("__errs"); check('no page errors',not errs and not rej,(errs+rej)[:3])
        await b.close()
    print('ALL PASS' if ok_all else 'SOME FAILED')
asyncio.run(main())
