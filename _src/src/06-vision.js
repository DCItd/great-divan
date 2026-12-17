// ===== photo to position: you mark the four corners, it reads the squares, you check the result =====
const Vision={im:null,pts:null,sc:1,whiteBottom:true,tpl:null,
 open(){Sheet.open('Photo of a board',`<p class="note">Works best with a printed or on-screen diagram, or a real board photographed from straight above. You check the result before it is used.</p><div class="row"><label class="btn" for="vfile">${ic('camera')}Take or choose a photo</label><input type="file" id="vfile" accept="image/*" class="sr"></div><canvas id="vis" hidden></canvas><p class="note" id="vhelp" hidden>Drag the four dots on to the corners of the board.</p><div class="row" id="vrow" hidden><button type="button" class="btn plain" data-a="side">White at the bottom</button><button type="button" class="btn" data-a="read">Read the board</button></div>`,b=>{
  $('#vfile',b).onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)this.load(URL.createObjectURL(f))};
  b.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.a==='side'){this.whiteBottom=!this.whiteBottom;x.textContent=(this.whiteBottom?'White':'Black')+' at the bottom'}else if(x.dataset.a==='read')this.read()}})},
 load(url){const im=new Image();im.onload=()=>{this.im=im;const cv=$('#vis');if(!cv)return;const W=Math.min(900,im.naturalWidth),H=Math.round(W*im.naturalHeight/im.naturalWidth);cv.width=W;cv.height=H;cv.hidden=false;$('#vhelp').hidden=false;$('#vrow').hidden=false;
   const g=this.guess(W,H),m=Math.min(W,H)*.06;this.pts=g||[[m,m],[W-m,m],[W-m,H-m],[m,H-m]];this.draw();this.bind(cv)};im.onerror=()=>toast('That picture could not be opened.');im.src=url},
 // a tight crop of a diagram often fills the picture: start with the corners at the edges of the non-blank area
 guess(W,H){try{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(this.im,0,0,W,H);const d=x.getImageData(0,0,W,H).data,bg=[d[0],d[1],d[2]],diff=i=>Math.abs(d[i]-bg[0])+Math.abs(d[i+1]-bg[1])+Math.abs(d[i+2]-bg[2])>60;let x0=W,x1=0,y0=H,y1=0;
   for(let y=0;y<H;y+=3)for(let xx=0;xx<W;xx+=3)if(diff((y*W+xx)*4)){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}
   if(x1-x0<W*.3||y1-y0<H*.3||(x0<4&&y0<4&&x1>W-5&&y1>H-5))return null;return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]}catch(e){return null}},
 draw(){const cv=$('#vis');if(!cv)return;const c=cv.getContext('2d'),p=this.pts;c.drawImage(this.im,0,0,cv.width,cv.height);c.lineWidth=Math.max(3,cv.width/200);c.strokeStyle='#3f98f5';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.stroke();
  const r=Math.max(12,cv.width/34);p.forEach(q=>{c.beginPath();c.arc(q[0],q[1],r,0,7);c.fillStyle='rgba(63,152,245,.45)';c.fill();c.strokeStyle='#fff';c.stroke()})},
 bind(cv){let k=-1;const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{const q=pos(e);let best=1e9;this.pts.forEach((p,i)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<best){best=d;k=i}});if(best>cv.width*.25)k=-1;else{try{cv.setPointerCapture(e.pointerId)}catch(_){}}e.preventDefault()};
  cv.onpointermove=e=>{if(k<0)return;const q=pos(e);this.pts[k]=[Math.max(0,Math.min(cv.width,q[0])),Math.max(0,Math.min(cv.height,q[1]))];this.draw()};cv.onpointerup=cv.onpointercancel=()=>{k=-1}},
 // the 3x3 matrix that carries the unit square on to the four marked corners
 homog(p){const [x0,y0]=p[0],[x1,y1]=p[1],[x2,y2]=p[2],[x3,y3]=p[3],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1||1e-9,g=(dx3*dy2-dx2*dy3)/den,h=(dx1*dy3-dx3*dy1)/den;
  return [x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h]},
 warp(N){const cv=document.createElement('canvas');cv.width=$('#vis').width;cv.height=$('#vis').height;const c=cv.getContext('2d');c.drawImage(this.im,0,0,cv.width,cv.height);const src=c.getImageData(0,0,cv.width,cv.height),d=src.data,W=cv.width,H=cv.height,M=this.homog(this.pts),out=new Uint8Array(N*N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=(i+.5)/N,v=(j+.5)/N,w=M[6]*u+M[7]*v+1,x=Math.max(0,Math.min(W-1,Math.round((M[0]*u+M[1]*v+M[2])/w))),y=Math.max(0,Math.min(H-1,Math.round((M[3]*u+M[4]*v+M[5])/w))),k=(y*W+x)*4;out[j*N+i]=(d[k]*299+d[k+1]*587+d[k+2]*114)/1000}
  return out},
 // each square is compared with the twelve pieces drawn on a light and on a dark square (brightness and contrast do not matter)
 patch(px,C,x0,y0){const n=24,out=new Float32Array(n*n),m=C*.08,st=(C-2*m)/n;let sum=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=px(Math.round(x0+m+(i+.5)*st),Math.round(y0+m+(j+.5)*st));out[j*n+i]=v;sum+=v}
  const mean=sum/(n*n);let sd=0;for(let i=0;i<out.length;i++){out[i]-=mean;sd+=out[i]*out[i]}sd=Math.sqrt(sd)||1;for(let i=0;i<out.length;i++)out[i]/=sd;return out},
 templates(){if(this.tpl)return this.tpl;const C=60,T=[],c=document.createElement('canvas');c.width=c.height=C;const x=c.getContext('2d',{willReadFrequently:true});
  for(const col of ['w','b'])for(const t of ['K','Q','R','B','N','P']){const im=Hero.img[col+t];if(!im||!im.naturalWidth)continue;for(const bg of ['#f0d9b5','#b58863','#ffffff','#769656']){x.fillStyle=bg;x.fillRect(0,0,C,C);x.drawImage(im,0,0,C,C);const d=x.getImageData(0,0,C,C).data;T.push({col,t,v:this.patch((a,b)=>(d[(b*C+a)*4]*299+d[(b*C+a)*4+1]*587+d[(b*C+a)*4+2]*114)/1000,C,0,0)})}}
  return this.tpl=T},
 read(){if(!this.im)return;const N=480,C=N/8,g=this.warp(N),px=(x,y)=>g[Math.min(N-1,y)*N+Math.min(N-1,x)],T=this.templates(),found=[];
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const x0=f*C,y0=r*C,cs=[];for(const [a,b] of [[C*.3,3],[C*.6,3],[3,C*.45],[C-9,C*.45],[C*.3,C-9],[C*.6,C-9]])for(let y=0;y<6;y++)for(let x=0;x<6;x++)cs.push(px(Math.round(x0+a+x),Math.round(y0+b+y)));cs.sort((a,b)=>a-b);const bg=cs[cs.length>>1];
   let diff=0,dark=0,n=0;for(let y=9;y<C-9;y++)for(let x=9;x<C-9;x++){const v=px(x0+x,y0+y);n++;if(Math.abs(v-bg)>38)diff++;if(v<bg-38&&v<105)dark++}
   if(diff/n<.04)continue;const v=this.patch(px,C,x0,y0);let best=-1,hit=null;for(const t of T){let s=0;for(let i=0;i<v.length;i++)s+=v[i]*t.v[i];if(s>best){best=s;hit=t}}
   if(diff/n<.1&&best<.55)continue;const sure=best>=.5&&hit;found.push({f,r,col:sure?hit.col:(dark/n>.25?'b':'w'),type:sure?hit.t:null})}
  if(found.length<2||found.length>32){toast(found.length?'That does not look like a chess position. Check the four corners.':'No pieces found. Check the four corners.',4500);return}
  const g2=new Chess();g2.clear();const home='RNBQKBNR';let sure=0;
  for(const p of found){const file=this.whiteBottom?p.f:7-p.f,rank=this.whiteBottom?8-p.r:p.r+1,s=FILES[file]+rank;let t=p.type;if(t)sure++;else t=(rank===(p.col==='w'?1:8))?home[file]:'P';if(t==='P'&&(rank===1||rank===8))t='R';
   if(!g2.put({type:t.toLowerCase(),color:p.col},s))g2.put({type:'q',color:p.col},s)}
  Sheet.close();go('setup',{fen:g2.fen().split(' ')[0]+' w - - 0 1'});toast(`I placed ${found.length} pieces${sure<found.length?', and guessed the kind for '+(found.length-sure):''}. Check each one, fix any that are wrong, then tap Done.`,7000)}
};
