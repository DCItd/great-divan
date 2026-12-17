import asyncio,json
from playwright.async_api import async_playwright
JS="""async()=>{const g=__gd,out={},wait=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),until=async(f,ms)=>{const t=performance.now();while(!f()&&performance.now()-t<(ms||20000))await wait(15);return Math.round(performance.now()-t)};
 let t=performance.now();g.go('explore');out.mapFirstArrows_cold_ms=await until(()=>g.Modes.explore.top);
 const mv=s=>{const v=g.G.moves({verbose:true}).find(x=>x.san===s);g.Board.h.move({from:v.from,to:v.to})};
 mv('e4');out.mapNextPosition_ms=await until(()=>g.Modes.explore.top);
 g.Board.select('g8');t=performance.now();out.onePieceAllMoves_ms=await until(()=>document.querySelectorAll('#arrows g.a').length===2&&[...document.querySelectorAll('#arrows text')].length===2);g.Board.select(null);
 g.UI.map();out.branchesTree_ms=await until(()=>document.querySelectorAll('#tree .kids').length>=3,20000);$('#sclose').click();
 // x-ray
 t=performance.now();for(let i=0;i<50;i++){document.querySelector('#bw');}
 const xr=()=>{const A=g.G;};
 // review
 t=performance.now();g.UI.review('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Nc3 Nxe4 8. O-O Bxc3 9. d5 Bf6 10. Re1 Ne7 11. Rxe4 d6 12. Bg5 Bxg5 13. Nxg5 O-O 14. Nxh7 Kxh7 15. Qh5+ Kg8 16. Rh4 f5','w');await until(()=>g.UI.rv&&g.UI.rv.done,90000);out.review_32plies_ms=Math.round(performance.now()-t);out.review_perMove_ms=Math.round((performance.now()-t)/33);$('#sclose').click();
 // report + forecast render
 for(let i=0;i<14;i++){const d=new Date();d.setDate(d.getDate()-i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');g.ST.days[k]={moves:30,good:15+i,reviews:1}}
 t=performance.now();for(let i=0;i<20;i++)g.UI.report();out.reportAndForecast_ms=+((performance.now()-t)/20).toFixed(2);
 // my web with 30 lines
 for(let i=0;i<30;i++)g.Web.list.push({id:'t'+i,name:'Line '+i,moves:['e4','e5','Nf3','Nc6',['Bc4','Bb5','d4','Nc3','c3'][i%5],['Bc5','Nf6','a6','d6','exd4','Be7'][i%6]],fen0:null,s:'w',made:'2026-12-17',upd:'2026-12-17'});
 t=performance.now();g.UI.web();out.myWeb30lines_ms=Math.round(performance.now()-t);$('#sclose').click();g.Web.list=[];
 out.storage_bytes=Object.keys(localStorage).reduce((a,k)=>a+k.length+localStorage.getItem(k).length,0);
 return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':390,'height':700})
        await pg.goto('http://localhost:8765/?test'); await pg.wait_for_function('window.__gd&&__gd.DATA'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_function('window.__gd&&__gd.DATA')
        nav=await pg.evaluate("()=>{const n=performance.getEntriesByType('navigation')[0];return {domInteractive:Math.round(n.domInteractive),load:Math.round(n.loadEventEnd)}}")
        print('page',nav)
        r=await pg.evaluate(JS)
        for k,v in r.items(): print(k,':',v)
        await b.close()
asyncio.run(main())
