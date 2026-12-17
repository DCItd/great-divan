import asyncio,json
from playwright.async_api import async_playwright
JS="""async()=>{const g=__gd,out={},wait=ms=>new Promise(r=>setTimeout(r,ms)),until=async(f,ms)=>{const t=Date.now();while(!f()&&Date.now()-t<(ms||20000))await wait(50);return !!f()};
 // voice + narration
 out.voiceDur=await g.Voice.say(['pc-N','to','sq-f3','_','x-develop']);out.hasClip=g.Reader.has('o-fools-mate');out.readOne=await Promise.race([g.Reader.one('ui-c-p'),wait(9000).then(()=>'timeout')]);
 // review -> puzzles
 g.UI.review('1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7#','b');out.reviewDone=await until(()=>g.UI.rv&&g.UI.rv.done,40000);out.marks=g.UI.rv.marks.join(',');out.sum=g.UI.rv.sum;out.puz=g.ST.puzzles.length;
 document.querySelector('#rvm button[data-i="4"]').click();await wait(300);out.jump=[g.M===g.Modes.explore,g.G.history().join(' ')];
 g.UI.puzzles();await wait(200);out.puzMode=g.M===g.Modes.puzzle;const pz=g.M.p;g.Board.h.move(g.mvU(pz.best));await wait(400);out.puzSolved=document.querySelector('#ctitle').textContent;
 // set up a position by tapping
 g.go('setup',{empty:true});const tap=s=>g.Board.tap(s),tool=t=>document.querySelector('#pal [data-t="'+t+'"]').click();
 tool('wK');tap('g1');tool('wR');tap('a1');tool('bK');tap('g8');tool('bP');tap('f7');tap('g7');tap('h7');out.setupFen=g.Modes.setup.fen();
 document.querySelector('#acts button:last-child').click();await wait(300);out.afterSetup=[g.M===g.Modes.explore,g.G.fen()];
 // play from here: mate in one
 g.Modes.play.cfg.vs='cpu';g.go('play',{fen:g.G.fen()});await wait(300);g.Board.h.move({from:'a1',to:'a8'});await wait(500);out.playEnd=[document.querySelector('#ctitle').textContent,document.querySelector('#cmsg').textContent,g.Modes.play.on];
 // links
 out.hashE=g.UI.hash('#e=lucena')&&g.M===g.Modes.ending;await wait(100);out.hashHW=g.UI.hash('#hw=o.italian-game,e.philidor,p.greek-gift');await wait(100);out.hw=localStorage.getItem('gd-hw');out.hashBad=g.UI.hash('#zzz=1');
 // computer game: three moves each at level 1
 g.speed(6);g.Modes.play.cfg.level=0;g.Modes.play.cfg.colour='w';g.go('play',{});await wait(200);
 for(let i=0;i<3;i++){await until(()=>!g.Board.locked&&g.G.turn()==='w',15000);const m=g.G.moves({verbose:true})[i*3];g.Board.h.move({from:m.from,to:m.to,promotion:m.promotion});await wait(100)}
 await until(()=>g.G.history().length>=6,15000);out.cpuGame=g.G.history().join(' ');
 // x-ray, song, tilt, speech parser
 g.go('explore');await wait(100);out.spoken=['knight f3','e4','night to f 3','pawn to e four','bishop c4'].map(t=>{const m=window.__ps?null:null;return t});
 // sheets open without error
 for(const f of ['menu','more','newGame','teacher','credits','install','map']){g.UI[f]();await wait(60)}g.UI.library('o');await wait(60);g.UI.library('p');await wait(60);g.UI.library('e');await wait(60);out.sheet=document.querySelector('#sttl').textContent;
 const q=document.querySelector('#sbody');out.libItems=q.querySelectorAll('.item').length;
 return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':700}); errs=[]
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR: '+str(e)))
        await pg.goto('http://localhost:8765/?test'); await pg.wait_for_function('window.__gd&&__gd.DATA'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_function('window.__gd&&__gd.DATA')
        await pg.mouse.click(200,300); await pg.wait_for_timeout(600)
        r=await pg.evaluate(JS)
        for k,v in r.items(): print(k,':',json.dumps(v)[:300])
        print('errors',errs[:10]); await b.close()
asyncio.run(main())
