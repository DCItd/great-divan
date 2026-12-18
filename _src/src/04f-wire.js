// ===== wiring for the new add-ons: the add-ons list, the Story page tiles, links =====
const AD2=[
 ['mnemo','🖼️','Memory pictures','Every lesson opens with its own cartoon and sentence','',()=>go('lesson',{id:nextId('o')})],
 ['tour','🎩','The walk-through','Story page › Take the tour','The masters explain the app',()=>Tour.open()],
 ['champ','👑',"The Champions' Table",'Story page › New at the Divan, or Menu › Add-ons','',()=>UI.champ()],
 ['leaks','📉','My Leaks','Story page › New at the Divan','Reads your public Lichess games',()=>Leaks.open()],
 ['regulars','🎭','The Regulars','Story page › New at the Divan','',()=>Regulars.open()],
 ['table','📱','Table Mode','Any opening lesson › More › Table mode','',()=>go('table',{id:(M===Modes.lesson&&M.id)||LS.get('last-o',null)||'italian'})],
 ['palace','🏛️','Memory Palace','Story page › New at the Divan','',()=>Palace.open()],
 ['cool','🌬️','Cool Head','Opens by itself after two slips; switch in the Menu','',()=>Cool.open(false)],
 ['blind','🙈','Blindfold Ladder','Story page › New at the Divan','',()=>go('blind',{})],
 ['describe','🔊','Describe the Board','Any board › More › Describe the board','',()=>{const was=!!M;if(!was)go('explore');later(()=>Describe.open(),was?0:700)}],
 ['friend','🤝','A Friend at the Table','Story page › New at the Divan','Play by link, one message per move',()=>Table.open()],
 ['cards','🃏','Pocket Cards','Story page › New at the Divan','',()=>Cards.open()]
];
AD2.forEach(a=>ADDONS.push([a[0],a[2],a[3],a[4],a[5]]));
const Wire={
 init(){if(S.cool===undefined)S.cool=true;const t=$('#today');if(t&&!$('#newad')){t.insertAdjacentHTML('afterend',`<div class="panel newad" id="newad"><h2>New at the Divan</h2><button type="button" class="btn" id="tourbtn">${ic('play')} Take the tour with the masters</button><p class="note">Three minutes. Five masters explain every room, then sing the method. Below: twelve new things to try.</p><div class="adgrid">${AD2.map((a,i)=>`<button type="button" class="adt" data-i="${i}"><span class="mbadge" aria-hidden="true">${a[1]}</span><b>${esc(a[2])}</b></button>`).join('')}</div></div>`);
   $('#newad').onclick=e=>{const b=e.target.closest('.adt');if(b){ac();AD2[+b.dataset.i][5]()}else if(e.target.closest('#tourbtn')){ac();Tour.open()}}}
  // closing a drawer always ends the breathing timer, so a game clock is never left paused
  const sc=Sheet.close.bind(Sheet);Sheet.close=function(){Cool.stop();sc()}},
 routes:{champ:()=>UI.champ(),palace:()=>Palace.open(),leaks:()=>Leaks.open(),regulars:()=>Regulars.open(),blind:()=>go('blind',{}),cards:()=>Cards.open(),cool:()=>Cool.open(false),tour:()=>Tour.open(),tables:()=>Table.open(),describe:()=>AD2.find(a=>a[0]==='describe')[5]()},
 hash(k,v){if(k==='t')return Table.fromHash(v);if(k==='table'&&DATA.openings.items[v]){go('table',{id:v});return true}if(this.routes[k]){this.routes[k]();return true}return false}
};
