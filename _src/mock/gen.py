#!/usr/bin/env python3
"""Ten phone-screen mockups of possible new add-ons for The Great Divan, as Design-canvas artboards.
Board picture and pieces are the app's own (uploaded as canvas assets)."""
import json, os, time, chess
R='/home/claude/gd/mock/project'; os.makedirs(R,exist_ok=True)
A={'board':'ab0c51299d2fded81b578014a7403d9b','wK':'014ca547749ade6922952ec730719c69','wQ':'1eafc40dba251829afa40f7739d2835b','wR':'41308ca436fda282ef58a1aad1e4aed1','wB':'8bda5038fad2cb45a7d51f98fae53982','wN':'84264480228fcbc479f47ae45f0c4d3f','wP':'26629f25e08603f8ba8ab041491a18d6','bK':'1bce1b310030d5a38915cb31af5a3d04','bQ':'4c59f94e849ec48eae8876a1e9d98537','bR':'784500f06ce73571bae4ef0afad78282','bB':'d78219223ab15ac399bb37e53fad6d5e','bN':'df978bf6f08cd34b8053a84992bacc76','bP':'1e7f650734b31c410f9312ba46db13e7'}
U=lambda k:'/_blob/'+A[k]
INK='#140c08'; PAPER='#f6ead0'; BRASS='#e3aa3c'; OX='#8f2b25'; FELT='#1f5c44'; GOOD='#57b386'; WOOD='#1b110b'; BAR='#2b1a10'; MUTE='#d9c9ab'; CREAM='#f4ead5'
F="font-family: 'Source Sans 3', system-ui, sans-serif"; B="font-family: Bangers, Impact, sans-serif; font-weight: 400; letter-spacing: .04em"
def ico(d,s=24,sw=2.2): return f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'
I={'cam':'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>','spk':'<path d="M4 10v4h4l5 4V6l-5 4zM16.5 9.2c1.4 1.5 1.4 4.1 0 5.6"/>','menu':'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
 'book':'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v13"/>','cannon':'<path d="M3 13.5l12-7 2.2 3.8-12 7z"/><circle cx="9" cy="17" r="3.5"/>','anvil':'<path d="M3 7h15c0 3-2 4.5-5 4.5V14l3.5 5H6.5L10 14v-2.5C6.5 11.5 4 10 3 7z"/>','crown':'<path d="M4 17L3 7.5l5 4 4-7 4 7 5-4-1 9.5zM4 20.5h16"/>','clock':'<path d="M2.5 8.5h19v11h-19z"/><circle cx="7.5" cy="14" r="2.8"/><circle cx="16.5" cy="14" r="2.8"/>',
 'bulb':'<path d="M9.5 18h5M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>','next':'<path d="M5 5l10 7-10 7zM19 5v14"/>','prev':'<path d="M19 5L9 12l10 7zM5 5v14"/>','mic':'<path d="M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4"/>','play':'<path d="M7 5l12 7-12 7z"/>','share':'<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>','copy':'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V5a1 1 0 011-1h11"/>','print':'<path d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z"/>','door':'<path d="M6 21V4h12v17M4 21h16M14.5 12.5v.01"/>','user':'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'}
def top(): return f'<div style="height: 52px; flex: none; display: flex; align-items: center; gap: 4px; padding: 0 8px 0 14px; background: {BAR}; border-bottom: 3px solid #000"><div style="{B}; font-size: 25px; color: {BRASS}; margin-right: auto">The Great Divan</div>'+''.join(f'<button aria-label="{a}" style="width: 44px; height: 44px; border: 0; background: none; color: {CREAM}; display: grid; place-items: center">{ico(I[k])}</button>' for k,a in (('cam','Photo of a board'),('spk','Read aloud'),('menu','Menu')))+'</div>'
def tabs(act):
    t=''
    for k,ic_,lab in (('s','book','Story'),('o','cannon','Openings'),('m','anvil','Middle'),('e','crown','Endgame'),('p','clock','Play')):
        on=k==act; t+=f'<button style="border: 0; background: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; height: 60px; {F}; font-size: 12.5px; font-weight: 600; color: {BRASS if on else MUTE}; border-top: 4px solid {BRASS if on else "transparent"}">{ico(I[ic_],26)}{lab}</button>'
    return f'<div style="flex: none; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); background: {BAR}; border-top: 3px solid #000">{t}</div>'
def head(kicker,name): return f'<div style="padding: 12px 18px 0"><div style="font-size: 13.5px; font-weight: 700; color: {MUTE}">{kicker}</div><h1 style="margin: 0; {B}; font-size: 34px; line-height: 1.08; color: {BRASS}; text-shadow: 2px 2px 0 #000">{name}</h1></div>'
def pos_of(b): return {chess.square_name(s):('w' if p.color else 'b')+p.symbol().upper() for s,p in b.piece_map().items()}
def play(san):
    b=chess.Board()
    for m in san.split(): b.push_san(m)
    return pos_of(b)
def board(pos,S,label,ghost=0,marks=(),dots=(),small=False,path=()):
    h=f'<img src="{U("board")}" alt="" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block">'
    xy=lambda s:((ord(s[0])-97)*12.5,(8-int(s[1]))*12.5)
    for s in marks:
        x,y=xy(s); h+=f'<div style="position: absolute; left: {x}%; top: {y}%; width: 12.5%; height: 12.5%; background: #f2b83073"></div>'
    for s,p in sorted(pos.items()):
        x,y=xy(s); fl='' if p[0]=='w' else '; filter: drop-shadow(0 0 1px #f6ead0) drop-shadow(0 0 1px #f6ead0)'
        op=f'; opacity: {ghost}' if ghost and s not in dict(dots) else ''
        h+=f'<img src="{U(p)}" alt="" style="position: absolute; left: {x}%; top: {y}%; width: 12.5%; height: 12.5%{fl}{op}">'
    for s,n in path:
        x,y=xy(s); h+=f'<div style="position: absolute; left: {x+3.1}%; top: {y+3.1}%; width: 6.3%; height: 6.3%; box-sizing: border-box; border-radius: 50%; background: {BRASS}; border: 1.5px solid #000; color: {INK}; font-size: 12px; font-weight: 700; line-height: 1; display: grid; place-items: center">{n}</div>'
    for s,n in dots:
        x,y=xy(s); h+=f'<div style="position: absolute; left: {x+7.4}%; top: {y+0.6}%; width: 4.6%; height: 4.6%; border-radius: 50%; background: {BRASS}; border: 1.5px solid #000; color: {INK}; font-size: 11px; font-weight: 700; line-height: 1; display: grid; place-items: center">{n}</div>'
    return f'<div role="img" aria-label="{label}" style="position: relative; width: {S}px; height: {S}px; flex: none; {"border: 2px solid #000" if small else "margin: 0 auto; border: 3px solid #000; box-shadow: 0 0 0 3px #b9831f, 5px 5px 0 3px #000"}">{h}</div>'
def panel(inner,extra=''): return f'<div style="background: {PAPER}; color: {INK}; border: 3px solid {INK}; border-radius: 12px; box-shadow: 4px 4px 0 #000; padding: 12px 14px; {extra}">{inner}</div>'
def btn(label,pri=False,icon=None): return f'<button style="flex: 1; min-height: 48px; padding: 4px 10px; border-radius: 12px; border: 2.5px solid {INK}; background: {BRASS if pri else PAPER}; color: {INK}; {F}; font-size: 17px; font-weight: 700; white-space: nowrap; box-shadow: 3px 3px 0 #000; display: inline-flex; align-items: center; justify-content: center; gap: 8px">{ico(I[icon],20) if icon else ""}{label}</button>'
def bar(label,val,pct,col,mt=10): return f'<div style="margin-top: {mt}px"><div style="display: flex; justify-content: space-between; gap: 10px; font-size: 14.5px; font-weight: 700; line-height: 1.2"><span>{label}</span><span style="white-space: nowrap">{val}</span></div><div style="height: 14px; border-radius: 7px; border: 1.5px solid {INK}; background: #0000001a; overflow: hidden; margin-top: 4px"><div style="height: 100%; width: {pct}%; background: {col}; border-right: 1.5px solid {INK}"></div></div></div>'
T18='font-weight: 700; font-size: 18px; line-height: 1.25'
KICK=f'font-size: 13.5px; font-weight: 700; color: {OX}'
def chip(t,on=False,dark=False):
    bg=FELT if on else ('#3d2616' if dark else '#fffaf0'); fg='#fff' if on else (CREAM if dark else INK)
    return f'<button style="flex: 1; min-height: 44px; padding: 2px 4px; border-radius: 22px; border: 2px solid {"#000" if dark else INK}; background: {bg}; color: {fg}; {F}; font-size: 15px; font-weight: 700; white-space: nowrap">{t}</button>'
def page(title,act,body):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Bangers&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#8f2b25}}a:hover{{color:#5a1a16}}
</style>
</helmet>
<div style="width: 390px; height: 844px; box-sizing: border-box; display: flex; flex-direction: column; background: {WOOD}; color: {CREAM}; {F}; font-size: 17px; line-height: 1.35; overflow: hidden">
{top()}
<div style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 12px; padding-bottom: 14px">
{body}
</div>
{tabs(act)}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
'''
PAD='padding: 0 16px; display: flex; flex-direction: column; gap: 12px'
P={}
# 1 The Champions' Table: the Immortal Game before 18.Bd6
pos1=play('e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2')
P['Main']=("The Champions' Table",'p',head('Guess the move',"The Champions' Table")+board(pos1,326,'The Immortal Game after 17 moves, White to play',marks=('f6','b2'))+
 f'<div style="{PAD}">'+panel(f'<div style="{KICK}">Anderssen v Kieseritzky · London, 1851</div><div style="{T18}">The Immortal Game, move 18</div><div style="font-size: 15.5px; margin-top: 2px">White to play. What did Anderssen choose? He is about to give up both rooks.</div>'+bar('Moves you matched','11 of 17',65,GOOD))+
 f'<div style="display: flex; gap: 10px">{btn("Hint",icon="bulb")}{btn("Show his move",pri=True)}</div></div>')
# 2 My Leaks
pos2=play('e4 e5 Nf3 Nc6 Bc4 Bc5')
spark=f'<svg role="img" aria-label="Rating line rising, with a forecast band for the next four weeks" width="100%" height="46" viewBox="0 0 320 64" preserveAspectRatio="none"><polygon points="200,28 320,8 320,44 200,34" fill="{GOOD}" fill-opacity=".45"/><polyline points="0,50 30,46 60,53 90,42 120,44 150,36 180,38 200,31" fill="none" stroke="{INK}" stroke-width="4"/><polyline points="200,31 320,25" fill="none" stroke="{FELT}" stroke-width="4" stroke-dasharray="10 8"/></svg>'
P['Leaks']=('My Leaks','o',head('From your public Lichess games · sample numbers','My Leaks')+
 f'<div style="{PAD}">'+panel(f'<div style="{T18}">Your last 100 games</div>'+bar('Italian, move 4: d3, not c3','lost 7 of 9',78,OX)+bar('Sicilian: off-book by move 4','lost 6 of 10',60,OX)+bar('Queen out early as Black','lost 5 of 6',83,OX)+bar('London System','won 8 of 11',73,GOOD))+
 panel(f'<div style="display: flex; gap: 12px; align-items: center">{board(pos2,112,"Italian Game after three moves, White to play",marks=("c3",),small=True)}<div style="flex: 1; min-width: 0"><div style="{KICK}">Your worst leak</div><div style="font-size: 15.5px; line-height: 1.3">Italian, move 4. You played <b>d3</b> nine times and lost seven. Your line goes <b>c3</b>.</div></div></div>')+
 panel(f'<div style="display: flex; align-items: center; gap: 12px"><div style="flex: 1; min-width: 0"><div style="font-weight: 700">Rating forecast</div><div style="font-size: 14.5px; line-height: 1.25">About 1,480 in four weeks, likely 1,440 to 1,520.</div></div><div style="flex: none; width: 116px">{spark}</div></div>')+
 f'<div style="display: flex">{btn("Drill my worst leak",pri=True,icon="play")}</div></div>')
# 3 The Regulars
def reg(pc,name,lvl,quote,line,col,rec,pct): return panel(f'<div style="display: flex; gap: 12px; align-items: center"><div style="flex: none; width: 58px; height: 58px; border-radius: 50%; border: 3px solid {INK}; background: {col}; display: grid; place-items: center"><img src="{U(pc)}" alt="" style="width: 46px; height: 46px"></div><div style="flex: 1; min-width: 0"><div style="{B}; font-size: 24px; line-height: 1.05">{name}</div><div style="{KICK}">{lvl}</div><div style="font-size: 14.5px; line-height: 1.25; font-style: italic">{quote}</div><div style="font-size: 14.5px; line-height: 1.25">{line}</div></div><button aria-label="Sit down with {name}" style="flex: none; width: 50px; height: 50px; border-radius: 50%; border: 2.5px solid {INK}; background: {BRASS}; color: {INK}; box-shadow: 3px 3px 0 #000; display: grid; place-items: center">{ico(I["play"],22)}</button></div>'+bar('Your record',rec,pct,GOOD,8))
P['Regulars']=('The Regulars','p',head('Opponents who play like people, slips included','The Regulars')+
 f'<div style="{PAD}">'+reg('wN','The Gambler','Club strength: about 1100','&ldquo;Take the pawn. I dare you.&rdquo;','Gives up pawns to attack and forgets his own king.','#c9503f','won 7 of 10',70)+reg('wR','The Wall','Club strength: about 1500','&ldquo;I can wait all night.&rdquo;','Trades everything and waits for you to over-reach.','#3f8f6a','won 4 of 10',40)+reg('wB','The Trickster','Club strength: about 1900','&ldquo;I know your favourite line.&rdquo;','Sets the traps hidden in the lines you play most.','#5b76b8','won 1 of 6',17)+'</div>')
# 4 Table Mode
pos4=play('e4 e5 Nf3 Nc6 Bc4')
dots=''.join(f'<span style="width: 14px; height: 14px; border-radius: 50%; border: 2px solid {INK}; background: {OX if i<3 else "transparent"}"></span>' for i in range(5))
P['TableMode']=('Table Mode','o',head('Beside a real board','Table Mode')+
 f'<div style="flex: 1; {PAD}">'+panel(f'<div style="font-size: 16px; font-weight: 700; color: {OX}">Italian Game · White to move</div><div style="{B}; font-size: 66px; line-height: 1.02; margin: 8px 0">Bishop<br>to c4</div><div style="font-size: 22px; font-weight: 600; line-height: 1.25">It aims at f7, the weakest square.</div><div style="display: flex; gap: 14px; align-items: center; margin-top: 18px">{board(pos4,124,"The board after bishop to c4",marks=("f1","c4"),small=True)}<div style="flex: 1; min-width: 0"><div role="img" aria-label="Move 3 of 5" style="display: flex; gap: 7px; align-items: center">{dots}</div><div style="font-size: 15px; font-weight: 700; margin-top: 6px">Move 3 of 5</div><div style="font-size: 14.5px; line-height: 1.25; margin-top: 4px">Your board should now look like this.</div></div></div>','flex: 1; display: flex; flex-direction: column; justify-content: center')+
 f'<div style="display: flex; gap: 10px">{btn("Back",icon="prev")}{btn("Again")}{btn("Next",pri=True,icon="next")}</div>'+
 f'<div style="display: flex; gap: 12px; align-items: center; font-size: 15.5px; line-height: 1.3"><span style="flex: none; width: 46px; height: 46px; border-radius: 50%; background: {FELT}; border: 2.5px solid #000; display: grid; place-items: center; color: #fff">{ico(I["mic"])}</span><span>Listening. Say &ldquo;next&rdquo;, &ldquo;back&rdquo; or &ldquo;again&rdquo;, so your hands stay on the pieces.</span></div></div>')
# 5 Memory Palace
I['flame']='<path d="M12 3c1 3.2 4.5 4.8 4.5 9a4.5 4.5 0 01-9 0c0-1.7.7-2.9 1.8-4 .2 1.2.8 2 1.7 2.4C10.6 8 11 5.5 12 3z"/>'
I['dial']='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
def room(name,what,n,on=False): return f'<button style="text-align: left; min-height: 76px; padding: 8px 10px; border-radius: 10px; border: 2.5px solid {INK}; background: {BRASS if on else PAPER}; color: {INK}; {F}; box-shadow: 3px 3px 0 #000"><div style="{B}; font-size: 20px; line-height: 1.05">{name}</div><div style="font-size: 13.5px; font-weight: 600; line-height: 1.25">{what}</div><div style="font-size: 13px; font-weight: 700; color: {INK if on else OX}; line-height: 1.25">{n}</div></button>'
def tile(ic_,obj,opn): return f'<div style="border: 2px solid {INK}; border-radius: 10px; background: #fffaf0; padding: 8px 5px; display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center"><div style="color: {OX}; height: 30px">{ico(I[ic_],30,2)}</div><div style="font-size: 13.5px; font-weight: 700; line-height: 1.2">{obj}</div><div style="font-size: 13px; font-weight: 600; line-height: 1.2; color: {OX}">{opn}</div></div>'
P['Palace']=('Memory Palace','o',head('Every chapter is a room of the Divan','Memory Palace')+
 f'<div style="{PAD}"><div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">{room("The Front Door","The cigar divan","4 lines")}{room("The Gun Room","The gate of f7","8 lines · 3 due",True)}{room("The Library","The Spanish torture","8 lines · 1 due")}{room("The Card Room","Gambit fever","12 lines")}{room("The Back Stairs","The sidewinder","13 lines · 2 due")}{room("The Wine Cellar","Walls and trenches","11 lines")}</div>'+
 f'<div style="font-size: 14px; color: {MUTE}">Five more rooms upstairs.</div>'+
 panel(f'<div style="{T18}">In the Gun Room</div><div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 8px">{tile("cannon","Cannon on the mantel","Italian Game")}{tile("flame","Burning knight","Fried Liver Attack")}{tile("dial","Silent clock","Giuoco Pianissimo")}</div>'+bar('Rooms you can walk from memory','2 of 11',18,GOOD,12))+
 f'<div style="display: flex">{btn("Walk the rooms · 6 due",pri=True,icon="door")}</div></div>')
# 6 Cool Head
def pace(t,on=False): return f'<div style="flex: 1; text-align: center; padding: 5px 4px; border-radius: 18px; border: 2px solid {BRASS if on else "#6b4a2a"}; background: {BRASS if on else "transparent"}; color: {INK if on else CREAM}; font-size: 15px; font-weight: 700">{t}</div>'
P['CoolHead']=('Cool Head','p',head('A pause when the game turns','Cool Head')+
 f'<div style="flex: 1; {PAD}; gap: 14px"><div style="font-size: 17px; text-align: center">Two slips in a row. Thirty seconds, then back to the board.</div>'+
 f'<div role="img" aria-label="Breathing ring, six seconds left" style="width: 236px; height: 236px; flex: none; margin: 0 auto; border-radius: 50%; border: 3px solid {BRASS}; display: grid; place-items: center"><div style="width: 172px; height: 172px; border-radius: 50%; border: 3px solid {BRASS}; background: #e3aa3c33; display: grid; place-items: center"><div style="width: 106px; height: 106px; border-radius: 50%; background: {BRASS}; border: 3px solid #000; display: grid; place-items: center; color: {INK}; {B}; font-size: 48px">6</div></div></div>'+
 f'<div style="{B}; font-size: 32px; line-height: 1.1; color: {BRASS}; text-align: center; text-shadow: 2px 2px 0 #000">Breathe out, slowly</div>'+
 f'<div style="display: flex; gap: 8px; padding: 0 20px">{pace("In · 4")}{pace("Hold · 2")}{pace("Out · 6",True)}</div>'+
 panel(f'<div style="font-weight: 700">How do you feel now?</div><div style="display: flex; gap: 8px; margin-top: 8px">{chip("Calm",True)}{chip("Tense")}{chip("Annoyed")}</div>')+
 f'<div style="display: flex; gap: 10px">{btn("Skip")}{btn("Back to the board",pri=True)}</div></div>')
# 7 Blindfold Ladder
pos7=pos_of(chess.Board('3q1rk1/4bppp/2N5/8/4P3/8/5PPP/4R1K1 b - - 0 1'))
steps=''.join(f'<div style="flex: 1; height: 12px; border-radius: 6px; border: 2px solid #000; background: {BRASS if i<3 else "#3d2616"}"></div>' for i in range(8))
P['Blindfold']=('Blindfold Ladder','m',head('See the board without looking','Blindfold Ladder')+
 f'<div role="img" aria-label="Step 3 of 8" style="padding: 0 18px; display: flex; gap: 6px; align-items: center">{steps}<div style="font-size: 14px; font-weight: 700; color: {MUTE}; margin-left: 6px; white-space: nowrap">Step 3 of 8</div></div>'+
 board(pos7,314,'Board with the pieces fading out; the knight has gone from f3 to e5 to c6',ghost=.3,dots=(('c6','3'),),path=(('f3','1'),('e5','2')))+
 f'<div style="{PAD}">'+panel(f'<div style="{T18}">The knight went f3, e5, c6.</div><div style="font-size: 16px">The other pieces are fading. Which black piece does it attack now?</div><div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 10px">'+''.join(f'<button style="min-height: 46px; padding: 2px; border-radius: 10px; border: 2.5px solid {INK}; background: #fffaf0; color: {INK}; {F}; font-size: 15.5px; font-weight: 700; box-shadow: 2px 2px 0 #000">{t}</button>' for t in ('Queen','Bishop','Both','Neither'))+'</div>')+
 f'<div style="font-size: 14px; color: {MUTE}">Each step hides a little more, until you play a whole opening unseen.</div></div>')
# 8 Describe the Board
wave=''.join(f'<span style="width: 4px; height: {h}px; border-radius: 2px; background: {OX}"></span>' for h in (8,14,20,12,17,9))
P['Describe']=('Describe the Board','p',head('Hear the whole position','Describe the Board')+
 f'<div style="{PAD}"><div style="display: flex">{btn("Read the board aloud",pri=True,icon="spk")}</div>'+
 f'<div style="display: flex; gap: 8px">{chip("Whole board",True)}{chip("My pieces",dark=True)}{chip("Threats",dark=True)}</div>'+
 panel(f'<div style="display: flex; align-items: center; gap: 10px"><div style="{KICK}">Being read now</div><div aria-hidden="true" style="display: flex; align-items: center; gap: 3px; height: 20px">{wave}</div></div><div style="font-size: 18px; line-height: 1.38; margin-top: 4px"><b>White:</b> king g1, queen d1, rook e1, knight f3, pawns e4, f2, g2, h2.<br><b>Black:</b> king g8, queen d8, rook f8, bishop e7, pawns e5, f7, g7, h7.<br>White to move. Material is level.</div>')+
 panel('<div style="font-weight: 700">Or ask a question</div><div style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px">'+''.join(f'<button style="text-align: left; min-height: 46px; padding: 4px 12px; border-radius: 10px; border: 2px solid {INK}; background: #fffaf0; color: {INK}; {F}; font-size: 16.5px; font-weight: 600">{t}</button>' for t in ('Where is my queen?','What attacks e5?','What changed since my move?'))+'</div>')+
 f'<div style="display: flex; gap: 12px; align-items: center; font-size: 15.5px; line-height: 1.3"><button aria-label="Hold to ask" style="flex: none; width: 54px; height: 54px; border-radius: 50%; background: {FELT}; border: 2.5px solid #000; display: grid; place-items: center; color: #fff">{ico(I["mic"],26)}</button><span>Hold to ask in your own words. Works with VoiceOver.</span></div></div>')
# 9 A Friend at the Table
pos9=play('e4 e5 Nf3 Nc6')
P['Friend']=('A Friend at the Table','p',head('One link, no accounts','A Friend at the Table')+
 f'<div style="{PAD}">'+panel(f'<div style="{T18}">Your table is open</div><div style="margin-top: 8px; padding: 9px 12px; border: 2px dashed {INK}; border-radius: 10px; background: #fffaf0; font-size: 16px; font-weight: 700">great-divan/#table=K7QF</div><div style="display: flex; gap: 10px; margin-top: 10px">{btn("Copy",icon="copy")}{btn("Send link",pri=True,icon="share")}</div>')+'</div>'+
 board(pos9,292,'Game in progress after e4, e5, knight f3, knight c6',marks=('b8','c6'))+
 f'<div style="{PAD}; gap: 10px"><div style="display: flex; gap: 12px; align-items: center; font-size: 16px; line-height: 1.3"><span style="flex: none; width: 42px; height: 42px; border-radius: 50%; background: {FELT}; border: 2.5px solid #000; display: grid; place-items: center; color: #fff">{ico(I["user"],22)}</span><span><b>Sam has sat down.</b> You are White, and it is your move.</span></div><div style="display: flex; gap: 8px">{chip("Good move",dark=True)}{chip("Rematch",dark=True)}{chip("Leave",dark=True)}</div></div>')
# 10 Pocket Cards
posF=play('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5')
CARD=f'flex: 1; min-width: 0; border-radius: 10px; border: 2.5px solid {INK}; padding: 8px 10px; display: flex; flex-direction: column; gap: 4px; box-shadow: 3px 3px 0 #000'
LAB=f'font-size: 12.5px; font-weight: 700; color: {OX}'
def chk(t,on): return f'<label style="display: flex; gap: 10px; align-items: center; min-height: 44px"><input type="checkbox" {"checked=\"checked\" " if on else ""}style="flex: none; width: 22px; height: 22px; margin: 0; accent-color: {FELT}"><span>{t}</span></label>'
sheet='<svg aria-hidden="true" width="74" height="96" viewBox="0 0 74 96"><rect x="1.5" y="1.5" width="71" height="93" rx="3" fill="#fffaf0" stroke="#140c08" stroke-width="2"/>'+''.join(f'<rect x="{7+c*31}" y="{7+r*21.5}" width="29" height="18" rx="2" fill="none" stroke="#140c08" stroke-width="1.2" stroke-dasharray="3 2.5"/>' for r in range(4) for c in range(2))+'</svg>'
P['Cards']=('Pocket Cards','o',head('Print your lines and carry them','Pocket Cards')+
 f'<div style="{PAD}">'+panel(f'<div style="{T18}">Card 1 of 12</div><div style="display: flex; gap: 10px; margin-top: 8px"><div style="{CARD}; background: #fffaf0"><div style="{LAB}">Front</div>{board(posF,112,"Fried Liver position, White to play move 6",marks=("f6","d5"),small=True)}<div style="{B}; font-size: 20px; line-height: 1.08">Fried Liver Attack</div><div style="font-size: 14px; line-height: 1.25">White to play. What now?</div></div><div style="{CARD}; background: #ecdcb8"><div style="{LAB}">Back</div><div style="{B}; font-size: 30px; line-height: 1.05">6. Nxf7</div><div style="font-size: 14px; line-height: 1.3">The knight crashes through the gate on f7. The king has to take it.</div><div style="{LAB}; margin-top: 4px">Then</div><div style="font-size: 14px; line-height: 1.3">Queen to f3, check. The king is dragged into the street.</div></div></div>')+
 panel(f'<div style="display: flex; gap: 12px; align-items: center"><div style="flex: 1; min-width: 0"><div style="font-weight: 700">What goes on the cards</div><div style="display: flex; flex-direction: column; font-size: 16px; line-height: 1.25">{chk("Lines due this week (6)",True)}{chk("Lines from My web (4)",True)}{chk("A comic panel on each back",False)}</div></div><div style="flex: none">{sheet}</div></div>')+
 f'<div style="display: flex">{btn("Make the sheets to print",pri=True,icon="print")}</div></div>')
order=['Main','Leaks','Regulars','TableMode','Palace','CoolHead','Blindfold','Describe','Friend','Cards']
names={'Main':"1 The Champions' Table",'Leaks':'2 My Leaks','Regulars':'3 The Regulars','TableMode':'4 Table Mode','Palace':'5 Memory Palace','CoolHead':'6 Cool Head','Blindfold':'7 Blindfold Ladder','Describe':'8 Describe the Board','Friend':'9 A Friend at the Table','Cards':'10 Pocket Cards'}
stick={'Main':("Guess each move of the famous games tied to Simpson's Divan, on the board the app is drawn from. Why: recalling a move yourself fixes it in memory far better than watching it. Build: small.",'green'),
 'Leaks':("Reads your own public Lichess games, finds the openings and moves where you lose most, and turns each one into a drill. Why: serious study aimed at your own weak spots is the strongest known predictor of chess skill. Build: medium.",'blue'),
 'Regulars':("Opponents with characters who choose the moves real players choose at 1100, 1500 and 1900, mistakes included. Why: engines trained on human games predict human moves far better than Stockfish does. Build: medium.",'blue'),
 'TableMode':("The phone lies beside a real board and gives each move in huge type and by voice. You say next, back or again. Why: hands on real pieces, eyes off the screen. Build: small, the voices and listening already exist.",'green'),
 'Palace':("Each chapter becomes a room of the Divan and each opening an object in it. Walking the rooms is the review. Why: the method of loci took beginners close to memory-athlete recall after six weeks. Build: medium, needs room drawings.",'blue'),
 'CoolHead':("After two slips in a row the game offers a thirty-second breathing pause and a feelings check. Why: two minutes of slow breathing with long out-breaths before a decision task held stress down and raised correct answers. Build: small.",'green'),
 'Blindfold':("Eight steps that hide more of the board each time, from one knight's path to a whole opening played unseen. Why: trains the mental board that every calculation runs on. Build: medium.",'blue'),
 'Describe':("One tap, or a spoken question, reads the position aloud piece by piece. Why: makes every board usable without sight, the way Lichess blind mode does. Build: small, the spoken piece and square words already exist.",'green'),
 'Friend':("Play a friend anywhere from one link, with no accounts. Why: a learner keeps going when someone is across the table. Build: large. It needs a small relay service to pass the moves, the only idea here that adds a moving part.",'orange'),
 'Cards':("Prints your due lines and My web lines as cut-out flash cards, question on the front and answer on the back. Why: self-testing beats re-reading, and paper works with the phone off. Build: small.",'green')}
boards={}; notes={}
for i,k in enumerate(order):
    title,act,body=P[k]; open(f'{R}/{k}.dc.html','w').write(page(title,act,body))
    col,row=i%5,i//5; x=col*470; y=row*1340
    boards[f'{k}.dc.html']={'x':x,'y':y,'w':390,'h':844,'title':names[k]}
    notes[f'n{i+1}']={'x':x,'y':y+880,'w':390,'text':stick[k][0],'fill':stick[k][1],'size':22}
notes['t']={'x':0,'y':-300,'text':'Ten new add-ons for The Great Divan','kind':'title1','maxW':2270}
idx={'v':3,'createdOnFiles':{'v':1,'at':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())},'title':'Great Divan: 10 new add-on ideas','launch':{'view':'canvas'},'pages':[],'boards':boards,'order':[f'{k}.dc.html' for k in order],'notes':notes,'designSystems':[]}
json.dump(idx,open(f'{R}/canvas.json','w'),indent=1)
print({k:os.path.getsize(f'{R}/{k}.dc.html') for k in order})
