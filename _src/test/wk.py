import sys,time,json,glob
from selenium import webdriver
from selenium.webdriver.webkitgtk.options import Options
from selenium.webdriver.webkitgtk.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains
mb=sorted(glob.glob('/usr/lib/*/webkit*gtk-*/MiniBrowser'))[-1]
o=Options(); o.binary_location=mb; o.add_argument('--automation')
d=webdriver.WebKitGTK(options=o,service=Service('/usr/bin/WebKitWebDriver'))
d.set_window_size(430,900)
def js(s,*a): return d.execute_script(s,*a)
def click(sel):
    d.find_element(By.CSS_SELECTOR,sel).click()
try:
    d.get('http://localhost:8765/?test')
    js("window.__errs=[];window.addEventListener('error',e=>__errs.push(String(e.message)));const ce=console.error;console.error=(...a)=>{__errs.push(a.join(' '));ce(...a)}")
    for i in range(60):
        if js("return !!(window.__gd&&__gd.DATA)"): break
        time.sleep(.25)
    print('UA',js("return navigator.userAgent")); print('loaded',js("return !!(window.__gd&&__gd.DATA)"),'inner',js("return [innerWidth,innerHeight]"))
    time.sleep(6.2); d.save_screenshot('/tmp/wk1.png')
    click('[data-tab=open]'); time.sleep(2.6); d.save_screenshot('/tmp/wk2.png')
    click('.card [data-k=next]'); time.sleep(2.6); click('.card [data-k=try]'); time.sleep(2.2)
    print('lesson',js("return [__gd.M.id,__gd.M.phase,__gd.Board.locked,__gd.G.history().join(' ')]"))
    click('.sq[data-sq=e7]'); time.sleep(.4); d.save_screenshot('/tmp/wk3.png'); click('.sq[data-sq=e5]'); time.sleep(2.6)
    click('.sq[data-sq=d8]'); time.sleep(.3); click('.sq[data-sq=h4]'); time.sleep(1.5)
    print('after',js("return [__gd.M.phase,__gd.G.history().join(' '),document.querySelector('#ctitle').textContent]"))
    d.save_screenshot('/tmp/wk4.png')
    js("__gd.go('explore')"); time.sleep(6)
    print('engine top',js("return JSON.stringify(__gd.Modes.explore.top)"), 'dead',js("return __gd.Engine.dead"),'ready',js("return __gd.Engine.ready"))
    click('.sq[data-sq=g1]'); time.sleep(3); d.save_screenshot('/tmp/wk5.png')
    print('arrows',js("return document.querySelectorAll('#arrows g.a').length"))
    print('voice',js("return [Object.keys(__gd.Voice.meta).length,Object.keys(__gd.Reader.have.heart||{}).length]"))
    print('layout',js("const b=document.querySelector('#bw').getBoundingClientRect(),a=document.querySelector('#acts').getBoundingClientRect(),t=document.querySelector('.tabs').getBoundingClientRect();return [Math.round(b.width),Math.round(b.height),Math.round(a.bottom),Math.round(t.top)]"))
    # the new work in the Safari engine: memory picture, walk-through, add-on sheets, blindfold, table mode
    js("__gd.go('lesson',{id:'fried-liver'})"); time.sleep(4.8); d.save_screenshot('/tmp/wk6.png')
    print('memory picture',js("const m=document.querySelector('.card .mn');return m?[Math.round(m.getBoundingClientRect().height),document.querySelectorAll('.card .mn .mp').length,!!document.querySelector('.card .mline'),getComputedStyle(document.querySelector('.card .mn .mp')).animationName]:null"))
    js("__gd.Story.drop()"); time.sleep(.5)
    js("__gd.Tour.open()"); time.sleep(2.2); d.save_screenshot('/tmp/wk7.png')
    print('tour',js("const h=document.querySelector('#tour .th.act'),r=h&&h.getBoundingClientRect();return [r?Math.round(r.width):0,document.querySelector('#tsay').textContent.slice(0,21),!!__gd.Tour.au,getComputedStyle(document.querySelector('#tour .teyes')).animationName]"))
    js("__gd.Tour.show(7)"); time.sleep(2.5); d.save_screenshot('/tmp/wk8.png')
    print('song',js("return [document.querySelectorAll('#tour .tchoir .th').length,document.querySelector('#tgo').offsetParent===null,document.querySelectorAll('#tsay span').length]")); js("__gd.Tour.close()")
    opened=[]
    for k in ['palace','regulars','cool','champ','cards','leaks','tables','describe']:
        js("__gd.Wire.routes[arguments[0]]()",k); time.sleep(1.1); opened.append(js("return __gd.Sheet.isOpen()"))
        if k in('palace','cool'): d.save_screenshot('/tmp/wk_%s.png'%k)
        js("__gd.Sheet.close()"); time.sleep(.4)
    print('sheets open',opened)
    js("__gd.go('blind',{})"); time.sleep(2.6); print('blind',js("return [__gd.M===__gd.Modes.blind,!!document.querySelector('.card')]"))
    js("__gd.go('table',{id:Object.keys(__gd.DATA.openings.items)[0]})"); time.sleep(2.2); d.save_screenshot('/tmp/wk9.png'); print('table',js("return [!document.querySelector('#big').hidden,document.querySelector('#big b')?document.querySelector('#big b').textContent:'']"))
    js("__gd.go('hub',{k:'open'})"); time.sleep(1)
    # the twenty newer add-ons open in the Safari engine
    opened=[]
    for s in range(4):
        for i in range(5):
            js("__gd.UI.screen('story','story');__gd.AD3[arguments[0]][2][arguments[1]][4]()",s,i); time.sleep(1.2); opened.append(js("return __gd.Sheet.isOpen()||!!document.querySelector('#scr-board.on')")); js("__gd.Sheet.isOpen()&&__gd.Sheet.close()"); time.sleep(.3)
    print('twenty open',sum(1 for x in opened if x),'of',len(opened))
    js("__gd.Mates.q=null;__gd.Mates.next()"); time.sleep(1.5); js("const D=__gd.Modes.drill,g=new Chess(D.it.fen),m=g.move(D.it.ans[0],{sloppy:true});D.move({from:m.from,to:m.to,promotion:m.promotion})"); time.sleep(1.5); print('mate drill solved',js("return __gd.Modes.drill.solved")); d.save_screenshot('/tmp/wk10.png')
    print('errors',js("return __errs"))
finally:
    d.quit()
