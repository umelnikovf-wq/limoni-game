// Мини-дело «Кто съел пирог?» на главной. open(язык, когда закончили и хотят выбрать игру). Картинки: mini/, их рисует mini-art.py.
// К сюжетам больших игр не относится: герои тут только играют роли. Ничего не сохраняет.
const T={
ru:{t:'Кто съел пирог?',meta:'Мини-дело на 3 минуты, для одного',
 gran:'Испекла пирог, поставила остывать и отошла на час. Вернулась, а там пустое блюдо! В доме только трое гостей. Найди, кто это сделал.',go:'Осмотреть кухню',close:'Закрыть',
 look:'Найди три улики',how:'Нажимай на всё подозрительное.',help:'Подсказать',next:'Дальше',ask:'Поговорить с гостями',found:n=>`Улик: ${n} из 3`,
 obj:['Яйца на месте. Вору нужен был именно пирог.','Дверь заперта изнутри. Чужих тут не было.','Чайник горячий. Его поставила сама бабушка.','Фартук бабушки. Чистый.','Дрова. Просто дрова.'],none:'Тут ничего. Ищи дальше.',
 clue:[['Пустое блюдо','Вылизано дочиста. Что было внутри пирога, по нему уже не понять.'],['Тетрадь с рецептами','Последняя запись. Чернила ещё свежие.'],['След в муке','Большой мужской ботинок. Идёт от стола прочь.']],page:['Пирог с вишней','Начинку никому не говорить: сюрприз!'],
 who:['Повар','Невеста','Гость в костюме'],say:['Пирог? Мне даже не сказали, что его пекут! Сидел у себя и обижался. На кухню сегодня не заходил.','Я забегала за водой, босиком. Пирог стоял целый, под полотенцем. С чем он, я не видела.','Я весь вечер провёл в своей комнате. И потом, вишню я не ем: от неё пятна на манжетах.'],
 talk:'Спроси каждого',lie:'Один из них врёт. Нажми на лицо.',your:'Твои улики',ready:'Я знаю, кто это',acc:'Кто съел пирог?',accp:'Сверь ответы с уликами и нажми на виновного.',back:'Перечитать ответы',
 bad:['Повар злится, но не врёт. Он и правда ничего не знал про этот пирог.','След оставил большой ботинок, а невеста была босиком. И она сама призналась, что заходила.'],
 prove:'Похоже на правду. Чем докажешь?',provep:'Какая улика ловит его на слове?',pb:['Пустое блюдо видели все. Но кто его опустошил, оно не скажет.',,'Такой ботинок есть и у повара. Нужно то, что выдаёт именно его слова.'],
 end:'Дело раскрыто',conf:'Ладно, это я. Но вы бы его попробовали!',why:['Он сам проговорился про вишню. Начинку держали в секрете, по блюду её не угадать. Значит, он пробовал пирог.','След в муке тоже его, хотя он уверял, что не выходил из комнаты.','Повар и невеста сказали правду.'],
 sc:n=>n?`Ошибок по дороге: ${n}`:'Без единой ошибки',big:'В больших делах улики у каждого свои, а врут твои друзья.',pick:'Выбрать игру',again:'Сыграть ещё раз'},
uk:{t:'Хто з’їв пиріг?',meta:'Міні-справа на 3 хвилини, для одного',
 gran:'Спекла пиріг, поставила вистигати й відійшла на годину. Повернулася, а там порожня тарілка! У домі лише троє гостей. Знайди, хто це зробив.',go:'Оглянути кухню',close:'Закрити',
 look:'Знайди три докази',how:'Натискай на все підозріле.',help:'Підказати',next:'Далі',ask:'Поговорити з гостями',found:n=>`Доказів: ${n} із 3`,
 obj:['Яйця на місці. Злодію був потрібен саме пиріг.','Двері замкнені зсередини. Чужих тут не було.','Чайник гарячий. Його поставила сама бабуся.','Фартух бабусі. Чистий.','Дрова. Просто дрова.'],none:'Тут нічого. Шукай далі.',
 clue:[['Порожня тарілка','Вилизана дочиста. Що було всередині пирога, по ній уже не зрозуміти.'],['Зошит із рецептами','Останній запис. Чорнило ще свіже.'],['Слід у борошні','Великий чоловічий черевик. Веде від столу геть.']],page:['Пиріг із вишнею','Начинку нікому не казати: сюрприз!'],
 who:['Кухар','Наречена','Гість у костюмі'],say:['Пиріг? Мені навіть не сказали, що його печуть! Сидів у себе й ображався. На кухню сьогодні не заходив.','Я забігала по воду, босоніж. Пиріг стояв цілий, під рушником. З чим він, я не бачила.','Я весь вечір провів у своїй кімнаті. До того ж вишню я не їм: від неї плями на манжетах.'],
 talk:'Запитай кожного',lie:'Один із них бреше. Натисни на обличчя.',your:'Твої докази',ready:'Я знаю, хто це',acc:'Хто з’їв пиріг?',accp:'Звір відповіді з доказами й натисни на винного.',back:'Перечитати відповіді',
 bad:['Кухар сердиться, але не бреше. Він і справді нічого не знав про цей пиріг.','Слід лишив великий черевик, а наречена була босоніж. І вона сама зізналася, що заходила.'],
 prove:'Схоже на правду. Чим доведеш?',provep:'Який доказ ловить його на слові?',pb:['Порожню тарілку бачили всі. Але хто її спорожнив, вона не скаже.',,'Такий черевик є і в кухаря. Потрібне те, що викриває саме його слова.'],
 end:'Справу розкрито',conf:'Гаразд, це я. Але якби ви його скуштували!',why:['Він сам проговорився про вишню. Начинку тримали в таємниці, по тарілці її не вгадати. Отже, він куштував пиріг.','Слід у борошні теж його, хоча він запевняв, що не виходив із кімнати.','Кухар і наречена сказали правду.'],
 sc:n=>n?`Помилок дорогою: ${n}`:'Без жодної помилки',big:'У великих справах докази в кожного свої, а брешуть твої друзі.',pick:'Вибрати гру',again:'Зіграти ще раз'},
en:{t:'Who ate the pie?',meta:'A 3-minute mini case for one player',
 gran:'I baked a pie, left it to cool and stepped out for an hour. I came back to an empty plate! There are only three guests in the house. Find out who did it.',go:'Search the kitchen',close:'Close',
 look:'Find three clues',how:'Tap anything that looks suspicious.',help:'Give me a hint',next:'Next',ask:'Talk to the guests',found:n=>`Clues: ${n} of 3`,
 obj:['The eggs are all here. The thief only wanted the pie.','The door is locked from the inside. No strangers came in.','The kettle is hot. Grandma put it on herself.','Grandma’s apron. Clean.','Firewood. Just firewood.'],none:'Nothing here. Keep looking.',
 clue:[['An empty plate','Licked clean. There’s no telling what was inside the pie.'],['A recipe notebook','The last entry. The ink is still fresh.'],['A floury footprint','A large man’s shoe, heading away from the table.']],page:['Cherry pie','Don’t tell anyone the filling: it’s a surprise!'],
 who:['The cook','The bride','The man in the suit'],say:['A pie? Nobody even told me one was being baked! I was sulking in my room. I haven’t set foot in the kitchen today.','I popped in for some water, barefoot. The pie was whole, under a towel. I didn’t see what was in it.','I spent the whole evening in my room. Besides, I don’t eat cherries: they stain my cuffs.'],
 talk:'Question everyone',lie:'One of them is lying. Tap a face.',your:'Your clues',ready:'I know who did it',acc:'Who ate the pie?',accp:'Check the answers against the clues and tap the culprit.',back:'Reread the answers',
 bad:['The cook is angry, but he isn’t lying. He really knew nothing about this pie.','A large shoe left that print, and the bride was barefoot. Besides, she admitted she had been there.'],
 prove:'That sounds right. Can you prove it?',provep:'Which clue catches him out?',pb:['Everyone saw the empty plate. It can’t say who emptied it.',,'The cook has shoes like that too. You need the clue that gives away his own words.'],
 end:'Case closed',conf:'Fine, it was me. But you should have tasted it!',why:['He let the cherries slip himself. The filling was a secret, and the plate gave nothing away. So he must have tasted the pie.','The floury footprint is his too, though he swore he never left his room.','The cook and the bride told the truth.'],
 sc:n=>n?`Mistakes along the way: ${n}`:'Not a single mistake',big:'In the full cases everyone has their own clues, and it’s your friends who lie.',pick:'Choose a game',again:'Play again'}};
const U=new URL('mini/',import.meta.url),FACE=['cook','bride','suit'],im=n=>U+n+'.jpg?v=1';
// Зоны на кухне, % картинки: x, y, ширина, высота. Первые три это улики
const SPOT=[[39,66.5,17,5],[57.5,65.8,13,4.5],[67,89.5,17,7]],OBJ=[[46,62.5,13,5.5],[65,47,20,26],[31,49,17,9],[73,64,18,9],[92,60,16,15]];
const CSS=`#mini{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#f8f1de;color:#0f1d47;font:17px/1.45 Onest,system-ui,sans-serif;overflow:hidden}
#mini[open]{display:flex;flex-direction:column}#mini::backdrop{background:#0a0f24}html:has(#mini[open]){overflow:hidden}
#mini *{box-sizing:border-box}#mini h2{font:400 clamp(28px,7.6vw,46px)/1.08 "Yeseva One",Georgia,serif;margin:0;outline:0;text-wrap:balance}#mini p{margin:0}
.m-pic{position:relative;flex:1 1 0;min-height:0;overflow:hidden;background:#1a120b;container-type:size}
.m-in{position:absolute;left:50%;top:88%;transform:translate(-50%,-88%);width:max(100cqw,56.25cqh);aspect-ratio:9/16}
.m-in>img,.m-face{display:block;width:100%;height:100%;object-fit:cover}.m-face{position:absolute;inset:0;object-position:50% 20%}
.m-in button{position:absolute;transform:translate(-50%,-50%);min-width:44px;min-height:44px;background:none;border:0;border-radius:50%;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.m-in .hit::after{content:"✓";display:grid;place-items:center;width:30px;height:30px;margin:auto;border-radius:50%;background:#ffd93b;color:#0f1d47;font:700 17px/1 Onest,sans-serif}
.m-in .glow{box-shadow:0 0 0 3px #ffd93b,0 0 26px 8px #ffd93b99;animation:mg 1s ease-in-out infinite alternate}@keyframes mg{from{opacity:.35}}
.m-x{position:absolute;z-index:3;right:12px;top:calc(12px + env(safe-area-inset-top,0px));width:46px;height:46px;border:0;border-radius:50%;background:#0a0f24cc;color:#fff6d6;font:400 30px/1 Onest,sans-serif;cursor:pointer}
.m-pan{flex:none;max-height:68%;overflow:auto;display:flex;flex-direction:column;gap:14px;padding:20px 20px calc(20px + env(safe-area-inset-bottom,0px))}
.m-pan>*{flex:none}#mini .b{min-height:52px;padding:12px 20px;border:0;border-radius:12px;background:#b3201c;color:#fff;font:inherit;font-weight:700;cursor:pointer}#mini .b:hover{background:#cb2a25}
#mini .l{min-height:44px;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#mini :focus-visible{outline:3px solid #1747a6;outline-offset:2px}#mini h2:focus-visible{outline:0}
.m-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.m-row button{display:flex;flex-direction:column;gap:6px;align-items:center;padding:0 0 4px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;font-size:15px;line-height:1.2;text-align:center;cursor:pointer}
.m-row img,.m-row .m-note{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px}.m-row.c img,.m-row.c .m-note{aspect-ratio:3/2}
.m-row [aria-pressed=true] img{box-shadow:0 0 0 4px #b3201c}.m-row .ok img{opacity:.55}
.m-note{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.25em;overflow:hidden;padding:6%;color:#26397a;text-align:center;font-family:Caveat,"Segoe Print",cursive;line-height:1.05;background:repeating-linear-gradient(#0000 0 calc(1.3em - 1px),#8fb0d655 0 1.3em),linear-gradient(90deg,#e9d9b2,#fdf6e1 12%,#fbf1d5)}
.m-note b{font-size:1.5em}.m-row .m-note{font-size:11px}.m-row .m-note span{display:none}
.m-big{width:100%;aspect-ratio:3/2;border-radius:12px;object-fit:cover;font-size:clamp(25px,7vw,34px)}
.m-pic .m-note.m-full{position:absolute;inset:0;font-size:clamp(28px,8.5cqw,46px);padding:12%}.m-pic .m-full{width:100%;height:100%;object-fit:cover}
#mini q{display:block;quotes:none;padding:14px 16px;border-radius:14px;background:#fff;box-shadow:0 2px 10px #0f1d4724;min-height:5.4em}
.m-dim{color:#4a5170}.m-er{padding:12px 16px;border-radius:12px;background:#ffe08a}.m-sc{font-weight:700;color:#b3201c}#mini ul{margin:0;padding-left:20px;display:grid;gap:8px}
.m-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
@media(max-height:700px) and (max-width:859px){#mini h2{font-size:25px}.m-pan{gap:10px;padding-top:14px}#mini q{min-height:0}.m-row img{aspect-ratio:4/3;object-position:50% 20%}}
@media(min-width:860px),(orientation:landscape) and (max-height:520px){#mini[open]{flex-direction:row}.m-pic{flex:0 0 min(56vw,82vh)}.m-pan{flex:1;max-height:none;justify-content:safe center;padding:40px clamp(24px,5vw,90px)}.m-pan>*{width:100%;max-width:620px;margin-inline:auto!important}.m-x{position:fixed}#mini .b{align-self:center;max-width:620px}}
@media(min-width:860px){.m-pan{gap:20px;font-size:19px}.m-row{gap:18px}.m-row button{font-size:17px}.m-row .m-note{font-size:17px}.m-in button:hover{background:#ffd93b1f}}
@media(orientation:landscape) and (max-height:520px){.m-pic{flex-basis:42vw}.m-pan{padding:16px 64px 16px 20px;gap:10px}#mini h2{font-size:25px}}
@media(prefers-reduced-motion:reduce){.m-in .glow{animation:none}}`;
export function open(lang,pick){
 const t=T[lang]||T.en,last=document.getElementById('try');
 if(!document.getElementById('mini-css')){const s=document.createElement('style');s.id='mini-css';s.textContent=CSS;document.head.append(s);const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap';document.head.append(f)}
 for(const n of['kitchen','c0','c2',...FACE])new Image().src=im(n);
 const d=document.createElement('dialog');d.id='mini';d.setAttribute('aria-labelledby','m-h');d.lang=lang;document.body.append(d);
 let got,seen,cur,miss,view,err,glow,msg;
 const play=n=>{const a=new Audio('limoni/audio/'+n+'.mp3');a.volume=.6;a.play().catch(()=>{})};
 const reset=()=>{got=[];seen=[];cur=null;miss=0;err='';glow=-1;msg='';view='intro'};
 const note=c=>`<div class="m-note ${c}"><b>${t.page[0]}</b><span>${t.page[1]}</span></div>`;
 const art=(i,c)=>i==1?note(c):`<img class="${c}" src="${im('c'+i)}" alt="">`;
 const face=n=>`<img class="m-face" src="${im(n)}" alt="">`;
 const h=x=>`<h2 id="m-h" tabindex="-1">${x}</h2>`;
 const clues=a=>`<div class="m-row c">${t.clue.map((c,i)=>`<button data-a="${a}" data-v="${i}">${art(i,'')}<span>${c[0]}</span></button>`).join('')}</div>`;
 const faces=(a,mark)=>`<div class="m-row">${t.who.map((w,i)=>`<button data-a="${a}" data-v="${i}" ${mark?`aria-pressed="${cur===i}" class="${seen.includes(i)&&cur!==i?'ok':''}"`:''}><img src="${im(FACE[i])}" alt=""><span>${w}</span></button>`).join('')}</div>`;
 const er=()=>`<p role="status" class="${err?'m-er':''}" ${err?'':'hidden'}>${err}</p>`;
 const kitchen=()=>`<div class="m-in"><img src="${im('kitchen')}" alt="" draggable="false">${OBJ.map((s,i)=>spot(s,'obj',i,'')).join('')}${SPOT.map((s,i)=>spot(s,'hit',i,got.includes(i)?'hit':glow==i?'glow':'')).join('')}</div>`;
 const spot=([x,y,w,k],a,i,c)=>`<button class="${c}" data-a="${a}" data-v="${i}" aria-label="${a=='hit'?t.clue[i][0]:t.obj[i].split('.')[0]}" style="left:${x}%;top:${y}%;width:${w}%;height:${k}%"></button>`;
 const V={
  intro:()=>[face('gran'),`<p class="m-dim">${t.meta}</p>${h(t.t)}<q>${t.gran}</q><button class="b" data-a="go" data-v="scene">${t.go}</button>`],
  scene:()=>[kitchen(),got.length<3?`<div class="m-top">${h(t.look)}<b>${got.length} / 3</b></div><p role="status">${msg||t.how}</p><button class="l" data-a="help">${t.help}</button>`:`${h(t.found(3))}<button class="b" data-a="go" data-v="talk">${t.ask}</button>`],
  clue:()=>[art(cur,'m-full'),`<p class="m-dim">${t.found(got.length)}</p>${h(t.clue[cur][0])}<p>${t.clue[cur][1]}</p><button class="b" data-a="go" data-v="${seen.length||back?back||'talk':got.length<3?'scene':'talk'}">${seen.length||back?t.next:got.length<3?t.next:t.ask}</button>`],
  talk:()=>[cur==null?kitchen().replace(/<button.*<\/button>/s,''):face(FACE[cur]),`${h(cur==null?t.talk:t.who[cur])}${cur==null?`<p>${t.lie}</p>`:`<q aria-live="polite">${t.say[cur]}</q>`}${faces('ask',1)}${seen.length==3?`<button class="b" data-a="go" data-v="acc">${t.ready}</button>`:''}`],
  acc:()=>[kitchen().replace(/<button.*<\/button>/s,''),`${h(t.acc)}${err?er():`<p>${t.accp}</p>`}${faces('acc')}<p class="m-dim">${t.your}</p>${clues('see')}<button class="l" data-a="go" data-v="talk">${t.back}</button>`],
  prove:()=>[face('suit'),`${h(t.prove)}${err?er():`<p>${t.provep}</p>`}<q>${t.say[2]}</q>${clues('prove')}`],
  end:()=>[face('suit'),`<p class="m-sc">${t.sc(miss)}</p>${h(t.end)}<q style="min-height:0">${t.conf}</q><ul>${t.why.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>${t.big}</b></p><button class="b" data-a="pick">${t.pick}</button><button class="l" data-a="again">${t.again}</button>`]};
 let back='';
 const draw=focus=>{const[a,b]=V[view]();d.innerHTML=`<div class="m-pic">${a}</div><div class="m-pan">${b}</div><button class="m-x" data-a="x" aria-label="${t.close}">×</button>`;(focus&&d.querySelector(focus)||d.querySelector('#m-h')).focus({preventScroll:true})};
 const go=v=>{if(v=='talk'&&view!='talk')cur=seen.length==3?0:null;view=v;err='';msg='';glow=-1;back='';draw()};
 const A={x:()=>d.close(),go,
  hit(i){const n=!got.includes(i);if(n){got.push(i);play('found');try{navigator.vibrate?.(40)}catch{}}cur=i;view='clue';glow=-1;draw()},
  obj(i){msg=t.obj[i];draw(`[data-a=obj][data-v="${i}"]`)},
  help(){glow=[0,1,2].find(i=>!got.includes(i));draw(`[data-a=hit][data-v="${glow}"]`)},
  ask(i){cur=i;if(!seen.includes(i))seen.push(i);draw(`[data-a=ask][data-v="${i}"]`)},
  see(i){cur=i;view='clue';back='acc';draw()},
  acc(i){if(i==2)return go('prove');miss++;err=t.bad[i];play('pencil');draw()},
  prove(i){if(i==1){play('win');return go('end')}miss++;err=t.pb[i];play('pencil');draw()},
  again(){reset();draw()},pick(){d.close();pick()}};
 d.onclick=e=>{const b=e.target.closest('[data-a]');if(b){const v=b.dataset.v;return A[b.dataset.a](v==+v?+v:v)}if(view=='scene'&&e.target.closest('.m-in')&&got.length<3){msg=t.none;d.querySelector('[role=status]').textContent=msg}};
 d.onclose=()=>{d.remove();last?.focus?.({preventScroll:true})};
 reset();d.showModal();draw();
}
