'use strict';
// Separate from the course score and the reference guide's checkboxes.
function createSprint({game,lessons,icon,say,stopAudio,toTop,escape}) {
  const STORE = 'km3-sprint-v1', MIN = 60000, SIZE = 10;
  const normalize = s => s.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').trim();
  const clock = time => new Date(time).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
  const lookup = new Map(), cards = [];
  const corpus = lessons.map(l=>' '+normalize(l.q+' '+l.text)+' ');
  // Preserve homonyms, e.g. ranking in questions 30 and 48.
  for (const l of lessons) {
    for (const [en,ru] of l.words) {
      const pair = en.toLowerCase()+'|'+ru.toLowerCase();
      if (lookup.has(pair)) {
        lookup.get(pair).refs.push(l.id);
        continue;
      }
      const term = ' '+normalize(en)+' ';
      const hits = corpus.filter(body=>body.includes(term)).length;
      const item = {id:cards.length,en,ru,refs:[l.id],topic:l.day.n,hits};
      cards.push(item);
      lookup.set(pair,item);
    }
  }
  const groups = DAYS.map(d=>cards.filter(c=>c.topic===d.n).sort((a,b)=>
    (b.hits+2*b.refs.length)-(a.hits+2*a.refs.length) || a.id-b.id));
  const order = [];
  while (groups.some(row=>row.length)) {
    for (const group of groups) if (group.length) order.push(group.shift().id);
  }
  let db, view, draft='', timer, unavailable=false;
  function load() {
    try { db = JSON.parse(localStorage.getItem(STORE)) || db; } catch { unavailable=true; }
    db ||= {stats:{}, seq:0, seen:[], batch:[], quick:[], questions:{}, focus:0};
  }
  function save() {
    try { localStorage.setItem(STORE,JSON.stringify(db)); } catch {unavailable=true;}
    if (unavailable) document.querySelector('footer').textContent='Хранилище недоступно. Не закрывай вкладку, чтобы сохранить прогресс.';
  }
  load();
  const learned = r => r && r.streak>=2 && r.reverse && r.last-r.first>=5*MIN;
  const weak = r => r?.misses && !learned(r);
  const known = () => Object.keys(db.stats).length;
  const weakest = () => order.filter(id=>weak(db.stats[id]));
  const due = (r,now) => !!r && (now>=r.due || (r.bounce && db.seq>=r.bounce));
  const countdown = (now,end) => {
    const mins=Math.max(0,Math.ceil((end-now)/MIN));
    return mins>=60 ? Math.floor(mins/60)+' ч '+mins%60+' мин' : mins+' мин';
  };
  function begin() {
    if (db.begun) return;
    db.begun = Date.now();
    const end = new Date(db.begun);
    end.setHours(24,0,0,0);
    db.end = end.getTime();
    db.reserve = Math.min(45,Math.floor((db.end-db.begun)/MIN/4));
    db.work = db.begun;
  }
  function plan() {
    const now=Date.now(), end=db.end || new Date(now).setHours(24,0,0,0);
    const reserve=db.reserve ?? Math.min(45,Math.floor((end-now)/MIN/4));
    const remaining = Math.max(0,Math.floor((end-now)/MIN)-reserve);
    const blocks = Math.ceil(remaining/30);
    const unseen = cards.length-known();
    const target = Math.ceil(unseen/Math.max(1,blocks));
    const intro = db.begun ? 'Старт в '+clock(db.begun)+'. ' : '';
    if (now>=end) return 'Полночь прошла. Прогресс на месте. Перед контрольной повтори трудные слова и вопросы.';
    if (!remaining) return 'До полуночи '+countdown(now,end)+'. Пора проверить себя. Начни с трудных слов.';
    return intro+'До полуночи '+countdown(now,end)+'. '+
      (unseen ? (target<=32 ? 'Ориентир на ближайшие '+Math.min(25,remaining)+' мин — '+target+' новых карточек плюс повторы. ' : 'Времени мало. Сосредоточься на частых словах и ошибках. ') : 'Все карточки просмотрены. Повтори ошибки. ')+
      (remaining>25?'После 25 минут сделай паузу на 5 минут. ':'')+
      (reserve ? 'С '+clock(end-reserve*MIN)+' оставь '+reserve+' мин на самопроверку.' : '');
  }

  // A missed word gets one short return, then a timed retry. No more than
  // two appearances per set. At least half the normal slots stay open for new terms.
  function choose(now,quick) {
    const list=quick?db.quick:db.batch;
    const fresh=order.find(id=>!db.stats[id]);
    const waiting=order.filter(id=>{
      const r=db.stats[id];
      if (!r) return false;
      if (quick) return !list.includes(id);
      return due(r,now) && list.filter(n=>n===id).length<2 && !list.slice(-2).includes(id);
    });
    waiting.sort((a,b)=>{
      const x=db.stats[a], y=db.stats[b];
      return Number(!!weak(y))-Number(!!weak(x)) || Number(!!due(y,now))-Number(!!due(x,now)) ||
        Number(!!learned(x))-Number(!!learned(y)) || (quick?y.misses-x.misses:0) || x.due-y.due;
    });
    if (quick && waiting.length) return waiting[0];
    if (fresh!==undefined && (!waiting.length || db.seq%2===0)) return fresh;
    return waiting[0] ?? fresh;
  }
  function pickCard() {
    const quick=view==='final';
    const list=quick?db.quick:db.batch;
    if (db.active && db.active.quick===quick) return;
    if (list.length>=SIZE) return;
    const id=choose(Date.now(),quick);
    if (id===undefined) return;
    const old=db.stats[id];
    db.active={id,quick,reverse:quick || !!old && (!old.reverse || old.streak%2===1),shown:false};
    save();
  }
  function rate(ok) {
    const now=Date.now(), {id,reverse,quick}=db.active, old=db.stats[id];
    const list=quick?db.quick:db.batch;
    db.undo={...db.active,old,focus:db.focus,work:db.work};
    list.push(id);
    db.seq++;
    const streak=ok?(old?.streak||0)+1:0;
    const misses=(old?.misses||0)+Number(!ok);
    const first=streak===1?now:old?.first||now;
    const retries=ok?0:(old?.retries||0)+1;
    const delay=ok ? (streak===1 ? (misses?8:25) : (now-first<5*MIN ? 10 : streak===2?60:180)) :
      retries===1 ? 2 : retries===2 ? 5 : 15;
    db.stats[id]={first,last:now,misses,retries,streak,reverse:ok && (reverse||!!old?.reverse),
      due:now+MIN*delay,bounce:retries===1?db.seq+3:0};
    db.active=null;
    draft='';
    save();
  }
  function undo() {
    const {id,old,reverse,quick,skip}=db.undo;
    if (old) db.stats[id]=old;
    else delete db.stats[id];
    (quick?db.quick:db.batch).pop();
    db.seq--;
    db.active={id,reverse,quick,shown:true,skip:false};
    db.undo=null;
    draft='';
    save();
  }
  function context(c) {
    const l=lessons[c.refs[0]-1];
    const all=l.text+' '+l.q, lower=all.toLowerCase(), target=c.en.toLowerCase();
    let i=lower.indexOf(target);
    while(i>=0 && (/[a-z]/.test(lower.charAt(i-1)) || /[a-z]/.test(lower.charAt(i+target.length)))) i=lower.indexOf(target,i+1);
    if (i<0) i=lower.indexOf(target);
    const before=all.slice(0,i).split(/[.!?] /).at(-1);
    const after=all.slice(i+target.length).split(/([.!?]) /,2).join('');
    return (before.length>68?'…'+before.slice(-68).replace(/^\S*\s/,''):before)+
      '<mark>'+all.slice(i,i+target.length)+'</mark>'+
      (after.length>78?after.slice(0,78).replace(/\s\S*$/,'')+'…':after);
  }
  const audio = what => 'speechSynthesis' in window ? `<button class="listen" data-sp="sound" data-line="${what}" aria-label="Прослушать">${icon('audio')}</button>`:'';
  const button = (action,text,primary=false) => `<button type="button" class="btn ${primary?'primary':''}" data-sp="${action}">${text}</button>`;
  function panel() {
    const stats=Object.values(db.stats), n=known();
    return `<div class="sp-stats"><div><b>${n} / ${cards.length}</b>Просмотрено</div>
      <div><b>${stats.filter(learned).length}</b>Закреплено</div><div><b>${weakest().length}</b>Трудные</div></div>
      <div class="meter"><div style="width:${100*n/cards.length}%"></div></div>
      <details class="sp-plan"><summary>План и повторы</summary><p data-plan>${plan()}</p>
      <p>266 карточек охватывают 272 пары из уроков. Одинаковые пары объединены. Слово закреплено после двух верных ответов подряд с разницей от 5 минут, включая перевод на английский.</p>
      <p>Пора повторить — <span data-due>${stats.filter(r=>due(r,Date.now())).length}</span>. После ошибки слово вернётся через другие карточки или по времени. Знакомые слова появляются реже.</p></details>`;
  }
  function controls() {
    const quick=view==='final';
    return `<div class="sp-controls">
      ${db.undo && db.undo.quick===quick ? `<button data-sp="undo" class="link">${icon('undo')}Отменить оценку</button>` : '<span></span>'}
      <a class="link" href="${quick?'#exam':'#final'}">${quick?'К тренировке':'Перед контрольной'} ${icon('arrow')}</a></div>`;
  }
  function card() {
    const a=db.active,c=cards[a.id], list=a.quick?db.quick:db.batch;
    const step=list.length+1, r=db.stats[a.id], l=lessons[c.refs[0]-1];
    const answer=a.reverse?c.en:c.ru;
    const right=!!draft.trim() && normalize(draft)===normalize(answer);
    const cue=a.reverse?c.ru:c.en;
    const dir=a.reverse?'Как сказать по-английски?':'Как это переводится?';
    const hasInput=a.reverse && draft.trim() && !a.skip;
    return `<section class="task frame">
      <div class="task-title"><b>${r?'Повторение':'Новое слово'}</b><span>${step} из ${SIZE}</span></div>
      <div class="segments">${Array.from({length:SIZE},(_,i)=>`<i class="${i<list.length?'filled':i===list.length?'here':''}"></i>`).join('')}</div>
      <div class="sp-cue"><small>${l.day.short} · ${l.title}</small><div class="term"><h2 lang="${a.reverse?'ru':'en'}">${cue}</h2>${a.reverse?'':audio('term')}</div></div>
      ${!a.shown?`<p class="sp-instruction">${dir} <br>Попробуй ответить вслух.</p>
        ${a.reverse?'<input id="sp-input" placeholder="Или напиши по-английски" aria-label="Английский вариант" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="160">':''}
        <div class="actions">${button('skip','Не знаю') + button('show','Сверить себя',true)}</div>` :
      `<div class="sp-answer" role="status">
        ${hasInput?`<p class="typed">${right?'Совпадает с образцом':'Твой вариант'} · ${escape(draft)}</p>`:''}
        <div class="term"><h2 lang="${a.reverse?'en':'ru'}">${answer}</h2>${a.reverse?audio('term'):''}</div>
        <p class="answer" lang="en">${context(c)}</p>
        <div class="sp-refs">Вопросы курса ${c.refs.map(id=>`<a href="reference.html#q${id}">№${id}</a>`).join(' ')}</div>
        <p class="muted">${a.skip?'Прочитай пару вслух. Вернём её на повторение.':hasInput&&!right?'Сравни с образцом. Если ошибся, выбери «Повторить».':'Оцени, вспомнил ли ты ответ до подсказки.'}</p>
        <div class="actions">${a.skip?button('miss','Повторить позже '+icon('arrow'),true):button('miss','Повторить',!!hasInput&&!right)+button('yes','Вспомнил',!hasInput||right)}</div>
      </div>`}
    </section>`;
  }
  function pause() {
    const quick=view==='final', list=quick?db.quick:db.batch;
    const ready=choose(Date.now(),quick)!==undefined;
    const full=list.length>=SIZE;
    const next=Math.min(...Object.values(db.stats).map(r=>r.due));
    const rest=Date.now()-db.work>=25*MIN;
    return `<section class="task frame sp-finish"><img src="assets/bot.svg" alt="" width="78">
      <h2>${full?'Десятка пройдена!':'Раунд завершён'}</h2>
      <p>${rest?'Пора отдохнуть 5 минут. ':''}${!ready && !full?'Новых слов нет. Ближайший повтор в '+clock(next)+'. Можно перейти к самопроверке.':'Впереди ещё '+(cards.length-known())+' новых карточек.'}</p>
      <div class="actions">${full||ready?button('more',quick?'Ещё 10':'Продолжить',true):button('more','Проверить повторы')}
        <a href="${quick?'#exam':'#final'}" class="btn">${quick?'К тренировке':'Самопроверка'}</a></div>
      <p class="muted" data-plan>${plan()}</p></section>`;
  }
  function render() {
    stopAudio();
    const quick=view==='final';
    if (!db.active && (quick?db.quick:db.batch).length<SIZE) pickCard();
    game.innerHTML=`<article class="exercise sprint">
      <div class="lesson-line"><a class="icon-btn" href="#course" aria-label="К курсу">${icon('back')}</a>
      <h1>${quick?'Перед контрольной':'До контрольной'}</h1>
      <span class="sp-time" data-clock></span></div>
      ${quick?'<p class="sp-note">Русский → английский. Сначала трудные слова, затем остальные.</p>':''}
      ${db.active?card():pause()}${controls()}${panel()}
    </article>`;
    tick();
    toTop();
    if (unavailable) save();
  }
  function tick() {
    const now=Date.now();
    const label=game.querySelector('[data-clock]');
    if (label) label.textContent=now>=db.end?'Повторение':countdown(now,db.end)+' до 00:00';
    game.querySelectorAll('[data-plan]').forEach(node=>node.textContent=plan());
    const n=game.querySelector('[data-due]');
    if(n) n.textContent=Object.values(db.stats).filter(r=>due(r,now)).length;
  }
  function route(hash) {
    clearInterval(timer);
    view=null;
    if (!['#exam','#final'].includes(hash)) return false;
    load();
    view=hash.slice(1);
    document.body.classList.add('in-lesson');
    document.title=(view==='exam'?'До контрольной':'Перед контрольной')+' · ByteQuest';
    begin();
    const quick=view==='final';
    if (db.active && db.active.quick!==quick) db.active=null;
    draft='';
    save();
    render();
    timer=setInterval(tick,15000);
    return true;
  }
  game.addEventListener('keydown',e=>{
    if (e.target.id==='sp-input' && e.key==='Enter' && !e.isComposing) {
      e.preventDefault();
      game.querySelector('[data-sp="show"]')?.click();
    }
  });
  game.addEventListener('click',e=>{
    const btn=e.target.closest('[data-sp]');
    if (!view || !btn) return;
    const action=btn.dataset.sp, a=db.active;
    if (action==='sound') return say(btn,cards[a.id].en);
    if (action==='more') {
      if (view==='final') db.quick=[];
      else db.batch=[];
      if (Date.now()-db.work>=25*MIN) db.work=Date.now();
      db.undo=null;
      save();
    } else if (action==='undo' && db.undo) undo();
    else if (!a) return;
    else if (action==='show'||action==='skip') {
      draft=game.querySelector('#sp-input')?.value || '';
      a.shown=true;
      a.skip=action==='skip';
      save();
    } else if (a.shown && (action==='yes'||action==='miss')) rate(action==='yes');
    else return;
    render();
  });
  return {route, progress:()=>{load();return {started:!!db.begun,count:known(),total:cards.length};}};
}
