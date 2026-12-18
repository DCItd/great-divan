import json, os, re, subprocess, sys, time, hashlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
SITE='/home/claude/gd/site/audio'; CONTENT='/home/claude/gd/content'
VOICES=[('heart','af_heart','en-us'),('michael','am_michael','en-us'),('emma','bf_emma','en-gb'),('george','bm_george','en-gb')]
RESPELL={'Giuoco':'Joco','Najdorf':'Nydorf','Scheveningen':'Shevening-en','Winawer':'Vinahver','Pirc':'Peerts','Reti':'Raytee','Grunfeld':'Groonfeld','Maroczy':'Marotsy','Nimzowitsch':'Nimzovich','Samisch':'Zaymish','Colle':'Colly','Torre':'Torray','Vancura':'Vanchura','Tartakower':'Tartakover','Divan':'Divann'}
A='\u00a7'
def L(c): return A if c in 'aA' else c.upper()
def norm(t):
    for a,b in RESPELL.items(): t=t.replace(a,b)
    t=re.sub(r"\b([a-h])([1-8])\b", lambda m: f"{L(m[1])} {m[2]}", t)
    t=re.sub(r"\b([a-h]) (and|or) ([a-h])[- ](pawns?|files?)\b", lambda m: f"{L(m[1])} {m[2]} {L(m[3])} {m[4]}", t)
    t=re.sub(r"\b([a-h])-(pawns?|files?)\b", lambda m: f"{L(m[1])} {m[2]}", t)
    return t
tok=Tokenizer()
def phon(text, lang):
    parts=norm(text).split(A); ph=[tok.phonemize(p, lang) if p.strip() else '' for p in parts]
    out=ph[0]
    for p in ph[1:]: out=out.rstrip()+' \u02c8e\u026a '+p.lstrip()
    return out.strip()
def h(t): return hashlib.md5(t.encode()).hexdigest()[:8]
FILES='abcdefgh'
def vocab():
    v={}
    for k,t in dict(K='King',Q='Queen',R='Rook',B='Bishop',N='Knight',P='Pawn').items(): v['pc-'+k]=t
    for f in FILES:
        v['f-'+f]=(A if f=='a' else f.upper())+'.'
        for r in '12345678': v['sq-'+f+r]=f"{f}{r}."
    W={'to':'to','takes':'takes','check':'check.','mate':'checkmate.','castle-k':'castles king side.','castle-q':'castles queen side.','becomes':'and becomes a','white':'White','black':'Black','the':'the','and-the':'and the','king':'king','on':'on',
     'x-centre':'takes the centre.','x-side':'strikes at the centre from the side.','x-develop':'develops.','x-aims':'aims at','x-attacks':'attacks the','x-defends':'defends the','x-pins':'pins the','x-toking':'to the king.','x-toqueen':'to the queen.','x-kicks':'kicks the','x-opens':'opens a line for the','x-long':'on to the long diagonal.','x-safe':'king to safety.','x-back':'takes back.','x-wins':'wins the','x-supports':'supports the centre.','x-escapes':'steps out of danger.','x-blocks':'blocks the check.','x-space':'gains space.','x-window':'gives the king a window.','x-queen-out':'the queen comes out.','x-openfile':'takes the open file.','x-seventh':'lands on the seventh rank.','x-passed':'the passed pawn marches.','x-kingup':'the king steps up.','x-threat':'and threatens the','x-weak':'the weakest square.','x-fork':'forks','x-discover':'discovered check.','x-double':'double check.','x-sac':'a sacrifice.','x-trade':'offers a trade.','x-newqueen':'a new queen.',
     'fb-correct':'Correct.','fb-try':'Try again.','fb-best':'Best move.','fb-good':'Good move.','fb-better':'There was something better.','fb-learned':'Line learned.','fb-solved':'Solved.','fb-your':'Your turn.','fb-watch':'Watch first.','fb-wwin':'White wins.','fb-bwin':'Black wins.','fb-draw':"It's a draw.",'fb-stale':'Stalemate.','fb-well':'Well done.','fb-hint':'Here is a hint.','fb-wmove':'White to move.','fb-bmove':'Black to move.','fb-held':'You held the draw.','fb-slip':'That lets him escape. Take it back and try again.','fb-plan':'That is the plan.','fb-notplan':'That is a different idea. Watch the plan again.','fb-won':'You won it.'}
    v.update(W); return v
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
def synth(text, vid, lang, speed=0.92):
    a,sr=k.create(phon(text,lang), voice=vid, speed=speed, lang=lang, is_phonemes=True); return np.asarray(a,dtype=np.float32), sr
def trim(a, sr, pad=0.03):
    m=np.abs(a); th=max(0.012, 0.03*m.max()); idx=np.where(m>th)[0]
    if not len(idx): return a
    s=max(0,idx[0]-int(pad*sr)); e=min(len(a),idx[-1]+int(pad*sr)); return a[s:e]
def mp3(a, sr, out, br='32k'):
    os.makedirs(os.path.dirname(out),exist_ok=True); sf.write('/tmp/tts_x.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/tts_x.wav','-ac','1','-b:a',br,out+'.tmp.mp3'],check=True); os.replace(out+'.tmp.mp3',out)
STATE='state.json'; st=json.load(open(STATE)) if os.path.exists(STATE) else {}
def save(): json.dump(st,open(STATE+'.tmp','w')); os.replace(STATE+'.tmp',STATE)
def do_vocab():
    V=vocab(); vh=h(json.dumps(V,sort_keys=True)); meta=json.load(open(SITE+'/vocab.json')) if os.path.exists(SITE+'/vocab.json') else {}
    for name,vid,lang in VOICES:
        if st.get('vocab/'+name)==vh and name in meta: continue
        t0=time.time(); chunks=[]; offs={}; pos=0; sr=24000; gap=np.zeros(int(0.16*sr),dtype=np.float32)
        for key,text in V.items():
            a,sr=synth(text,vid,lang,speed=1.0); a=trim(a,sr); pk=np.abs(a).max()
            if pk>0: a=a*(0.85/pk)
            offs[key]=[round(pos/sr,3), round(len(a)/sr,3)]; chunks+=[a,gap]; pos+=len(a)+len(gap)
        mp3(np.concatenate(chunks),sr,f'{SITE}/{name}/vocab.mp3','48k'); meta[name]=offs
        json.dump(meta,open(SITE+'/vocab.json','w'),separators=(',',':')); st['vocab/'+name]=vh; save()
        print(f'vocab {name} {len(V)} clips {pos/sr:.0f}s in {time.time()-t0:.0f}s',flush=True)
def says():
    d={}
    for f in ('say_ui.json','say_lessons.json','say_mnemo.json'):
        p=f'{CONTENT}/{f}'
        if os.path.exists(p):
            try: d[f]=json.load(open(p))
            except Exception as e: print('bad json',f,e,flush=True)
    return d
OTHER='state2.json'; REV=False
def other():
    try: return json.load(open(OTHER))
    except Exception: return {}
def next_job():
    d=says(); o=other()
    for name,vid,lang in VOICES:
        rev=REV and name=='emma'; files=('say_ui.json','say_lessons.json','say_mnemo.json')
        for f in (files[::-1] if rev else files):
            items=list(d.get(f,{}).items())
            for key,text in (items[::-1] if rev else items):
                k=f'{name}/{key}'
                if (st.get(k)!=h(text) and o.get(k)!=h(text)) or not os.path.exists(f'{SITE}/{name}/{key}.mp3'): return name,vid,lang,key,text
    return None
do_vocab(); n=0
while True:
    j=next_job()
    if not j:
        if os.path.exists('STOP'): break
        time.sleep(20); do_vocab(); continue
    name,vid,lang,key,text=j; t0=time.time()
    try:
        a,sr=synth(text,vid,lang); mp3(a,sr,f'{SITE}/{name}/{key}.mp3'); st[f'{name}/{key}']=h(text); save(); n+=1
        print(f'{name} {key} {len(a)/sr:.1f}s audio in {time.time()-t0:.1f}s',flush=True)
    except Exception as e:
        print('ERR',name,key,repr(e),flush=True); st[f'{name}/{key}']='ERR'+h(text); save(); time.sleep(1)
