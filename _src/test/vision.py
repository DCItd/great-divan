import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':900,'height':900}); errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGEERROR: '+str(e)))
        await pg.goto('http://localhost:8765/?test'); await pg.wait_for_function('window.__gd&&__gd.DATA')
        print('spoken',await pg.evaluate("""()=>{__gd.go('explore');const o={};for(const t of ['knight f3','e4','night to f 3','pawn to e four','bishop c4','castle','d 4','knight c 3','queen h5','rook a3'])o[t]=(__gd.parseSpoken(t)||{}).san||null;return o}"""))
        res={}
        for name,fen in (('start','rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),('mid','r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 2 11'),('end','3K4/3P2k1/8/8/8/8/r7/5R2 w - - 0 1')):
            await pg.evaluate("f=>{document.body.classList.add('calm');__gd.go('explore',{fen:f});__gd.Board.setAlive(false);__gd.Board.arrows([])}",fen); await pg.wait_for_timeout(250)
            await pg.evaluate("()=>__gd.Board.arrows([])")
            await pg.locator('#bw').screenshot(path=f'/tmp/diag_{name}.png')
            await pg.evaluate("()=>__gd.Vision.open()"); await pg.set_input_files('#vfile',f'/tmp/diag_{name}.png'); await pg.wait_for_timeout(700)
            pts=await pg.evaluate("()=>__gd.Vision.pts")
            await pg.click('#vrow [data-a=read]'); await pg.wait_for_timeout(900)
            got=await pg.evaluate("()=>[__gd.M===__gd.Modes.setup,__gd.G.fen().split(' ')[0]]")
            res[name]=(got,fen.split()[0],got[1]==fen.split()[0],pts)
        for k,v in res.items(): print(k,v)
        print(errs); await b.close()
asyncio.run(main())
