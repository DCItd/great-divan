#!/usr/bin/env python3
"""Twenty small comic panels, one per chapter or group, drawn from a few props and the chess pieces.
Each becomes <symbol id="sc-..." viewBox="0 0 240 96"> in the page."""
INK='#140c08'
def pc(code,x,y,s=44,flip=False,rot=0):
    t=f'translate({x} {y})'
    if rot: t+=f' rotate({rot} {s/2} {s/2})'
    if flip: t+=f' translate({s} 0) scale(-1 1)'
    return f'<image href="img/p/{code}.svg" width="{s}" height="{s}" transform="{t}"/>'
def g(inner,t='',extra=''): return f'<g transform="{t}" {extra}>{inner}</g>' if t or extra else inner
CANNON=f'<path d="M2 16L46 2L50 14L6 28Z" fill="#4a4440"/><path d="M40 0l10 -3l5 18l-10 3z" fill="#2b2622"/><circle cx="16" cy="30" r="12" fill="#b9831f"/><circle cx="16" cy="30" r="3.500" fill="{INK}"/><path d="M16 18v24M4 30h24" stroke-width="2"/>'
GATE=f'<path d="M0 66V8h11v9h11V8h11v9h11V8h11v9h11V8h11V66Z" fill="#cdbb9e"/><path d="M27 66V40a11.500 11.500 0 0123 0V66Z" fill="#5a3421"/><path d="M38.500 30V66M27 48h23" stroke-width="2"/><path d="M6 30h12M58 30h12M8 46h10M58 50h12" stroke-width="2" opacity=".5"/>'
FLAME='<path d="M14 46C-2 34 6 20 14 12C13 22 21 22 21 8C34 20 36 38 22 46Z" fill="#e2483d"/><path d="M15 46C8 40 11 32 16 27C16 33 21 33 21 27C27 34 27 42 21 46Z" fill="#f2b830" stroke-width="2"/>'
CUP='<path d="M0 0h30v12a15 15 0 01-30 0Z" fill="#fbf6e6"/><path d="M30 3h5a6 6 0 010 12h-7" fill="none"/><path d="M-4 30h38" stroke-width="4"/><path d="M9 -6q-5 -6 0 -12M19 -6q-5 -6 0 -12" fill="none" stroke-width="2.500" opacity=".7"/>'
def bricks(w,h,rows,col='#b5674a'):
    s=f'<rect width="{w}" height="{h}" fill="{col}"/>'; rh=h/rows
    for r in range(1,rows): s+=f'<path d="M0 {r*rh}H{w}" stroke-width="2"/>'
    for r in range(rows):
        x=(14 if r%2 else 28)
        while x<w: s+=f'<path d="M{x} {r*rh}v{rh}" stroke-width="2"/>'; x+=28
    return s
def lines(x,y,n=3,l=22,gap=9): return ''.join(f'<path d="M{x} {y+i*gap}h{-l+i*4}" stroke-width="3" stroke-linecap="round"/>' for i in range(n))
def star(cx,cy,r,col='#f2b830'):
    import math
    p=' '.join(f'{cx+math.cos(i*math.pi/8-math.pi/2)*(r if i%2==0 else r*.45):.1f},{cy+math.sin(i*math.pi/8-math.pi/2)*(r if i%2==0 else r*.45):.1f}' for i in range(16))
    return f'<polygon points="{p}" fill="{col}"/>'
def txt(s,x,y,size=22,col=INK,rot=0): return f'<text x="{x}" y="{y}" font-family="Bangers,Impact,sans-serif" font-size="{size}" fill="{col}" stroke="none" transform="rotate({rot} {x} {y})">{s}</text>'
def sq(x,y,s,dark): return f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="{"#b58863" if dark else "#f0d9b5"}" stroke-width="2"/>'
def floor(y=78,col='#3d2616'): return f'<rect x="0" y="{y}" width="240" height="{96-y}" fill="{col}" stroke-width="2.500"/>'
S={}
S['first']=('#1f5c44',floor(70,'#6d4023')+f'<circle cx="52" cy="62" r="15" fill="#d8d8d8"/><circle cx="52" cy="62" r="10" fill="none" stroke-width="2"/>'+txt('1/-',43,68,13)+
  f'<path d="M96 60h64a7 7 0 010 14H96Z" fill="#8a5a3a"/><path d="M160 60a7 7 0 010 14h10a7 7 0 000-14Z" fill="#e2483d"/><path d="M106 60v14" stroke-width="2"/><path d="M176 54c-10 -12 12 -16 2 -30c-6 -8 6 -14 2 -22" fill="none" stroke="#f6ead0" stroke-width="5" stroke-linecap="round" opacity=".85"/>'+
  f'<path d="M204 70V14l26 -6v62Z" fill="#f2b830"/><path d="M204 70V14h-8v56Z" fill="#5a3421"/><circle cx="224" cy="42" r="3" fill="{INK}"/>')
S['italian']=('#25324d',floor()+g(CANNON,'translate(14 40) scale(1.15)')+f'<path d="M74 36Q118 4 158 30" fill="none" stroke="#f6ead0" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><circle cx="160" cy="31" r="7" fill="{INK}"/>'+g(GATE,'translate(160 12)')+txt('f7',185,38,20,INK))
S['spanish']=('#8f2b25',floor()+pc('wB',64,22,60,rot=24)+pc('bN',112,30,52)+g(GATE,'translate(170 14) scale(.95)')+lines(58,34)+txt('LEAN!',10,26,20,'#f2b830',-8))
S['romantic']=('#140c08',floor(80,'#3d2616')+g(FLAME,'translate(92 6) scale(1.75)')+pc('wP',98,34,46)+star(46,30,12)+star(198,24,9)+star(188,58,6)+star(34,62,6)+txt('GAMBIT!',150,88,18,'#f2b830',-6))
S['sicilian']=('#1f5c44',floor()+sq(150,34,44,True)+pc('wP',150,34,44)+f'<path d="M8 74C30 40 44 86 66 56C80 38 92 66 110 50" fill="none" stroke="{INK}" stroke-width="15" stroke-linecap="round"/><path d="M8 74C30 40 44 86 66 56C80 38 92 66 110 50" fill="none" stroke="#2fbf71" stroke-width="9" stroke-linecap="round"/><path d="M104 40l28 4l-22 16Z" fill="#2fbf71"/><circle cx="116" cy="46" r="2.500" fill="{INK}"/><path d="M132 44l12 -4M132 44l12 5" stroke="#e2483d" stroke-width="2.500"/>'+txt('c5',14,30,22,'#f2b830'))
S['french']=('#25324d',floor()+pc('bK',20,22,46)+pc('bP',70,34,40)+g(bricks(84,50,4),'translate(108 28)')+pc('wP',196,34,40)+f'<path d="M108 28h84" stroke-width="4"/>'+txt('e6',118,24,16,'#f6ead0')+txt('d5',160,24,16,'#f6ead0'))
S['provoke']=('#e3aa3c',floor()+pc('bN',132,14,62,flip=True)+lines(128,30,3,30)+pc('wP',20,40,36)+pc('wP',52,44,34)+pc('wP',82,40,36)+txt('CATCH ME!',14,26,19,'#8f2b25',-5))
S['queens']=('#1f5c44',floor()+pc('wQ',22,18,60)+f'<path d="M78 30Q130 -4 164 40" fill="none" stroke-width="2.500"/><path d="M164 40v10" stroke-width="2.500"/>'+pc('wP',146,46,38)+pc('bP',196,38,40)+txt('c4?',150,30,18,'#f2b830')+txt('BAIT',192,30,15,'#f6ead0'))
S['system']=('#8f2b25',floor(74,'#6d4023')+''.join(g(CUP,f'translate({28+i*68} 40)') for i in range(3))+txt('SAME AGAIN',64,24,17,'#f2b830'))
S['indian']=('#25324d',floor()+''.join(f'<rect x="{150-(i%2)*6}" y="{58-i*15}" width="52" height="15" fill="{"#cdbb9e" if i else "#f2b830"}"/>' for i in range(5))+f'<path d="M150 58l-26 6" stroke-width="3"/>'+pc('bN',64,34,50)+lines(150,60,2,18)+txt('PULL!',20,30,20,'#f2b830',-8))
S['flank']=('#1f5c44',floor()+f'<path d="M30 12Q62 48 30 84" fill="none" stroke="#8a5a3a" stroke-width="7"/><path d="M30 12V84" stroke-width="2"/><path d="M30 48H210" stroke-width="4"/><path d="M210 48l-16 -9v18Z" fill="#f2b830"/><path d="M34 48l10 -6M34 48l10 6" stroke-width="2.500"/>'+sq(100,54,22,True)+sq(122,54,22,False)+sq(100,76,22,False)+sq(122,76,22,True))
S['structures']=('#25324d',floor()+''.join(pc('wP',20+i*40,54-i*11,42) for i in range(5))+f'<path d="M40 82L206 36" stroke="#f2b830" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>'+txt('THE SHAPE',20,24,18,'#f2b830'))
S['pieces']=('#8f2b25',floor()+f'<rect x="100" y="6" width="40" height="72" fill="#f2b830" opacity=".35" stroke="none"/>'+pc('wR',98,34,44)+f'<path d="M120 30V10" stroke-width="4"/><path d="M120 6l-9 12h18Z" fill="#f6ead0"/>'+pc('wN',28,30,48)+pc('bP',184,36,40)+pc('bP',150,40,36))
S['toending']=('#1f5c44',floor()+f'<path d="M120 14V70M84 70h72" stroke-width="5"/><path d="M60 26H180" stroke-width="4"/><path d="M60 26l-16 30h32ZM180 26l-16 30h32Z" fill="#e3aa3c"/>'+pc('wQ',44,26,32)+pc('bQ',164,26,32)+txt('TRADE',92,92,16,'#f2b830'))
S['patterns']=('#140c08',floor(80,'#3d2616')+star(120,46,44,'#e2483d')+star(120,46,30,'#f2b830')+pc('bK',96,22,48,rot=28)+txt('MATE!',24,30,22,'#f6ead0',-10))
S['mates']=('#25324d',''.join(sq(128+i*28,12+j*28,28,(i+j)%2==1) for i in range(4) for j in range(3))+pc('bK',212,12,28)+pc('wQ',156,40,28)+pc('wK',184,68,28)+f'<path d="M128 12h112v84" fill="none" stroke-width="5"/>'+txt('TO THE',16,40,22,'#f2b830')+txt('EDGE',16,68,30,'#f6ead0'))
S['pawns']=('#1f5c44',floor()+f'<path d="M56 60H150" stroke="#f6ead0" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><path d="M150 60l-12 -7v14Z" fill="#f6ead0"/>'+pc('wP',14,36,44)+f'<path d="M168 46l-5 -26l13 12l8 -18l8 18l13 -12l-5 26Z" fill="#e3aa3c"/><circle cx="184" cy="12" r="4" fill="#f6ead0"/>'+pc('wK',70,10,34)+pc('bK',112,10,34))
S['rooks']=('#8f2b25',f'<rect x="0" y="70" width="240" height="26" fill="#3f98f5" stroke-width="2.500"/><path d="M10 82q10 -7 20 0t20 0M150 86q10 -7 20 0t20 0" fill="none" stroke="#f6ead0" stroke-width="2.500"/>'+f'<path d="M24 70V52H216V70H190A34 22 0 00122 70H118A34 22 0 0050 70Z" fill="#cdbb9e"/>'+pc('wK',40,12,40)+pc('wP',86,16,36)+pc('wR',150,12,40)+txt('THE BRIDGE',150,64,13,'#140c08'))
S['queens-e']=('#25324d',floor()+pc('wQ',24,20,56)+pc('bP',150,34,40)+pc('bK',190,22,44)+f'<path d="M84 46H140" stroke="#f2b830" stroke-width="4"/><path d="M140 46l-12 -7v14Z" fill="#f2b830"/>'+txt('7th',150,28,17,'#f2b830'))
S['minor']=('#1f5c44',floor()+sq(180,18,60,True)+pc('wB',26,24,52)+pc('wN',88,24,52)+pc('bK',188,26,44)+txt('WHICH CORNER?',20,92,15,'#f2b830'))
import math as _m
_web=''.join(f'<path d="M120 48L{120+_m.cos(i*_m.pi/5)*150:.0f} {48+_m.sin(i*_m.pi/5)*150:.0f}" stroke="#f6ead0" stroke-width="2" opacity=".8"/>' for i in range(10))
for r in (22,44,68,96):
    _web+='<path d="M'+' L'.join(f'{120+_m.cos(i*_m.pi/5)*r*(1.0 if i%2 else .93):.0f} {48+_m.sin(i*_m.pi/5)*r*(1.0 if i%2 else .93):.0f}' for i in range(11))+'" stroke="#f6ead0" stroke-width="2" opacity=".8"/>'
S['mine']=('#25324d',_web+pc('wN',30,30,40)+pc('bB',172,8,36)+pc('wP',150,52,34)+f'<ellipse cx="120" cy="48" rx="9" ry="11" fill="{INK}"/><circle cx="120" cy="36" r="6" fill="{INK}"/><path d="M112 44l-12 -8M112 50l-14 0M112 56l-12 8M128 44l12 -8M128 50l14 0M128 56l12 8" stroke-width="2.500"/>'+txt('MY WEB',14,90,20,'#f2b830',-4))
out=''
for k,(bg,body) in S.items():
    out+=f'<symbol id="sc-{k}" viewBox="0 0 240 96"><rect width="240" height="96" fill="{bg}"/><rect width="240" height="96" fill="url(#sc-dot)" opacity=".18"/><g stroke="{INK}" stroke-width="3" stroke-linejoin="round" fill="none">{body}</g></symbol>\n'
open('/home/claude/gd/src/scenes.svg','w').write(out)
print('scenes',len(S),len(out),'bytes')
