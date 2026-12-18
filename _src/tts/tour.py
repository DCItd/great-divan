#!/usr/bin/env python3
"""Records the walk-through: each master has his own fixed voice. Output: site/audio/tour/<key>.mp3"""
import json, os, re, subprocess, hashlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
R='/home/claude/gd'; OUT=R+'/site/audio/tour'; os.makedirs(OUT,exist_ok=True)
VOICE={'staunton':('bm_george','en-gb',0.9),'anderssen':('bm_lewis','en-gb',0.92),'morphy':('am_liam','en-us',0.95),'steinitz':('am_onyx','en-us',0.88),'lasker':('bm_daniel','en-gb',0.92)}
tok=Tokenizer(); k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
ST=OUT+'/state.json'; st=json.load(open(ST)) if os.path.exists(ST) else {}
for c in json.load(open(R+'/content/tour.json')):
    v,lang,sp=VOICE[c['w']]; h=hashlib.md5((c['x']+v).encode()).hexdigest()[:8]; out=f"{OUT}/{c['k']}.mp3"
    if st.get(c['k'])==h and os.path.exists(out): continue
    a,sr=k.create(tok.phonemize(c['x'],lang),voice=v,speed=sp,lang=lang,is_phonemes=True); a=np.asarray(a,dtype=np.float32)
    m=np.abs(a); idx=np.where(m>max(0.012,0.03*m.max()))[0]; a=a[max(0,idx[0]-int(.03*sr)):min(len(a),idx[-1]+int(.05*sr))]
    sf.write('/tmp/tts_tour.wav',a,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/tts_tour.wav','-ac','1','-b:a','40k',out+'.tmp.mp3'],check=True); os.replace(out+'.tmp.mp3',out)
    st[c['k']]=h; json.dump(st,open(ST,'w')); print(c['k'],c['w'],round(len(a)/sr,1),'s',flush=True)
print('tour clips',len([f for f in os.listdir(OUT) if f.endswith('.mp3')]))
