#!/usr/bin/env python3
"""Offline cache across builds: the engine must be fetched once and survive a new build.
Run with the site served on :8765 and the server log in /tmp/http.log (see the command in NOTES.md)."""
import subprocess, time, re, json, sys
from playwright.sync_api import sync_playwright
LOG='/tmp/http.log'
def hits(pat): return len(re.findall(r'"GET [^"]*'+pat, open(LOG).read()))
LIST="""async()=>{const o={};for(const k of await caches.keys()){o[k]=(await (await caches.open(k)).keys()).map(r=>{const u=new URL(r.url);return u.pathname.split('/').slice(-2).join('/')+u.search})}return o}"""
def board(pg):
    pg.wait_for_function('window.__gd&&__gd.DATA',timeout=30000)
    pg.evaluate("__gd.go('explore')")
    pg.wait_for_function("document.querySelectorAll('#arrows line, #arrows path').length>0",timeout=60000)
ok=True
def check(name,cond,extra=''):
    global ok; ok=ok and bool(cond); print(('PASS ' if cond else 'FAIL ')+name,extra)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context().new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/?test')
    # a phone that used the old builds: everything, engine included, sits in one dated cache
    pg.evaluate("""async()=>{const c=await caches.open('gd-20000101-000000');await c.add('sf/stockfish-18-lite-single.wasm');await c.add('sf/stockfish-18-lite-single.js');await c.add('audio/heart/vocab.mp3?v=old');await c.add('css/app.css?v=old')}""")
    w0=hits(r'\.wasm'); j0=hits(r'stockfish-18-lite-single\.js')
    pg.evaluate("navigator.serviceWorker.register('sw.js')")
    pg.wait_for_function("navigator.serviceWorker.controller!==null",timeout=30000); time.sleep(1)
    c=pg.evaluate(LIST); keep=c.get('gd-keep-1',[])
    check('old dated cache removed','gd-20000101-000000' not in c,list(c))
    check('engine carried over to the keep cache',any('.wasm' in x for x in keep) and any('single.js' in x for x in keep),keep)
    check('old voice sprite and old css not carried over',not any('v=old' in x for x in keep))
    pg.reload(); board(pg)
    check('board works, engine not fetched again',hits(r'\.wasm')==w0 and hits(r'stockfish-18-lite-single\.js')==j0,f'wasm {hits(chr(92)+".wasm")} js {hits("single"+chr(92)+".js")}')
    v0=hits(r'vocab\.mp3'); pg.evaluate("__gd.Voice.warm&&__gd.Voice.warm()"); pg.mouse.click(200,400); time.sleep(2.5)
    c=pg.evaluate(LIST); V1=[k for k in c if k not in('gd-keep-1',)][0]
    # a new build goes live
    out=subprocess.run(['python3','/home/claude/gd/build.py'],capture_output=True,text=True).stdout.strip().split('\n')[-1]; print(out)
    pg.evaluate("async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()}"); time.sleep(3)
    pg.reload(); time.sleep(1); pg.reload(); board(pg)
    c=pg.evaluate(LIST); keep2=c.get('gd-keep-1',[]); names=sorted(c)
    check('previous build cache removed, new one present',V1 not in c and len(names)==2,names)
    check('keep cache survived the new build',any('.wasm' in x for x in keep2) and any('single.js' in x for x in keep2),[x for x in keep2])
    check('engine still not fetched again after the new build',hits(r'\.wasm')==w0 and hits(r'stockfish-18-lite-single\.js')==j0)
    spr=[x for x in keep2 if 'vocab.mp3' in x]; check('voice sprite kept under its content hash',all('?h=' in x for x in spr),spr)
    check('no page errors',not errs,errs[:2])
    b.close()
print('ALL PASS' if ok else 'SOME FAILED'); sys.exit(0 if ok else 1)
