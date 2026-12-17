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
    print('errors',js("return __errs"))
finally:
    d.quit()
