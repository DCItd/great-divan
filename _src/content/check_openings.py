import chess, json, sys
sys.path.insert(0,'.')
from openings_src import O, SCENE, CHAPTERS
names=json.load(open('/home/claude/chess/openings.json'))
bad=0; ids=set(); fams={c[0] for c in CHAPTERS}
for (i,title,fam,side,mv,idea) in O:
    assert i not in ids, i; ids.add(i); assert fam in fams, fam
    b=chess.Board(); sans=mv.split(); ok=True
    for k,s in enumerate(sans):
        try:
            m=b.parse_san(s)
            if b.san(m)!=s: print('  SAN differs',i,s,'->',b.san(m)); 
            b.push(m)
        except Exception as e:
            print('ILLEGAL',i,k,s,e); ok=False; bad+=1; break
    if not ok: continue
    nm=None
    for k in range(len(sans),0,-1):
        nm=names.get(' '.join(sans[:k]))
        if nm: break
    # last ply belongs to? count user moves
    um=sum(1 for k in range(len(sans)) if (k%2==0)==(side=='w'))
    print(f"{i:22s} {side} u{um:2d} p{len(sans):2d} | {title:38s} | {nm} (@{k})")
print(len(O),'openings, bad',bad)
