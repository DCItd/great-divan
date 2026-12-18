#!/usr/bin/env python3
"""Records the Sunday Letter sentence bank in each master's voice. Output: site/audio/letter/<master>/<key>.mp3"""
import json, os, re, subprocess, hashlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
R='/home/claude/gd'; BASE=R+'/site/audio/letter'
VOICE={'staunton':('bm_george','en-gb',0.9),'anderssen':('bm_lewis','en-gb',0.92),'morphy':('am_liam','en-us',0.95),'steinitz':('am_onyx','en-us',0.88),'lasker':('bm_daniel','en-gb',0.92)}
tok=Tokenizer(); k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
L=json.load(open(R+'/content/more.json'))['letter']
for w,(v,lang,sp) in VOICE.items():
    OUT=f'{BASE}/{w}'; os.makedirs(OUT,exist_ok=True); ST=OUT+'/state.json'; st=json.load(open(ST)) if os.path.exists(ST) else {}
    for key,x in L.items():
        h=hashlib.md5((x+v).encode()).hexdigest()[:8]; out=f'{OUT}/{key}.mp3'
        if st.get(key)==h and os.path.exists(out): continue
        a,sr=k.create(tok.phonemize(x,lang),voice=v,speed=sp,lang=lang,is_phonemes=True); a=np.asarray(a,dtype=np.float32)
        m=np.abs(a); idx=np.where(m>max(0.012,0.03*m.max()))[0]; a=a[max(0,idx[0]-int(.03*sr)):min(len(a),idx[-1]+int(.25*sr))]
        sf.write('/tmp/tts_let.wav',a,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/tts_let.wav','-ac','1','-b:a','40k',out+'.tmp.mp3'],check=True); os.replace(out+'.tmp.mp3',out)
        st[key]=h; json.dump(st,open(ST,'w')); print(w,key,round(len(a)/sr,1),flush=True)
print('done')
