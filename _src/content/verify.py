import chess, chess.engine, sys, json
sys.path.insert(0,'.')
from plans_src import P, GROUPS as PG
from endings_src import E, GROUPS as EG
eng=chess.engine.SimpleEngine.popen_uci('/usr/games/stockfish'); eng.configure({'Threads':2,'Hash':128})
LIM=chess.engine.Limit(time=1.2, depth=26)
def cp(score, color):
    s=score.pov(color)
    if s.is_mate(): return 100000-abs(s.mate()) if s.mate()>0 else -100000+abs(s.mate())
    return s.score()
def ev(b, color):
    if b.is_checkmate(): return -100000 if b.turn==color else 100000
    if b.is_game_over(): return 0
    return cp(eng.analyse(b,LIM)['score'], color)
def setup(it):
    b=chess.Board(it['fen']) if 'fen' in it else chess.Board()
    for s in it.get('moves','').split(): b.push_san(s)
    assert b.is_valid(), (it['id'], b.status())
    return b
okP=[]
print('=== PLANS')
for it in P:
    try:
        b=setup(it); col=chess.WHITE if it['side']=='w' else chess.BLACK
        assert b.turn==col, 'side to move mismatch'
        for g in it.get('ghost',[]): chess.parse_square(g[:2]); chess.parse_square(g[2:])
        if it.get('type')=='shot':
            line=it['line'].split(); msg=[]; good=True
            for k,s in enumerate(line):
                m=b.parse_san(s); assert b.san(m)==s, ('san',s,b.san(m))
                if k%2==0:
                    info=eng.analyse(b,LIM); e0=cp(info['score'],col); best=b.san(info['pv'][0])
                    b.push(m); em=ev(b,col); 
                    if not (e0-em<=60 or em>=400): good=False
                    msg.append(f"{s}:{em}(best {best}:{e0})")
                else: b.push(m)
            print(('OK  ' if good else 'BAD '),it['id'],'| final mate' if b.is_checkmate() else '|',' '.join(msg))
            if good: okP.append(it['id'])
        else:
            info=eng.analyse(b,LIM); e0=cp(info['score'],col); best=b.san(info['pv'][0]); res=[]; keep=[]
            for s in it['accept']:
                m=b.parse_san(s); b.push(m); em=ev(b,col); b.pop()
                ok=(e0-em<=90 or em>=250); res.append(f"{s}:{em}{'' if ok else ' XX'}")
                if ok: keep.append(s)
            print(('OK  ' if keep and keep[0]==it['accept'][0] else 'CHK ' if keep else 'BAD '),it['id'],f"best {best}:{e0} |",' '.join(res))
            if keep: okP.append(it['id'])
    except Exception as ex:
        print('ERR ',it['id'],repr(ex))
print(len(okP),'of',len(P),'plans ok')
print('=== ENDINGS'); okE=[]
for it in E:
    try:
        b=chess.Board(it['fen']); assert b.is_valid(), b.status()
        col=chess.WHITE if it['you']=='w' else chess.BLACK
        info=eng.analyse(b,chess.engine.Limit(time=2.5,depth=40)); e=cp(info['score'],col); pv=' '.join(b.variation_san(info['pv'][:6])) if info.get('pv') else ''
        ok = (e>=350) if it['goal']=='win' else (abs(e)<=90)
        tag='OK  ' if ok else ('FRC ' if it.get('force') else 'BAD ')
        print(tag,it['id'],it['goal'],e,'|',pv)
        if ok or it.get('force'): okE.append(it['id'])
    except Exception as ex:
        print('ERR ',it['id'],repr(ex))
print(len(okE),'of',len(E),'endings ok')
eng.quit()
