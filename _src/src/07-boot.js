// ===== start =====
async function boot(){
 const b=document.body;b.classList.toggle('easy',!!S.easy);b.classList.toggle('big',!!S.big);b.classList.toggle('calm',!S.story);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();UI.deferred=e});
 let unlocked=false;const unlock=()=>{const c=ac();if(unlocked)return;if(c&&c.state==='running')unlocked=true;try{const a=Reader.au;if(a&&a.paused&&!Reader.on&&!Reader.single){a.src=SIL;const p=a.play();if(p&&p.then)p.then(()=>{if(a.src===SIL)a.pause()}).catch(()=>{})}}catch(e){}if(M)Voice.warm()};
 ['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
 try{await Promise.all([loadData(),Voice.init(),Reader.init()])}catch(e){$('#hcap').innerHTML='The lessons could not be loaded. Check the connection. <button type="button" class="btn" onclick="location.reload()">Try again</button>';return}
 Board.init();Hero.init();UI.init();Mn.init();Wire.init();Wire2.init();Lichess.finish();
 // coming back from the lock screen or another app: wake the sound, and never let one failed step end a lesson without a word
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)ac()});
 let lastErr=0;const oops=e=>{const r=e&&e.reason;if(r&&(r.name==='AbortError'||r.name==='NotAllowedError'))return;const now=Date.now();if(now-lastErr<8000)return;lastErr=now;try{console.error(r||(e&&(e.error||e.message)))}catch(_){}toast('That did not load properly. Tap Replay, or pick another lesson.',5000)};
 window.addEventListener('unhandledrejection',oops);window.addEventListener('error',e=>{if(e&&e.message&&!/ResizeObserver|Script error/.test(e.message))oops(e)});
 if(!UI.hash(location.hash))UI.screen('story','story');
 window.addEventListener('hashchange',()=>UI.hash(location.hash));
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 if(/[?&]test/.test(location.search))window.__gd={get G(){return G},get M(){return M},get ST(){return ST},get DATA(){return DATA},go,speed(v){SPD=v},mvU,uci,Board,Engine,UI,Modes,Voice,Reader,Story,Vision,explain,parseSpoken,Web,Lichess,Mn,Cool,Describe,GAMES,Cards,BL,Palace,Leaks,Regulars,REG,Table,AD2,Wire,Sheet,Wire2,AD3,Wood,Mates,Missed,Looks,Draw,Comic,Teach,Skel,Night,Plan,After,Drills,Clock,Scout,Daily,Letter,Live,MORE,get Tour(){return typeof Tour==='undefined'?null:Tour},get S(){return S}};
}
boot();
