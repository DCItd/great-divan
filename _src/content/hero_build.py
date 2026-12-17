#!/usr/bin/env python3
"""Draws the opening scene as one inline SVG (1600x1000). The table uses the same
perspective as the canvas board in src/05-hero.js, so the falling board lands on it."""
import math, random
random.seed(11)
wF,wN,yF,yN,cx=240,330,520,880,800
yH=(yF-yN*wF/wN)/(1-wF/wN)
def P(X,Y,Z=0):
    v=(4-Y)/8; w=1/((1-v)/wF+v/wN); u=w/4
    return cx+X*u, yH+(yN-yH)*w/wN-Z*u*0.78, u
def n(v): return ('%.1f'%v).rstrip('0').rstrip('.')
def pt(X,Y,Z=0):
    x,y,_=P(X,Y,Z); return n(x)+' '+n(y)
INK='#0d0806'; IV='#efe6d2'
o=[]; A=o.append
A('<svg class="art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">')
A('<defs>'
  '<pattern id="h-dmk" width="96" height="132" patternUnits="userSpaceOnUse"><g fill="none" stroke="#2c5a45" stroke-width="3" opacity=".7"><path d="M48 8C66 30 66 52 48 66C30 52 30 30 48 8Z"/><path d="M48 24C56 36 56 46 48 54C40 46 40 36 48 24Z" fill="#2c5a45" stroke="none"/><path d="M0 74C18 96 18 118 0 132M96 74C78 96 78 118 96 132M0 74C-18 96 -18 118 0 132"/><path d="M48 66V96M36 84Q48 74 60 84M30 104Q48 88 66 104"/><circle cx="48" cy="112" r="5" fill="#2c5a45" stroke="none"/><circle cx="0" cy="46" r="5" fill="#2c5a45" stroke="none"/><circle cx="96" cy="46" r="5" fill="#2c5a45" stroke="none"/></g></pattern>'
  '<pattern id="h-chk" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-7 800 250)"><rect width="46" height="46" fill="'+IV+'"/><rect width="23" height="23" fill="#17120f"/><rect x="23" y="23" width="23" height="23" fill="#17120f"/></pattern>'
  '<pattern id="h-chs" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><rect width="22" height="22" fill="'+IV+'"/><rect width="11" height="11" fill="#17120f"/><rect x="11" y="11" width="11" height="11" fill="#17120f"/></pattern>'
  '<pattern id="h-tuft" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M0 32L32 0L64 32L32 64Z" fill="none" stroke="#3d0f0d" stroke-width="5"/><path d="M6 32L32 6" fill="none" stroke="#b5463c" stroke-width="2.500" opacity=".7"/><circle cx="32" cy="0" r="5" fill="#e3aa3c" stroke="'+INK+'" stroke-width="2"/><circle cx="32" cy="64" r="5" fill="#e3aa3c" stroke="'+INK+'" stroke-width="2"/><circle cx="0" cy="32" r="5" fill="#e3aa3c" stroke="'+INK+'" stroke-width="2"/><circle cx="64" cy="32" r="5" fill="#e3aa3c" stroke="'+INK+'" stroke-width="2"/></pattern>'
  '<pattern id="h-hat" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="3.500" height="9" fill="'+INK+'"/></pattern>'
  '<pattern id="h-dot" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.500" cy="3.500" r="1.300" fill="#000"/></pattern>'
  '<radialGradient id="h-glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".75"/><stop offset=".35" stop-color="#ffd778" stop-opacity=".28"/><stop offset="1" stop-color="#ffd778" stop-opacity="0"/></radialGradient>'
  '<radialGradient id="h-pool" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#ffe2a6" stop-opacity=".34"/><stop offset="1" stop-color="#ffe2a6" stop-opacity="0"/></radialGradient>'
  '<radialGradient id="h-vig" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>'
  '<radialGradient id="h-head" cx=".5" cy=".42" r=".62"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>'
  '<clipPath id="h-face"><ellipse cx="800" cy="254" rx="61" ry="76"/></clipPath>'
  '</defs>')
# ---- the room
A('<rect width="1600" height="1000" fill="#143326"/><rect width="1600" height="345" fill="url(#h-dmk)"/>')
A(f'<rect y="54" width="1600" height="12" fill="#3a2114" stroke="{INK}" stroke-width="3"/>')
A(f'<rect y="340" width="1600" height="140" fill="#3a2114"/><rect y="330" width="1600" height="16" fill="#5a3421" stroke="{INK}" stroke-width="4"/>')
for x in range(40,1600,190):
    A(f'<rect x="{x}" y="364" width="150" height="100" fill="#2f1a10" stroke="{INK}" stroke-width="3"/><path d="M{x+8} 456V372H{x+142}" fill="none" stroke="#6b4129" stroke-width="2.500"/>')
for sx in (300,1300):
    A(f'<circle cx="{sx}" cy="200" r="210" fill="url(#h-glow)"/>')
    A(f'<g stroke="{INK}" stroke-width="4" stroke-linejoin="round"><path d="M{sx} 300V262Q{sx} 244 {sx-18} 240" fill="none" stroke-width="9"/><path d="M{sx} 300V262Q{sx} 244 {sx-18} 240" fill="none" stroke="#b9831f" stroke-width="4"/><circle cx="{sx}" cy="304" r="12" fill="#b9831f"/><path d="M{sx-34} 238H{sx+2}L{sx-4} 224H{sx-28}Z" fill="#b9831f"/><path d="M{sx-38} 224C{sx-50} 190 {sx-40} 158 {sx-16} 150C{sx+8} 158 {sx+18} 190 {sx+6} 224Z" fill="#fff3c9"/><path d="M{sx-16} 214C{sx-24} 200 {sx-22} 186 {sx-16} 174C{sx-10} 186 {sx-8} 200 {sx-16} 214Z" fill="#ffb93b" stroke-width="2"/></g>')
for fx,flip in ((418,1),(1040,-1)):
    A(f'<g stroke="{INK}" stroke-width="5" stroke-linejoin="round"><rect x="{fx}" y="112" width="142" height="172" fill="#b9831f"/><rect x="{fx+14}" y="126" width="114" height="144" fill="#2a2018" stroke-width="3"/></g>'
      f'<g transform="translate({fx+71} 0) scale({flip} 1)"><path d="M-40 270C-40 236 -22 226 -8 222V208C-22 200 -24 176 -12 162C0 150 22 156 24 176C26 192 20 204 12 210V222C28 226 44 238 44 270Z" fill="#0d0806" opacity=".9"/><path d="M-8 222L2 244L12 222" fill="none" stroke="#efe6d2" stroke-width="3" opacity=".7"/></g>'
      f'<path d="M{fx+14} 126L{fx+128} 126L{fx+14} 200Z" fill="#fff" opacity=".06"/>')
# ---- the chair: a tall throne with rook-turret posts and a crown crest
A(f'<g stroke="{INK}" stroke-width="5" stroke-linejoin="round">')
A('<path d="M664 182Q800 104 936 182V480H664Z" fill="#7d241f"/><path d="M664 182Q800 104 936 182V480H664Z" fill="url(#h-tuft)"/>')
A('<path d="M870 150Q910 164 936 182V480H850Z" fill="url(#h-hat)" stroke="none" opacity=".4"/>')
A('<path d="M636 160Q800 62 964 160V192Q800 100 636 192Z" fill="#5a3421"/><path d="M650 168Q800 82 950 168" fill="none" stroke="#8a5a3a" stroke-width="3"/>')
for px in (624,940):
    A(f'<rect x="{px}" y="132" width="36" height="350" fill="#4a2a17"/><path d="M{px+9} 150V470" fill="none" stroke="#7a4d30" stroke-width="3"/>'
      f'<rect x="{px-6}" y="120" width="48" height="16" fill="#b9831f"/><path d="M{px-10} 120V84H{px+2}V96H{px+12}V84H{px+24}V96H{px+34}V84H{px+46}V120Z" fill="#5a3421"/>')
A('<path d="M752 104L744 56L770 78L784 40L800 72L816 40L830 78L856 56L848 104Q800 88 752 104Z" fill="#e3aa3c"/>')
for bx,by in ((744,54),(784,38),(816,38),(856,54)): A(f'<circle cx="{bx}" cy="{by}" r="7" fill="#fff3c9" stroke-width="3"/>')
A('<circle cx="800" cy="84" r="8" fill="#8f2b25" stroke-width="3"/></g>')
# ---- the player: a gentleman whose skin is a chessboard
A(f'<g stroke="{INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">')
A('<path d="M636 486C636 404 664 374 722 358L772 342H828L878 358C936 374 964 404 964 486Z" fill="#1b1e28"/>')
A('<path d="M880 362C930 378 958 404 960 486H900Z" fill="url(#h-hat)" stroke="none" opacity=".55"/>')
A('<path d="M786 486L800 404L814 486Z" fill="#efe6d2" stroke-width="4"/><circle cx="800" cy="446" r="4" fill="#0d0806" stroke="none"/><circle cx="800" cy="470" r="4" fill="#0d0806" stroke="none"/>')
A('<path d="M772 342L740 396L786 486L800 404Z" fill="#2a2f3d"/><path d="M828 342L860 396L814 486L800 404Z" fill="#2a2f3d"/>')
A('<path d="M778 304V342Q800 364 822 342V304Z" fill="url(#h-chs)"/><path d="M778 326Q800 346 822 326V342Q800 364 778 342Z" fill="#0d0806" stroke="none" opacity=".6"/>')
A('<path d="M772 338Q800 374 828 338L818 378Q800 392 782 378Z" fill="#efe6d2" stroke-width="4"/><path d="M790 356Q800 364 810 356" fill="none" stroke-width="3"/>')
# ears, head, shading
A('<ellipse cx="738" cy="266" rx="10" ry="17" fill="#efe6d2" stroke-width="4"/><ellipse cx="862" cy="266" rx="10" ry="17" fill="#17120f" stroke-width="4"/>')
A('<ellipse cx="800" cy="254" rx="61" ry="76" fill="url(#h-chk)"/><ellipse cx="800" cy="254" rx="61" ry="76" fill="url(#h-head)" stroke="none"/>')
A('<g clip-path="url(#h-face)" stroke="none"><path d="M828 178C880 200 880 300 836 334L870 330V170Z" fill="url(#h-hat)" opacity=".55"/></g>')
# hair with ink highlights
A('<path d="M736 250C726 176 768 150 806 152C852 154 880 188 866 252C856 220 838 206 806 208C778 210 750 220 736 250Z" fill="#0d0806"/>')
A('<path d="M738 246L736 292L750 284V238Z" fill="#0d0806"/><path d="M864 248L866 292L852 284V240Z" fill="#0d0806"/>')
A('<path d="M760 190C776 172 800 166 822 170M752 210C770 190 800 182 836 188M790 160C812 158 836 168 850 186" fill="none" stroke="#efe6d2" stroke-width="3" opacity=".75"/>')
A('</g>')
# face: every line has a pale halo so it reads on both black and white squares
def feat(d,w,fill=False):
    if fill: A(f'<path d="{d}" fill="{INK}" stroke="{IV}" stroke-width="3" stroke-linejoin="round"/>')
    else: A(f'<path d="{d}" fill="none" stroke="{IV}" stroke-width="{w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{INK}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
feat('M756 268Q774 256 792 268',7); feat('M808 268Q826 256 844 268',7)
feat('M762 284Q777 294 792 284',4.500); feat('M808 284Q823 294 838 284',4.500)
feat('M802 272L794 306Q800 312 808 306',4)
feat('M776 318Q788 306 800 316Q812 306 824 318Q812 326 800 321Q788 326 776 318Z',0,True)
feat('M790 336Q800 340 810 336',3.500)
# ---- the table: walnut planks running away from you, with grain, arches and knots
YF,YN=6.2,-6.7
planks=[-7.6,-5.95,-4.2,-2.35,-0.45,1.5,3.25,5.3,7.6]
cols=['#6d4023','#7c4b2a','#633a1f','#77472b','#6a3e21','#80502d','#653a1e','#744429']
A('<g>')
for i in range(len(planks)-1):
    x0,x1=planks[i],planks[i+1]
    A(f'<path d="M{pt(x0,YF)}L{pt(x1,YF)}L{pt(x1,YN)}L{pt(x0,YN)}Z" fill="{cols[i]}"/>')
A('</g><g fill="none" stroke-linecap="round">')
for i in range(len(planks)-1):
    x0,x1=planks[i],planks[i+1]; wd=x1-x0; xm=(x0+x1)/2
    arch=i in (1,3,4,6)
    k=0
    while k<9:
        xb=x0+(k+.5)/9*wd; a=random.uniform(.015,.06); fr=random.uniform(.5,1.3); ph=random.uniform(0,6.28); a2=random.uniform(.005,.025); fr2=random.uniform(2,4)
        if arch and abs(xb-xm)<wd*.3: k+=1; continue
        d=''; Y=YF
        while Y>=YN-.01:
            X=xb+a*math.sin(Y*fr+ph)+a2*math.sin(Y*fr2+ph*2); d+=('M' if not d else 'L')+pt(X,Y); Y-=.45
        dark=random.random()<.7
        A(f'<path d="{d}" stroke="{"#3a2010" if dark else "#a06a3d"}" stroke-width="{n(random.uniform(1.6,3.6))}" opacity="{n(random.uniform(.42,.85) if dark else random.uniform(.3,.6))}"/>')
        k+=1
    if arch:
        Y0=random.uniform(3.5,5.5)
        for rep in range(2):
            for j in range(7):
                Yc=Y0-rep*6.2-j*.62; hw=wd*(.1+.045*j); d=''
                for s in range(-8,9):
                    t=s/8; X=xm+t*hw; Y=Yc-(t*t)*(1.6+.45*j)
                    d+=('M' if not d else 'L')+pt(X,Y)
                A(f'<path d="{d}" stroke="#3a2010" stroke-width="{n(2.4-j*.15)}" opacity="{n(.62-j*.04)}"/>')
for i in range(len(planks)-1):
    jy=random.uniform(-5,5); A(f'<path d="M{pt(planks[i],jy)}L{pt(planks[i+1],jy)}" stroke="{INK}" stroke-width="2.600" opacity=".7"/><path d="M{pt(planks[i],jy-.05)}L{pt(planks[i+1],jy-.05)}" stroke="#b07a48" stroke-width="1.300" opacity=".4"/>')
for kx,ky,kr in ((-6.7,1.2,.2),(2.4,-2.6,.24),(6.3,3.6,.17),(-3.2,-5.2,.26)):
    x,y,u=P(kx,ky)
    for r,op in ((1.9,.35),(1.35,.5),(.85,.7)):
        A(f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(kr*u*r)}" ry="{n(kr*u*r*1.15)}" stroke="#2d180b" stroke-width="2.200" opacity="{op}"/>')
    A(f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(kr*u*.5)}" ry="{n(kr*u*.6)}" fill="#2d180b" opacity=".85"/>')
for x in planks[1:-1]:
    A(f'<path d="M{pt(x,YF)}L{pt(x,YN)}" stroke="{INK}" stroke-width="2.600" opacity=".75"/><path d="M{pt(x+.035,YF)}L{pt(x+.035,YN)}" stroke="#b07a48" stroke-width="1.300" opacity=".45"/>')
A('</g>')
tl,tr,br,bl=pt(planks[0],YF),pt(planks[-1],YF),pt(planks[-1],YN),pt(planks[0],YN)
A(f'<path d="M{tl}L{tr}L{br}L{bl}Z" fill="url(#h-pool)"/>')
x0,y0,_=P(planks[0],YF); x1,y1,_=P(planks[-1],YF)
A(f'<path d="M{n(x0)} {n(y0)}H{n(x1)}V{n(y1+11)}H{n(x0)}Z" fill="#000" opacity=".3"/>')
A(f'<path d="M{bl}L{tl}L{tr}L{br}" fill="none" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/><path d="M{n(x0+10)} {n(y0+6)}H{n(x1-10)}" stroke="#c08a55" stroke-width="3" opacity=".7"/>')
# soft shadow where the board will land
A(f'<path d="M{pt(-5.1,5.0)}L{pt(5.1,5.0)}L{pt(5.3,-5.3)}L{pt(-5.3,-5.3)}Z" fill="#000" opacity=".28"/>')
# ---- arms: one along the table, one propping the chin (the thinker)
def limb(d,w,col):
    A(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w+10}" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
limb('M926 420L912 482L770 492',52,'#1b1e28')
A(f'<path d="M912 470L800 480" fill="none" stroke="#3a4050" stroke-width="3" stroke-linecap="round"/>')
A(f'<g stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M772 468L748 470V514L772 516Z" fill="#efe6d2"/><path d="M750 472C722 466 694 474 688 492C686 508 712 518 750 512Z" fill="url(#h-chs)"/><path d="M700 480L722 484M694 492L720 494M698 503L722 503" fill="none" stroke="{IV}" stroke-width="6"/><path d="M700 480L722 484M694 492L720 494M698 503L722 503" fill="none" stroke-width="2.500"/></g>')
limb('M672 420L688 490L758 372',50,'#1b1e28')
A(f'<path d="M700 476L748 392" fill="none" stroke="#3a4050" stroke-width="3" stroke-linecap="round"/>')
A(f'<g stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M736 386L772 404L786 378L750 360Z" fill="#efe6d2"/><path d="M752 362C746 336 760 318 782 320C804 322 812 340 804 360L786 380Z" fill="url(#h-chs)"/><path d="M764 330L772 352M778 324L784 348M792 328L794 350" fill="none" stroke="{IV}" stroke-width="6"/><path d="M764 330L772 352M778 324L784 348M792 328L794 350" fill="none" stroke-width="2.500"/></g>')
# ---- the clock: a wooden double chess clock, seen from above and in front
CX,CY,CW,CD,CHt=4.35,5.35,2.7,0.9,1.5
fl=P(CX-CW/2,CY-CD/2); fr=P(CX+CW/2,CY-CD/2); bl2=P(CX-CW/2,CY+CD/2); br2=P(CX+CW/2,CY+CD/2)
ft=P(CX-CW/2,CY-CD/2,CHt); ft2=P(CX+CW/2,CY-CD/2,CHt); bt=P(CX-CW/2,CY+CD/2,CHt); bt2=P(CX+CW/2,CY+CD/2,CHt)
A(f'<ellipse cx="{n((fl[0]+fr[0])/2)}" cy="{n(fl[1]+6)}" rx="{n((fr[0]-fl[0])*.62)}" ry="16" fill="#000" opacity=".4"/>')
A(f'<g stroke="{INK}" stroke-width="4.500" stroke-linejoin="round">')
A(f'<path d="M{n(ft[0])} {n(ft[1])}L{n(bt[0])} {n(bt[1])}L{n(bt2[0])} {n(bt2[1])}L{n(ft2[0])} {n(ft2[1])}Z" fill="#a7623a"/>')
A(f'<path d="M{n(fl[0])} {n(fl[1])}L{n(ft[0])} {n(ft[1])}L{n(ft2[0])} {n(ft2[1])}L{n(fr[0])} {n(fr[1])}Z" fill="#7c4426"/>')
fw=fr[0]-fl[0]; fh=fl[1]-ft[1]; r=fh*.39
for k,(hh,mm) in enumerate(((305,60),(332,150))):
    dx=fl[0]+fw*(.27 if k==0 else .73); dy=fl[1]-fh*.5
    A(f'<circle cx="{n(dx)}" cy="{n(dy)}" r="{n(r+5)}" fill="#e3aa3c"/><circle cx="{n(dx)}" cy="{n(dy)}" r="{n(r)}" fill="#fbf6e6" stroke-width="3"/>')
    for t in range(12):
        a=t*math.pi/6; r1=r*(.74 if t%3==0 else .84)
        A(f'<path d="M{n(dx+math.sin(a)*r1)} {n(dy-math.cos(a)*r1)}L{n(dx+math.sin(a)*r*.94)} {n(dy-math.cos(a)*r*.94)}" stroke-width="{2.6 if t%3==0 else 1.4}" stroke-linecap="round"/>')
    for ang,ln,wd in ((hh,.5,4),(mm,.74,2.8)):
        a=math.radians(ang); A(f'<path d="M{n(dx)} {n(dy)}L{n(dx+math.sin(a)*r*ln)} {n(dy-math.cos(a)*r*ln)}" stroke-width="{wd}" stroke-linecap="round"/>')
    a=math.radians(322); A(f'<path d="M{n(dx+math.sin(a)*r*.62)} {n(dy-math.cos(a)*r*.62)}l-7 -1l5 9z" fill="#c8302a" stroke-width="1.500"/>')
    if k==0: A(f'<path d="M{n(dx)} {n(dy+r*.18)}V{n(dy-r*.82)}" stroke="#c8302a" stroke-width="1.800" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 {n(dx)} {n(dy)}" to="360 {n(dx)} {n(dy)}" dur="60s" repeatCount="indefinite"/></path>')
    A(f'<circle cx="{n(dx)}" cy="{n(dy)}" r="3.400" fill="{INK}" stroke="none"/>')
tw=ft2[0]-ft[0]; ty=(ft[1]+bt[1])/2
for k,up in enumerate((6,17)):
    bx=ft[0]+tw*(.27 if k==0 else .73)
    A(f'<path d="M{n(bx-7)} {n(ty)}V{n(ty-up)}H{n(bx+7)}V{n(ty)}Z" fill="#b9831f"/><ellipse cx="{n(bx)}" cy="{n(ty-up)}" rx="15" ry="6.500" fill="#e3aa3c"/>')
A(f'<path d="M{n(fl[0]+6)} {n(fl[1]-fh+7)}H{n(fr[0]-6)}" stroke="#c98b5c" stroke-width="2.500" opacity=".8"/></g>')
A(f'<path d="M{n(fl[0]+fw*.5)} {n(fl[1]-fh*.86)}v{n(fh*.72)}" stroke="{INK}" stroke-width="3" opacity=".55"/>')
# ---- print texture and the dark edges
A('<rect width="1600" height="1000" fill="url(#h-dot)" opacity=".07"/><rect width="1600" height="1000" fill="url(#h-vig)"/>')
A('</svg>')
s=''.join(o)
open('/home/claude/gd/src/hero.svg','w').write(s)
print('hero.svg',len(s),'bytes')
