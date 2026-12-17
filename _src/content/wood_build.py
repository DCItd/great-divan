#!/usr/bin/env python3
"""Two wood textures for the board, after the original Simpson's-in-the-Strand board:
honey-coloured light squares and near-black dark squares, both with worn grain."""
import numpy as np, cv2
N=640
def streaks(fx,fy,seed):
    r=np.random.default_rng(seed).random((max(2,N//fy),max(2,N//fx))).astype(np.float32)
    return cv2.resize(r,(N,N),interpolation=cv2.INTER_CUBIC)
def norm(a): a=a-a.min(); return a/a.max()
def ramp(v,c0,c1):
    out=np.zeros((N,N,3),np.float32)
    for i in range(3): out[...,i]=c0[i]+(c1[i]-c0[i])*v
    return out
def scratches(img,n,seed,col,alpha):
    rng=np.random.default_rng(seed); ov=img.copy()
    for _ in range(n):
        x,y=rng.integers(0,N,2); l=int(rng.integers(20,120)); a=rng.uniform(-.5,.5)+(1.57 if rng.random()<.5 else 0)
        cv2.line(ov,(int(x),int(y)),(int(x+np.cos(a)*l),int(y+np.sin(a)*l)),col,1,cv2.LINE_AA)
    return cv2.addWeighted(ov,alpha,img,1-alpha,0)
# light: honey maple, long vertical grain, tone drifting from patch to patch
g=norm(.46*streaks(7,220,1)+.3*streaks(3,120,2)+.24*streaks(2,50,3)); tone=norm(streaks(120,130,4))
v=np.clip(.62*g+.38*tone,0,1)
L=ramp(v,(52,98,158),(112,178,232))            # BGR
L=np.clip(L+(streaks(1,14,5)[...,None]-.5)*16,0,255).astype(np.uint8)
L=scratches(L,60,6,(60,105,160),.35); L=scratches(L,40,7,(150,205,245),.25)
cv2.imwrite('/home/claude/gd/site/img/wood-l.jpg',L,[cv2.IMWRITE_JPEG_QUALITY,80])
# dark: almost black, faint brown grain and a soft varnish sheen
g=norm(.5*streaks(6,200,11)+.3*streaks(3,90,12)+.2*streaks(2,40,13)); sheen=norm(streaks(160,160,14))
v=np.clip(.75*g+.25*sheen,0,1)**1.5
D=ramp(v,(12,17,26),(36,54,84))
D=np.clip(D+(sheen[...,None]**3)*26,0,255).astype(np.uint8)
D=scratches(D,70,16,(70,95,130),.22)
cv2.imwrite('/home/claude/gd/site/img/wood-d.jpg',D,[cv2.IMWRITE_JPEG_QUALITY,80])
import os
print('wood',os.path.getsize('/home/claude/gd/site/img/wood-l.jpg'),os.path.getsize('/home/claude/gd/site/img/wood-d.jpg'),'mean L',L.reshape(-1,3).mean(0).round(),'mean D',D.reshape(-1,3).mean(0).round())
prev=np.zeros((4*120,4*120,3),np.uint8)
for r in range(4):
    for c in range(4):
        src=L if (r+c)%2==0 else D; i=(r*4+c); x=(i*7%6)*(N-N//6)//5; y=((i*5+3)%6)*(N-N//6)//5
        prev[r*120:(r+1)*120,c*120:(c+1)*120]=cv2.resize(src[y:y+N//6,x:x+N//6],(120,120),interpolation=cv2.INTER_AREA)
cv2.imwrite('/tmp/wood_prev.png',prev)
