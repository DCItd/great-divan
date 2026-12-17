#!/usr/bin/env python3
"""Two drawings made from Travis's own photographs of Simpson's-in-the-Strand:
the brass 'Simpson's Divan Tavern' sign with two visitors, and the wooden plaque that sits on the original board."""
import math, random
random.seed(4)
INK='#140c08'
def n(v): return ('%.1f'%v).rstrip('0').rstrip('.')
o=[]; A=o.append
# ---------- the brass sign ----------
A('<symbol id="il-sign" viewBox="0 0 300 330">'
  '<linearGradient id="il-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbd866"/><stop offset=".45" stop-color="#e6a92f"/><stop offset=".75" stop-color="#f0bf4a"/><stop offset="1" stop-color="#b47a18"/></linearGradient>'
  '<rect width="300" height="330" fill="#cfc7b6"/>')
for y in (62,128,194,262):
    A(f'<path d="M36 {y}H300" stroke="#8d8676" stroke-width="2.500"/>')
for x,y0,y1 in ((120,0,62),(232,62,128),(96,128,194),(236,194,262),(150,262,330)):
    A(f'<path d="M{x} {y0}V{y1}" stroke="#8d8676" stroke-width="2.500"/>')
A('<rect width="300" height="330" fill="url(#sc-dot)" opacity=".1"/>')
A(f'<rect x="0" y="0" width="38" height="330" fill="#2a1f1a" stroke="{INK}" stroke-width="3"/><path d="M8 150h22M8 176h22M8 202h22M12 140v80M26 140v80" stroke="#c98a45" stroke-width="3"/>')
A(f'<g stroke="{INK}" stroke-width="3"><rect x="262" y="0" width="16" height="330" fill="#e9e2cf"/><rect x="256" y="34" width="28" height="12" rx="3" fill="#bdb6a4"/></g>')
A(f'<path d="M74 78Q74 50 100 46Q150 22 200 46Q226 50 226 78V250Q226 262 210 266Q150 286 90 266Q74 262 74 250Z" fill="url(#il-brass)" stroke="{INK}" stroke-width="4.500" stroke-linejoin="round"/>')
A('<path d="M84 80Q84 58 104 55Q150 34 196 55Q216 58 216 80V246Q216 254 204 257Q150 274 96 257Q84 254 84 246Z" fill="none" stroke="#8a5d12" stroke-width="1.500" opacity=".7"/>')
A('<path d="M124 52q10 -12 26 -2q16 -10 26 2M138 50q12 6 24 0M150 40v12" fill="none" stroke="#8a5d12" stroke-width="2" stroke-linecap="round"/>')
A('<path d="M92 230L138 60H164L118 262Z" fill="#fff" opacity=".16"/>')
FONT='font-family="Rockwell,\'Roboto Slab\',Georgia,\'Times New Roman\',serif" font-weight="700"'
word="SIMPSON'S"; cx,cy,R=150,232,124; a0,a1=-31,31
WD={'S':.64,'I':.42,'M':.96,'P':.68,'O':.78,'N':.8,"'":.3}; tot=sum(WD[c] for c in word); cum=0
for i,ch in enumerate(word):
    a=math.radians(a0+(a1-a0)*(cum+WD[ch]/2)/tot); cum+=WD[ch]; x=cx+R*math.sin(a); y=cy-R*math.cos(a)
    A(f'<text {FONT} font-size="24" fill="#17120f" text-anchor="middle" transform="translate({n(x)} {n(y)}) rotate({n(math.degrees(a))})">{ch}</text>')
A(f'<text {FONT} font-size="40" fill="#17120f" text-anchor="middle" x="150" y="176" letter-spacing="2">DIVAN</text><text {FONT} font-size="34" fill="#17120f" text-anchor="middle" x="150" y="232" letter-spacing="2">TAVERN</text>')
# two visitors, as in the photograph: comic figures, not portraits
A(f'<g stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">')
A('<path d="M6 330V284Q8 262 34 258H78Q104 262 106 284V330Z" fill="#1b1e28"/><path d="M40 258L56 330L72 258Z" fill="#f3ead8"/><path d="M34 258L46 330M78 258L66 330" fill="none" stroke="#8d7a66" stroke-width="5"/>')
A('<path d="M46 240v20q10 8 20 0v-20Z" fill="#f1c9ab"/><ellipse cx="56" cy="218" rx="23" ry="26" fill="#f1c9ab"/>')
A('<path d="M32 214C24 196 36 182 46 186C48 174 66 172 70 184C84 182 88 200 80 214C78 200 68 198 60 200C50 196 38 202 32 214Z" fill="#b68a55"/>')
A('<circle cx="47" cy="220" r="2.600" fill="#140c08" stroke="none"/><circle cx="65" cy="220" r="2.600" fill="#140c08" stroke="none"/><path d="M46 230q10 9 20 0" fill="#fff" stroke-width="2.500"/>')
A('<path d="M194 330V298Q196 276 222 272H262Q288 276 290 298V330Z" fill="#c99a6b"/><path d="M206 290V330M220 280V330M268 280V330M280 290V330" fill="none" stroke="#9a7148" stroke-width="2"/><path d="M228 272L242 330L256 272Z" fill="#a9cdbb"/><path d="M242 300V330" fill="none" stroke-width="2"/>')
A('<path d="M212 236C204 214 222 200 242 202C264 200 280 216 272 240C276 256 270 268 262 270H222C212 266 208 252 212 236Z" fill="#4a3326"/>')
A('<path d="M232 256v18q10 8 20 0v-18Z" fill="#f3cdb3"/><ellipse cx="242" cy="238" rx="21" ry="24" fill="#f3cdb3"/><path d="M222 230C224 214 238 210 248 214C258 212 264 222 262 232C256 222 246 220 240 222C232 220 226 224 222 230Z" fill="#4a3326"/>')
A('<rect x="224" y="232" width="15" height="12" rx="4" fill="#fff" fill-opacity=".35" stroke-width="2.500"/><rect x="245" y="232" width="15" height="12" rx="4" fill="#fff" fill-opacity=".35" stroke-width="2.500"/><path d="M239 237h6" stroke-width="2.500"/>')
A('<circle cx="231.500" cy="238" r="2.200" fill="#140c08" stroke="none"/><circle cx="252.500" cy="238" r="2.200" fill="#140c08" stroke="none"/><path d="M233 250q9 8 18 0" fill="#fff" stroke-width="2.500"/>')
A('</g></symbol>\n')
# ---------- the plaque on the board ----------
A('<symbol id="il-plaque" viewBox="0 0 430 160">'
  f'<path id="il-pl" d="M16 4H414L426 16V144L414 156H16L4 144V16Z" fill="#c9793a" stroke="{INK}" stroke-width="3.500" stroke-linejoin="round"/>'
  '<clipPath id="il-plc"><path d="M16 4H414L426 16V144L414 156H16L4 144V16Z"/></clipPath><g clip-path="url(#il-plc)">')
for i in range(46):
    x=random.uniform(0,430); y=random.uniform(0,160); rx=random.uniform(8,30); ry=random.uniform(5,16)
    dark=random.random()<.62
    A(f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(rx)}" ry="{n(ry)}" fill="{"#8a4a1c" if dark else "#e7a45c"}" opacity="{n(random.uniform(.16,.34))}" transform="rotate({n(random.uniform(-40,40))} {n(x)} {n(y)})"/>')
for i in range(26):
    x=random.uniform(6,424); y=random.uniform(6,154)
    A(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(random.uniform(1.5,3.4))}" fill="#5e3010" opacity="{n(random.uniform(.3,.6))}"/>')
A('</g><path d="M18 10H412L420 18V142L412 150H18L10 142V18Z" fill="none" stroke="#f0b877" stroke-width="1.500" opacity=".7"/>')
A(f'<circle cx="16" cy="80" r="4" fill="#b9831f" stroke="{INK}" stroke-width="1.500"/><circle cx="414" cy="80" r="4" fill="#b9831f" stroke="{INK}" stroke-width="1.500"/>')
SANS='font-family="Copperplate,\'Copperplate Gothic Bold\',\'Gill Sans\',\'Trebuchet MS\',sans-serif" font-weight="700" fill="#1a120c"'
SERIF='font-family="Georgia,\'Times New Roman\',serif" font-weight="700" fill="#1a120c"'
A(f'<text {SANS} font-size="17" text-anchor="middle" x="215" y="34" letter-spacing="1.500">AN ORIGINAL CHESS BOARD AND MEN</text>')
A(f'<text {SANS} font-size="13.500" text-anchor="middle" x="215" y="54" letter-spacing=".800">IN USE AT SIMPSON\'S-IN-THE-STRAND SINCE 1826</text>')
A(f'<text {SERIF} font-size="16" text-anchor="middle" x="215" y="75">And played upon by the following Champions:</text>')
rows=[('H. STAUNTON','PAUL MORPHY','W. STEINITZ'),('J.H. ZUKERTORT','I. GUNSBERG','H.E. BIRD'),('J.H. BLACKBURNE','S. WINAWER','J. MASON'),('S. TARRASCH','M. TCHIGORIN','D. JANOWSKY')]
for r,row in enumerate(rows):
    for c,name in enumerate(row):
        A(f'<text {SANS} font-size="11.500" x="{(38,170,300)[c]}" y="{92+r*14}" letter-spacing=".700">{name}</text>')
A(f'<text {SANS} font-size="11.500" x="38" y="154" letter-spacing=".700" transform="translate(0 0)">S. TINSLEY</text>'.replace('y="154"','y="148"'))
A(f'<text {SERIF} font-size="12.500" x="118" y="148">and</text><text {SANS} font-size="11.500" x="170" y="148" letter-spacing=".700">DOCTOR E. LASKER. - R. KEENE</text>')
A('</symbol>\n')
open('/home/claude/gd/src/illus.svg','w').write(''.join(o))
print('illus',len(''.join(o)),'bytes')
