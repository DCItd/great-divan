#!/usr/bin/env python3
"""Assembles site/ from src/: one HTML page, one CSS file, one JS file, offline worker, voice manifest."""
import os,json,time,hashlib,base64,subprocess,struct,glob,shutil
R='/home/claude/gd'; SRC=R+'/src'; SITE=R+'/site'
BUILD=time.strftime('%Y%m%d-%H%M%S')
subprocess.run(['python3',R+'/content/hero_build.py'],check=True)
subprocess.run(['python3',R+'/content/scenes_build.py'],check=True)
subprocess.run(['python3',R+'/content/illus_build.py'],check=True)
txt=json.load(open(R+'/content/say_ui.json'))
n=800
wav=b'RIFF'+struct.pack('<I',36+n)+b'WAVEfmt '+struct.pack('<IHHIIHH',16,1,1,8000,8000,1,8)+b'data'+struct.pack('<I',n)+bytes([128])*n
SIL='data:audio/wav;base64,'+base64.b64encode(wav).decode()
parts=sorted(glob.glob(SRC+'/0*.js'))
import hashlib,glob as _g
VH={os.path.basename(os.path.dirname(f)):hashlib.md5(open(f,'rb').read()).hexdigest()[:8] for f in sorted(_g.glob(SITE+'/audio/*/vocab.mp3'))}
js="(function(){'use strict';\nconst TXT="+json.dumps(txt,ensure_ascii=False)+";\nconst SIL='"+SIL+"';\nconst VH="+json.dumps(VH)+";\nconst TOUR="+json.dumps(json.load(open(R+'/content/tour.json')),ensure_ascii=False)+";\nconst MORE="+json.dumps(json.load(open(R+'/content/more.json')),ensure_ascii=False)+";\nconst TOURH="+json.dumps({os.path.basename(f)[:-4]:hashlib.md5(open(f,'rb').read()).hexdigest()[:8] for f in sorted(_g.glob(SITE+'/audio/tour/*.mp3'))})+";\n"+'\n'.join(open(p).read() for p in parts)+"\n})();\n"
os.makedirs(SITE+'/js',exist_ok=True); os.makedirs(SITE+'/css',exist_ok=True)
open(SITE+'/js/app.js','w').write(js.replace('__BUILD__',BUILD))
open(SITE+'/css/app.css','w').write(open(SRC+'/app.css').read())
html=open(SRC+'/index.html').read().replace('<!--CHARS-->',open(SRC+'/chars.svg').read()).replace('<!--SCENES-->',open(SRC+'/scenes.svg').read()+open(SRC+'/illus.svg').read()).replace('<!--HERO-->',open(SRC+'/hero.svg').read()).replace('__BUILD__',BUILD)
open(SITE+'/index.html','w').write(html)
# which narration clips exist, per voice (the page falls back to the first voice for any that are missing)
h=lambda t: hashlib.md5(t.encode()).hexdigest()[:8]
says={}
for f in ('say_ui.json','say_lessons.json','say_mnemo.json'):
    p=R+'/content/'+f
    if os.path.exists(p): says.update(json.load(open(p)))
st={}
for f in sorted(glob.glob(R+'/tts/state*.json')):
    try: st.update({k:v for k,v in json.load(open(f)).items() if not str(v).startswith('ERR')})
    except Exception as e: print('state?',f,e)
have={}
for v in ('heart','michael','emma','george'):
    have[v]={k:1 for k,t in says.items() if st.get(f'{v}/{k}')==h(t) and os.path.exists(f'{SITE}/audio/{v}/{k}.mp3')}
full={v:all(x in k for x in says if not x.startswith('mn-')) for v,k in have.items()}
for v in have:
    if not full[v]: have[v]={}
json.dump({'have':have,'full':full,'hash':{k:h(t)[:6] for k,t in says.items()}},open(SITE+'/audio/have.json','w'),separators=(',',':'))
pieces=[f'img/p/{c}{t}.svg' for c in 'wb' for t in 'KQRBNP']
core=['./','css/app.css?v='+BUILD,'js/app.js?v='+BUILD,'js/chess.js','data/lessons.json?v='+BUILD,'audio/vocab.json?v='+BUILD,'audio/have.json?v='+BUILD,'icon-192.png','manifest.webmanifest','fonts/bangers.woff2','fonts/sourcesans3.woff2','fonts/lexend.woff2','img/wood-l.jpg','img/wood-d.jpg']+pieces
open(SITE+'/sw.js','w').write("""// offline support: the page itself is always fetched fresh when there is a connection.
// The engine and the recorded voices are big and rarely change, so they live in their own cache: a new build does not make the phone fetch them again.
const V='gd-%s',KEEP='gd-keep-1',CORE=%s;
const big=u=>/\\/sf\\/|\\/audio\\/.+\\.mp3$/.test(u.pathname);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keep=await caches.open(KEEP);
 for(const k of await caches.keys()){if(k===V||k===KEEP)continue;
  try{const c=await caches.open(k);for(const q of await c.keys()){const u=new URL(q.url);if(big(u)&&!/[?&]v=/.test(u.search)){const r=await c.match(q);if(r)await keep.put(q,r)}}}catch(_){}
  await caches.delete(k)}
 await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.get('range'))return;
 if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put('./',cp));return r}).catch(()=>caches.match('./')));return}
 const name=big(u)?KEEP:V;
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok&&n.status===200){const cp=n.clone();caches.open(name).then(c=>c.put(q,cp))}return n})))});
"""%(BUILD,json.dumps(core)))
json.dump({"name":"The Great Divan","short_name":"Great Divan","description":"A graphic-novel chess academy.","start_url":"./","scope":"./","display":"standalone","orientation":"any","background_color":"#1b110b","theme_color":"#2b1a10","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]},open(SITE+'/manifest.webmanifest','w'),indent=1)
for f in ('icon-192.png','icon-512.png'):
    if not os.path.exists(SITE+'/'+f) and os.path.exists('/home/claude/great-divan/'+f): shutil.copy('/home/claude/great-divan/'+f,SITE+'/'+f)
open(SITE+'/.nojekyll','w').write('')
r=subprocess.run(['node','--check',SITE+'/js/app.js'],capture_output=True,text=True)
print('build',BUILD,'| js',len(js),'| html',len(html),'| full voices',[v for v in full if full[v]],'| syntax','ok' if r.returncode==0 else r.stderr[:1500])
