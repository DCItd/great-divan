// ===== the opening scene: the board spins down, the pieces fall, the table shakes =====
const HP={wF:240,wN:330,yF:520,yN:880,cx:800};HP.yH=(HP.yF-HP.yN*HP.wF/HP.wN)/(1-HP.wF/HP.wN);
function hproj(X,Y,Z){const v=(4-Y)/8,w=1/((1-v)/HP.wF+v/HP.wN),u=w/4;return {x:HP.cx+X*u,y:HP.yH+(HP.yN-HP.yH)*w/HP.wN-(Z||0)*u*.78,u}}
const Hero={cv:null,ctx:null,img:{},ready:false,raf:0,t0:0,played:false,vis:false,drops:null,
 init(){this.cv=$('#hcv');this.ctx=this.cv.getContext('2d');let n=0;const names=['wK','wQ','wR','wB','wN','wP','bK','bQ','bR','bB','bN','bP'];
  names.push('wl','wd');names.forEach(k=>{const i=new Image();i.onload=i.onerror=()=>{if(++n===names.length){this.ready=true;if(this.vis){if(this.played||calm())this.frame(99);else this.play()}}};i.src=k==='wl'?'img/wood-l.jpg':k==='wd'?'img/wood-d.jpg':'img/p/'+k+'.svg';this.img[k]=i});
  window.addEventListener('resize',()=>{if(this.vis&&!this.raf)this.frame(99)});
  const back='rnbqkbnr';this.drops=[];for(let r=7;r>=0;r--)for(let f=0;f<8;f++){let k=null;if(r===7)k='b'+back[f].toUpperCase();else if(r===6)k='bP';else if(r===1)k='wP';else if(r===0)k='w'+back[f].toUpperCase();if(k)this.drops.push({k,X:f-3.5,Y:r-3.5})}
  this.drops.forEach((d,i)=>{d.t=1.95+((i*7)%32)*.085;d.h=13+((i*5)%7)}) },
 show(){this.vis=true;if(!this.ready)return;if(this.played||calm())this.frame(99);else this.play()},
 hide(){this.vis=false;cancelAnimationFrame(this.raf);this.raf=0;clearTimeout(this.pt);const hb=$('#hero');if(hb.classList.contains('preroll')){hb.classList.remove('preroll');hb.onclick=null;this.frame(99)}},
 play(sound){if(!this.ready)return;cancelAnimationFrame(this.raf);clearTimeout(this.pt);this.raf=0;this.played=true;this.snd=!!sound;this.fired={};const hb=$('#hero');hb.classList.remove('preroll');if(calm()){this.frame(99);return}
  // two comic panels first: the sign on the Strand, then the plaque on the old board
  this.frame(-1);void hb.offsetWidth;hb.classList.add('preroll');if(this.snd){SFX.pop();setTimeout(()=>{if(hb.classList.contains('preroll'))SFX.pop()},2350)}
  const start=()=>{clearTimeout(this.pt);hb.classList.remove('preroll');hb.onclick=null;if(!this.vis){this.frame(99);return}this.t0=performance.now();const step=now=>{const t=(now-this.t0)/1000;this.frame(t);if(t<5.6&&this.vis)this.raf=requestAnimationFrame(step);else{this.raf=0;this.frame(99)}};this.raf=requestAnimationFrame(step)};
  this.pt=setTimeout(start,4650);hb.onclick=e=>{if(!e.target.closest('button'))start()}},
 fit(){const cv=this.cv,r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const s=Math.max(w/1600,h/1000);this.ctx.setTransform(s,0,0,s,(w-1600*s)/2,(h-1000*s)/2)},
 once(k,fn){if(!this.fired[k]){this.fired[k]=1;fn()}},
 board(c){const q=(a,b,d,e,fill,stroke,lw)=>{c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2;c.lineJoin='round';c.stroke()}},P=hproj;
  q(P(-4.62,4.62),P(4.62,4.62),P(4.62,-4.62,-.32),P(-4.62,-4.62,-.32),'#1c0f08','#000',5);q(P(-4.62,4.62),P(4.62,4.62),P(4.62,-4.62),P(-4.62,-4.62),'#5a3219','#000',4);q(P(-4.1,4.1),P(4.1,4.1),P(4.1,-4.1),P(-4.1,-4.1),'#140c08',null);
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const a=P(f-4,r-3),b=P(f-3,r-3),d=P(f-3,r-4),e=P(f-4,r-4),light=(f+r)%2===1,im=this.img[light?'wl':'wd'];
   if(im&&im.naturalWidth){c.save();c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();c.clip();const i=r*8+f,n=im.naturalWidth/6;c.drawImage(im,(i*7%6)*n*.83,((i*5+3)%6)*n*.83,n,n,e.x-1,a.y-1,d.x-e.x+2,e.y-a.y+2);c.restore()}else q(a,b,d,e,light?'#d09a58':'#3a2518',null)}
  q(P(-4,4),P(4,4),P(4,-4),P(-4,-4),null,'#000',3)},
 piece(c,d,Z,sq,rot){const p=hproj(d.X,d.Y,Z),g=hproj(d.X,d.Y,0),sz=p.u*1.22,im=this.img[d.k];c.fillStyle='rgba(0,0,0,'+Math.max(.08,.36-Z*.03)+')';c.beginPath();c.ellipse(g.x,g.y+g.u*.06,g.u*.36*(1+Z*.04),g.u*.15,0,0,7);c.fill();
  if(im&&im.naturalWidth){const sy=sq||1;if(d.k[0]==='b'){c.shadowColor='#f6ead0';c.shadowBlur=p.u*.07}if(rot){c.save();c.translate(p.x,p.y-sz*.4);c.rotate(rot);c.drawImage(im,-sz/2,-sz*.46,sz,sz);c.restore()}else c.drawImage(im,p.x-sz/2,p.y-sz*.86*sy,sz,sz*sy);c.shadowBlur=0}},
 frame(t){this.fit();const c=this.ctx,w=this.cv.width,h=this.cv.height;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.restore();if(t<0)return;const land=1.7,ctr=hproj(0,0,0);
  if(t<land){const k=t/land,e=k*k,dy=-(1-e)*1150,rot=(1-k)*(1-k)*9.5,flip=Math.cos((1-k)*(1-k)*11),s=.42+.58*e;c.save();c.translate(ctr.x,ctr.y+dy);c.rotate(rot);c.scale(s,s*(Math.abs(flip)*.8+.2));c.translate(-ctr.x,-ctr.y);this.board(c);c.restore();
   c.strokeStyle='rgba(255,240,210,.5)';c.lineWidth=5;c.lineCap='round';for(let i=0;i<7;i++){const x=ctr.x-300+i*100,l=140+((i*53)%120);c.beginPath();c.moveTo(x,ctr.y+dy-240-l);c.lineTo(x,ctr.y+dy-240);c.stroke()}return}
  this.once('thud',()=>{if(this.snd){SFX.thud();hap([60,30,90])}const hb=$('#hero');hb.classList.remove('shake');void hb.offsetWidth;hb.classList.add('shake')});
  this.board(c);
  if(t<land+.75){const k=(t-land)/.75;c.save();c.translate(ctr.x,ctr.y-150-k*40);c.rotate(-.12);c.globalAlpha=Math.min(1,(1-k)*3);const sc=.55+Math.min(1,k*5)*.5;c.scale(sc,sc);c.font='140px Bangers, Impact, sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=18;c.strokeStyle='#000';c.strokeText('THUD!',0,0);c.fillStyle='#f2b830';c.fillText('THUD!',0,0);c.restore()}
  for(const d of this.drops){const a=t-d.t;if(a<0)continue;const T=.5;let Z=0,sq=1;
   if(a<T){Z=d.h*(1-(a/T)*(a/T));const p=hproj(d.X,d.Y,Z);c.strokeStyle='rgba(255,240,210,.55)';c.lineWidth=p.u*.07;c.lineCap='round';for(const o of [-.3,0,.3]){c.beginPath();c.moveTo(p.x+o*p.u,p.y-p.u*1.2);c.lineTo(p.x+o*p.u,p.y-p.u*(2.4+Math.abs(o)*2));c.stroke()}}
   else{const b=a-T;this.once('p'+d.X+d.Y,()=>{if(this.snd){noise(.05,.35,1500,1.2,0,'bandpass');tone(130+d.Y*8,.07,'sine',.18)}});if(b<.3){const k=b/.3;Z=.55*4*k*(1-k);sq=1-.16*Math.max(0,1-k*6)}else if(b<.48){const k=(b-.3)/.18;Z=.16*4*k*(1-k)}}
   if(a>=T&&a<T+.34){const k=(a-T)/.34,g=hproj(d.X,d.Y,0);c.fillStyle='rgba(246,234,208,'+(.55*(1-k))+')';for(let i=0;i<6;i++){const an=i*1.047+d.X;c.beginPath();c.ellipse(g.x+Math.cos(an)*g.u*(.3+k*.5),g.y+Math.sin(an)*g.u*(.12+k*.2),g.u*.09*(1+k),g.u*.06*(1+k),0,0,7);c.fill()}}
   this.piece(c,d,Z,sq,a<T?(1-a/T)*(1-a/T)*(d.X>0?1.5:-1.5):0)}}
};
