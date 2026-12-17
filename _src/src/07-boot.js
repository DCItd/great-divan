// ===== start =====
async function boot(){
 const b=document.body;b.classList.toggle('easy',!!S.easy);b.classList.toggle('big',!!S.big);b.classList.toggle('calm',!S.story);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();UI.deferred=e});
 let unlocked=false;const unlock=()=>{const c=ac();if(unlocked)return;if(c&&c.state==='running')unlocked=true;try{const a=Reader.au;if(a&&a.paused&&!Reader.on&&!Reader.single){a.src=SIL;const p=a.play();if(p&&p.then)p.then(()=>{if(a.src===SIL)a.pause()}).catch(()=>{})}}catch(e){}setTimeout(()=>Voice.warm(),60)};
 ['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
 try{await Promise.all([loadData(),Voice.init(),Reader.init()])}catch(e){$('#hcap').textContent='The lessons could not be loaded. Check the connection and reload.';return}
 Board.init();Hero.init();UI.init();await Lichess.finish();
 if(!UI.hash(location.hash))UI.screen('story','story');
 window.addEventListener('hashchange',()=>UI.hash(location.hash));
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 if(/[?&]test/.test(location.search))window.__gd={get G(){return G},get M(){return M},get ST(){return ST},get DATA(){return DATA},go,speed(v){SPD=v},mvU,uci,Board,Engine,UI,Modes,Voice,Reader,Story,Vision,explain,parseSpoken};
 setTimeout(()=>Engine.boot(),1500)}
boot();
