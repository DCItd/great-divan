import chess, json, sys, re
sys.path.insert(0,'.')
from openings_src import O, SCENE, CHAPTERS
from plans_src import P, GROUPS as PG
from endings_src import E, GROUPS as EG
from plots_src import OP, EP
assert set(OP)=={o[0] for o in O}, set(OP)^{o[0] for o in O}
assert set(EP)=={e['id'] for e in E}, set(EP)^{e['id'] for e in E}
say={}
out={'openings':{'chapters':[],'items':{}},'plans':{'groups':[],'items':{}},'endings':{'groups':[],'items':{}}}
for cid,title,story in CHAPTERS:
    out['openings']['chapters'].append({'id':cid,'title':title,'story':story,'scene':SCENE[cid],'items':[o[0] for o in O if o[2]==cid]})
    say['ch-'+cid]=f"{title}. {story}"
for (i,title,fam,side,mv,idea) in O:
    out['openings']['items'][i]={'t':title,'f':fam,'s':side,'m':mv.split(),'idea':idea,'plot':OP[i]}
    say['o-'+i]=f"{title}. {OP[i]} {idea}"
for gid,title,story in PG:
    out['plans']['groups'].append({'id':gid,'title':title,'story':story,'items':[p['id'] for p in P if p['group']==gid]})
    say['pg-'+gid]=f"{title}. {story}"
for p in P:
    b=chess.Board(p['fen']) if 'fen' in p else chess.Board()
    for s in p.get('moves','').split(): b.push_san(s)
    it={'t':p['name'],'g':p['group'],'s':p['side'],'fen':b.fen(),'idea':p['idea']}
    if p.get('type')=='shot': it['line']=p['line'].split()
    else: it['accept']=p['accept']; it['ghost']=p['ghost']; it['beats']=p['beats']
    out['plans']['items'][p['id']]=it
    say['p-'+p['id']]=f"{p['name']}. {p['idea']}"+((' '+' '.join(p['beats'])) if 'beats' in p else '')
for gid,title,story in EG:
    out['endings']['groups'].append({'id':gid,'title':title,'story':story,'items':[e['id'] for e in E if e['group']==gid]})
    say['eg-'+gid]=f"{title}. {story}"
for e in E:
    it={'t':e['name'],'g':e['group'],'fen':e['fen'],'s':e['you'],'goal':e['goal'],'how':e['how'],'idea':e['idea'],'plot':EP[e['id']]}
    if 'n' in e: it['n']=e['n']
    out['endings']['items'][e['id']]=it
    goal='Your task: win.' if e['goal']=='win' else 'Your task: hold the draw.'
    say['e-'+e['id']]=f"{e['name']}. {EP[e['id']]} {e['idea']}"
from mnemo_src import MN
mnsay={}; miss=[]
for k,grp in (('o','openings'),('p','plans'),('e','endings')):
    for i,it in out[grp]['items'].items():
        m=MN.get(k+'-'+i)
        if not m: miss.append(k+'-'+i); continue
        it['mn']={'l':m[0],'p':m[1].split(),'a':m[2].split(),'x':m[3],'n':m[4]}; mnsay['mn-'+k+'-'+i]=m[0]
extra=[k for k in MN if 'mn-'+k not in mnsay]
assert not miss and not extra,(miss,extra)
json.dump(mnsay,open('say_mnemo.json','w'),indent=0,ensure_ascii=False)
json.dump(out,open('../site/data/lessons.json','w'),separators=(',',':'),ensure_ascii=False)
json.dump(say,open('say_lessons.json','w'),indent=0,ensure_ascii=False)
w=sum(len(v.split()) for v in say.values())
print(len(out['openings']['items']),len(out['plans']['items']),len(out['endings']['items']),'| narration clips',len(say),'words',w)
