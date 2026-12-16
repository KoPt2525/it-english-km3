(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const game = $('#game');
  const paths = {
    course: 'M6 4h12l2 2 2 11-2 2h-2l-4-4h-4l-4 4H4l-2-2L4 6z M6 10h5m-2.5-2.5v5M15 11h.2M18 8.5h.2',
    repeat: 'M20 7a9 9 0 0 0-15-1L3 9m0-6v6h6M4 17a9 9 0 0 0 15 1l2-3m0 6v-6h-6',
    book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
    moon: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
    sun: 'M16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    play: 'M6 4v16l14-8Z', shuffle: 'M3 6h2q3 0 7 6t7 6h2m-3 3 3-3-3-3M3 18h2q2 0 4-2.5M15 8q2-2 4-2h2m-3-3 3 3-3 3',
    arrow: 'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7 7-7-7 7-7', right:'m9 6 6 6-6 6',
    check: 'm4 12 5 5L20 6', close: 'M6 6l12 12M6 18 18 6',
    audio: 'M3 9h4l5-5v16l-5-5H3zM16 8q3 4 0 8m3-11q6 7 0 14',
    bulb: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
    undo:'M3 4v6h6M3 10l5-4a8 8 0 1 1-1 13',
    translate:'M2 6h12m-6-3v3m3 0q-1 8-8 11M5 9q1 4 6 6m1 6 5-12 5 12m-8-4h6',
    flag:'M5 21V4h9v3h6v9h-8v-3H5',
    words:'M3 4h13v13H3zM20 7v14H7M6 14l3.5-7 3.5 7m-6-2h5',
    build:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    chat:'M3 4h18v13H9l-6 4zM7 9h10M7 13h6'
  };
  const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${name === 'play' ? 'currentColor':'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  document.querySelectorAll('[data-icon]').forEach(node => node.outerHTML = icon(node.dataset.icon));
  const pad = n => String(n).padStart(2, '0');
  const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  function shuffled(length) {
    const order = Array.from({length}, (_,i) => i);
    for (let i=length-1; i>0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [order[i],order[j]] = [order[j],order[i]];
    }
    return order;
  }

  // Split only at the manually marked boundaries. The course stays the single source of answers.
  const source = DAYS.flatMap(day => day.groups.flatMap(g => g.items.map(item => ({...item, day}))));
  const lessons = source.map(({q,a,day},i) => {
    const entry = TRAINING[i];
    const text = a.replace(/<\/?strong>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
    const tokens = text.split(' ');
    let pos = 0;
    const rounds = entry.lengths.map(row => row.map(n => tokens.slice(pos, pos += n).join(' ')));
    if (pos !== tokens.length) throw Error('Разметка ответа №' + (i+1) + ' устарела');
    return {...entry, id:i+1, q, a, day, text, rounds, sizes:[entry.words.length, rounds.length, 1]};
  });
  const labels = ['Слова', 'Сборка', 'Самопроверка'];
  const stages = ['words', 'build', 'chat'];
  const points = [2, 3, 10];
  const STORE = 'km3-bytequest-v1';
  let saved;
  try { saved = JSON.parse(localStorage.getItem(STORE)); } catch {}
  const state = saved?.wins && saved?.errors ? saved : {wins:{}, errors:{}, last:1, topic:1};
  if (!DAYS.some(day=>day.n===state.topic)) state.topic=1;
  const key = (l,s,p) => [l.id,s,p].join('-');
  const won = (l,s,p) => state.wins[key(l,s,p)];
  const firstGap = (l,s) => Array.from({length:l.sizes[s]}, (_,i) => i).find(p => !won(l,s,p));
  const nextStage = l => l.sizes.findIndex((_,s) => firstGap(l,s) !== undefined);
  const completed = l => nextStage(l) === -1;
  const started = l => l.sizes.some((n,s) => Array.from({length:n}, (_,p) => won(l,s,p)).some(Boolean));
  const errors = () => Object.keys(state.errors);
  const errorLabel = k => {
    const [id,s,p] = k.split('-').map(Number);
    const l=lessons[id-1];
    return s===0 ? l.words[p][0] : s===1 ? 'Сборка · часть '+(p+1) : 'Самопроверка';
  };
  function updateStats() {
    $('#score').textContent = Object.values(state.wins).reduce((a,b) => a+b,0) + ' XP';
    $('#mistakes').hidden = !errors().length;
    $('#mistakes').textContent = errors().length;
    $('footer').textContent = 'Прогресс сохраняется в этом браузере';
  }
  function save() {
    updateStats();
    try { localStorage.setItem(STORE,JSON.stringify(state)); }
    catch { $('footer').textContent = 'Хранилище недоступно. Прогресс сохранится только до перезагрузки.'; }
  }
  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
    $('#theme').setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    $('meta[name=theme-color]').content = dark ? '#191823' : '#faf9f4';
  }
  $('#theme').onclick = () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('km3-theme-v1', root.dataset.theme); } catch {}
    syncTheme();
  };

  const sprint = createSprint({game,lessons,icon,say,stopAudio,toTop,escape});

  function home() {
    const rush = sprint.progress();
    const list = lessons.filter(l => l.day.n === state.topic);
    const last = lessons[state.last-1];
    const resume = last && state.topic===last.day.n && !completed(last) && (started(last) || errors().some(k=>k.startsWith(last.id+'-')));
    const target = resume ? last : list.find(l=>!completed(l)) || lessons.find(l=>!completed(l));
    const total = lessons.filter(completed).length;
    game.innerHTML = `<section class="banner frame">
      <div class="scene" aria-hidden="true"><img src="assets/bot.svg" alt="" class="bot"></div>
      <div class="hero-copy">
        <div class="kicker">${icon('flag')} КМ-3 · До контрольной</div>
        <h1 lang="en">IT English</h1>
        <p>${rush.started?'Просмотрено '+rush.count+' из '+rush.total+' карточек':'Вся лексика курса по 10 карточек за раз.'}</p>
        <div class="hero-actions">
          <a class="btn primary" href="#exam">${icon('play')}${rush.started?'Продолжить':'Начать'}</a>
          <a class="btn" href="#final">Перед контрольной</a>
        </div>
      </div>
    </section>
    <div class="course-title">
      <h2>Темы курса</h2>
      <div class="overall"><span>Пройдено <b>${total} из 68</b></span><div class="meter"><div style="width:${100*total/68}%"></div></div></div>
    </div>
    <div class="topics" role="group" aria-label="Темы курса">
      ${DAYS.map(d => {
        const items = lessons.filter(l=>l.day===d);
        return `<button class="topic t${d.n}" data-act="topic" data-i="${d.n}" aria-pressed="${state.topic===d.n}" aria-label="${d.title}, пройдено ${items.filter(completed).length} из ${items.length}">
          <img src="assets/topic${d.n}.svg" alt="" width="58" height="54">
          <span>${d.short}</span><span class="narrow">${['ПК','Софт','Код','Веб','Защита'][d.n-1]}</span><small>${items.filter(completed).length} / ${items.length}</small>
        </button>`;
      }).join('')}
    </div>
    <section class="lesson-list">
      <div class="section-title"><h2>${list[0].day.title}</h2><span>${list[0].day.range}</span></div>
      <div class="sp-lessons"><a class="link" href="${target ? '#lesson-'+target.id : '#review'}">${icon('play')}${resume?'Продолжить урок '+pad(target.id):target?'Начать урок '+pad(target.id):'Повторить'}</a>
      <a class="link" href="#talk">${icon('chat')}68 вопросов вслух</a>
      <button class="link" data-act="random">${icon('shuffle')}Случайный</button></div>
      <div class="lessons">${list.map(l => `<a class="lesson-row ${completed(l)?'done':''}" href="#lesson-${l.id}">
        <span class="num">${completed(l)?icon('check'):pad(l.id)}</span>
        <span>${l.title}${started(l)&&!completed(l)?'<small>В процессе</small>':''}</span>
        ${icon('right')}
      </a>`).join('')}</div>
    </section>`;
  }

  function review() {
    const desc = ['Переведи четыре слова или выражения.', 'Собери полный ответ по частям.', 'Ответь без подсказок и сверься с образцом.'];
    game.innerHTML = `<section class="review">
      <h1>Повторение</h1>
      <p class="muted">Выбери задание для случайного вопроса из всех 68.</p>
      <div class="quick">${labels.map((name,s)=>`<button data-act="practice" data-i="${s}" class="frame t${s+1}">
        ${icon(stages[s])}<b>${name}</b><span>${desc[s]}</span>${icon('arrow')}</button>`).join('')}
      </div>
      <div class="section-title"><h2>Работа над ошибками</h2>${errors().length?`<a href="#retry-${errors()[0]}" class="btn primary">Исправить ${icon('arrow')}</a>`:''}</div>
      ${errors().length ? `<p class="muted">Пройди задание ещё раз без ошибок, чтобы убрать его из списка.</p>
      <div class="lessons">${errors().map(k => {
        const id = Number(k.split('-')[0]);
        return `<a href="#retry-${k}" class="lesson-row"><span class="num">${pad(id)}</span><span>${lessons[id-1].title}<small>${errorLabel(k)}</small></span>${icon('right')}</a>`;
      }).join('')}</div>` :
      `<div class="empty frame"><img src="assets/bot.svg" alt="" width="80"><div><b>Ошибок нет</b><p>Здесь появятся задания, с которыми возникли трудности.</p></div></div>`}
    </section>`;
  }

  let lesson, stage, part, mode, task, showTranslation, draft, initialScore;
  const currentKey = () => key(lesson,stage,part);
  const count = () => lesson.sizes[stage];
  const current = () => lesson.rounds[part];
  const score = () => Object.values(state.wins).reduce((a,b)=>a+b,0);
  function openLesson(l, type, s, p) {
    lesson = l;
    mode = type;
    showTranslation = false;
    initialScore = score();
    draft = '';
    if (mode==='lesson') {
      state.last = l.id;
      state.topic = l.day.n;
      save();
      s = Math.max(0,nextStage(l));
      p = firstGap(l,s) ?? 0;
    }
    start(s,p);
  }
  function start(s,p=0) {
    stopAudio();
    stage = s;
    part = p;
    const order = shuffled(stage===1 ? current().length : lesson.words.length);
    if (stage===1 && order.every((v,i)=>i===v)) order.push(order.shift());
    task = {order, chosen:[], outcome:'', failed:false, hint:false, earned:0};
    exercise();
    toTop();
  }
  function stageBar() {
    return `<div class="stages" role="group" aria-label="Этап урока">${labels.map((label,i)=>`<button data-act="stage" data-i="${i}" aria-pressed="${i===stage}">
      ${firstGap(lesson,i)===undefined ? icon('check') : icon(stages[i])}${label}</button>`).join('')}</div>`;
  }
  const listen = what => 'speechSynthesis' in window ? `<button data-act="listen" data-say="${what}" class="listen" aria-label="Прослушать" title="Прослушать">${icon('audio')}</button>` : '';
  function question() {
    return `<div class="question"><div class="prompt"><h2 class="q-text" lang="en">${lesson.q}</h2>${listen('q')}</div>
      <button class="link" data-act="translate" aria-expanded="${showTranslation}">${icon('translate')}${showTranslation?'Скрыть перевод':'Перевод вопроса'}</button>
      ${showTranslation?`<p>${lesson.ru}</p>`:''}</div>`;
  }
  function exercise() {
    const l = lesson;
    const back = mode==='lesson' ? '#course' : '#review';
    const name = mode==='lesson' ? 'Урок' : mode==='retry'?'Повтор ошибки':'Вопрос';
    const stageLabel = stage===0?'Слово':stage===1?'Часть':'';
    game.innerHTML = `<article class="exercise">
      <div class="lesson-line"><a class="icon-btn" href="${back}" aria-label="Выйти">${icon('back')}</a>
        <h1>${name} ${pad(l.id)} <span>· ${l.title}</span></h1>
        <a class="icon-btn" href="reference.html#q${l.id}" title="Открыть в справочнике" aria-label="Открыть в справочнике">${icon('book')}</a>
      </div>
      ${mode==='lesson' ? stageBar() : ''}
      <section class="task frame">
        <div class="task-title">
          <b>${['Выбери перевод','Собери ответ','Ответь самостоятельно'][stage]}</b>
          ${stage!==2 ? `<span>${stageLabel} ${part+1} из ${count()}</span>` : ''}
        </div>
        ${stage!==2 ? `<div class="segments">${Array.from({length:count()},(_,p)=>`<i class="${p<part||p===part&&task.outcome==='good'?'filled':p===part?'here':''}"></i>`).join('')}</div>`:''}
        ${stage===0 ? words() : question() + (stage===1 ? build() : recall())}
        ${task.outcome && task.outcome!=='compare' ? feedback() : ''}
      </section>
      <p class="tip">${stage===0?'Выбери один из четырёх вариантов.':'Нажми на английское слово в вопросе или тексте ответа, чтобы увидеть перевод.'}</p>
    </article>`;
    if ($('#draft')) $('#draft').value = draft;
  }
  function words() {
    const [en] = lesson.words[part];
    const all = lesson.text+' '+lesson.q;
    const target = en.toLowerCase();
    const lower = all.toLowerCase();
    let index = lower.indexOf(target);
    while (index >= 0 && (/[a-z]/.test(lower.charAt(index-1)) || /[a-z]/.test(lower.charAt(index+en.length)))) {
      index = lower.indexOf(target,index+1);
    }
    if (index < 0) index = lower.indexOf(target);
    const before = all.slice(0,index).split(/[.!?] /).at(-1);
    const after = all.slice(index+en.length).split(/([.!?]) /,2).join('');
    const excerpt = (before.length>60 ? '…'+before.slice(-60).replace(/^\S*\s/,'') : before) +
      '<mark>'+all.slice(index,index+en.length)+'</mark>' +
      (after.length>70 ? after.slice(0,70).replace(/\s\S*$/,'')+'…' : after);
    return `<div class="term"><h2 lang="en">${en}</h2>${listen('term')}</div>
      <div class="choices">${task.order.map((i,n)=>{
        const checked = task.outcome && i===part;
        const wrong = task.outcome && i===task.choice && !checked;
        return `<button data-act="choose" data-i="${i}" class="option ${checked?'right':wrong?'wrong':''}" ${task.outcome?'disabled':''}>
          <span>${checked?icon('check'):wrong?icon('close'):n+1}</span>${lesson.words[i][1]}</button>`;
      }).join('')}</div>
      ${!task.outcome?`<button class="link context" data-act="hint">${icon('bulb')}${task.hint?'Скрыть контекст':'Показать в контексте'}</button>`:''}
      ${task.hint || task.outcome ? `<p class="excerpt answer" lang="en">${excerpt}</p>` : ''}`;
  }
  function hint() {
    return `<button data-act="hint" class="link">${icon('bulb')}${task.hint?'Скрыть подсказку':'Подсказка'}</button>`;
  }
  function build() {
    const r = current(), n = task.chosen.length;
    const previous = lesson.rounds.slice(0,part).flat().join(' ');
    const complete = task.outcome==='good';
    return `${previous ? `<details class="previous" ${task.expanded?'open':''}><summary>Уже собрано · ${part} из ${count()}</summary><p class="answer" lang="en">${previous}</p></details>` : ''}
      ${complete ? `<div class="assembled"><p class="answer" lang="en">${r.join(' ')}</p>${listen('round')}</div>` : `
      <div class="build-top"><span>Нажимай по порядку</span>
      <button class="link" data-act="undo" ${!n || task.outcome?'disabled':''}>${icon('undo')}Отменить</button></div>
      <div class="assembled ${task.outcome?'invalid':''}">
        ${n ? `<p lang="en">${task.chosen.map((j,i)=>`<button class="piece ${task.outcome?(i<task.prefix?'correct':'incorrect'):''}" data-act="remove" data-i="${i}" ${task.outcome?'disabled':''}>${r[j]}</button>`).join(' ')}</p>` : '<span>Здесь появится твой ответ</span>'}
      </div>
      <div class="bank" lang="en">${task.order.map((i,j)=>`<button class="chunk" data-act="add" data-i="${i}" ${task.chosen.includes(i)?'disabled':''}><span>${j+1}</span>${r[i]}</button>`).join('')}</div>
      ${!task.outcome ? `<div class="actions">${hint()}<button class="btn primary" data-act="check" ${n!==r.length?'disabled':''}>Проверить ${n}/${r.length}</button></div>
        ${task.hint?`<div class="hint">${lesson.hint}${correctPrefix()===r.length ? '<p>Все фрагменты на месте.</p>' : `<p>Дальше по образцу</p><b lang="en">${r[correctPrefix()]}</b>`}</div>`:''}` : ''}`}`;
  }
  function vocabularyCheck() {
    // Surface exact matches as a memory aid, never as a grade for a free-form answer.
    const normalize = value => ' '+value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';
    const typed = normalize(draft);
    return `<div class="vocab-check"><b>Слова из урока</b>
      <ul>${lesson.words.map(([en])=>{
        const found = typed.includes(normalize(en));
        return `<li lang="en" class="${found?'found':''}">${found?icon('check'):''}${en}</li>`;
      }).join('')}</ul>
      Галочкой отмечены точные совпадения. Другие формулировки тоже могут быть верными.
    </div>`;
  }
  function recall() {
    const compare = task.outcome==='compare';
    if (compare) {
      return `${draft.trim()?`<h3>Твой ответ</h3><div lang="en" class="draft">${escape(draft)}</div>${vocabularyCheck()}`:''}
        <h3>Ответ из справочника ${listen('a')}</h3>
        <div class="answer sample" lang="en">${lesson.a}</div>
        <div class="compare"><b>Удалось передать главные мысли?</b><p>Можно отвечать своими словами. Сверь определения и примеры.</p>
        <div class="actions"><button class="btn" data-act="again">Нужно повторить</button><button class="btn primary" data-act="remember">Да, получилось ${icon('check')}</button></div></div>`;
    }
    return `${task.failed?'<p role="status" class="notice">Вопрос добавлен в повторение. Попробуй ещё раз с подсказкой.</p>':''}<p class="instructions">Ответь вслух или напиши по-английски. Затем сравни ответ с образцом.</p>
      <textarea id="draft" lang="en" rows="5" placeholder="Type your answer here…" aria-label="Твой ответ на английском"></textarea>
      <div class="actions">${hint()}<button class="btn primary" data-act="compare">Сверить ответ ${icon('arrow')}</button></div>
      <a class="link to-oral" href="#talk-${lesson.id}">${icon('chat')}Тренировать короткий ответ</a>
      ${task.hint?`<div class="hint">${lesson.hint}<p>Начни так</p><b lang="en">${lesson.rounds[0][0]}…</b></div>`:''}`;
  }
  function correctPrefix() {
    const wrong = task.chosen.findIndex((v,i)=>v!==i);
    return wrong===-1 ? task.chosen.length : wrong;
  }
  function feedback() {
    const good = task.outcome==='good';
    const end = part===count()-1;
    const label = mode==='retry' || (mode==='practice' && end) ? 'К результату'
      : end ? (stage===0?'Собрать ответ':'Ответить самому') : 'Дальше';
    let title = 'Верно!';
    let detail = '';
    if (!good) {
      title = stage===0 ? 'Пока неверно' : 'Проверь порядок';
      detail = stage===0 ? lesson.words[part].join(' — ') :
        `На месте №${task.prefix+1} нужен фрагмент «${current()[task.prefix]}». Сохраним верное начало.`;
    } else if (stage===1) title = end && mode!=='retry' ? 'Весь ответ собран!' : 'Часть собрана!';
    return `${good&&stage===1&&end&&mode!=='retry'?`<details class="previous"><summary>Весь ответ</summary><div class="answer sample" lang="en">${lesson.a}</div></details>`:''}
      <div class="feedback ${good?'success':'failure'}" role="status"><div><b>${title} ${task.earned?'+'+task.earned+' XP':''}</b>
      ${detail?`<p>${detail}</p>`:''}${!good?'<small>Добавлено в повторение</small>':''}</div>
      <button class="btn ${good?'primary':''}" data-act="${good?'next':'retry'}">${good?label:'Исправить'} ${icon(good?'arrow':'undo')}</button></div>`;
  }
  function record(correct) {
    const k = currentKey();
    task.outcome = correct ? 'good' : 'bad';
    if (correct) {
      if (!state.wins[k]) {
        task.earned = points[stage];
        state.wins[k] = task.earned;
      }
      // A corrected attempt still gets a separate, unprompted review.
      if (!task.failed) delete state.errors[k];
    } else {
      task.failed = true;
      state.errors[k] = true;
    }
    save();
  }
  function next() {
    if (mode!=='retry' && part+1<count()) start(stage,part+1);
    else if (mode==='lesson' && stage<2) start(stage+1,firstGap(lesson,stage+1)??0);
    else result();
  }
  function result() {
    stopAudio();
    const l=lesson;
    const other=lessons.find(item=>item.id>l.id&&!completed(item)) || lessons.find(item=>!completed(item));
    const passed = completed(l), all = lessons.every(completed);
    const pending = errors().filter(k=>k.startsWith(l.id+'-'));
    const title = mode==='retry' ? (state.errors[currentKey()]?'Ещё раз позже':'Ошибка исправлена!')
      : mode==='practice' ? 'Тренировка завершена!' : all ? 'Все 68 уроков пройдены!' : passed ? 'Урок пройден!' : 'Самопроверка завершена';
    const nextError = errors().find(k=>k!==currentKey()) || errors()[0];
    const go = mode==='practice' ? `<button class="btn primary" data-act="practice" data-i="${stage}">Ещё вопрос ${icon('shuffle')}</button>`
      : mode==='retry' ? (nextError ? `<a class="btn primary" href="#retry-${nextError}" data-act="continue">Повторить ${icon('arrow')}</a>` : '')
      : !passed ? '<button class="btn primary" data-act="finish">Завершить урок</button>'
      : other ? `<a class="btn primary" href="#lesson-${other.id}">Урок ${pad(other.id)} ${icon('arrow')}</a>` : '';
    game.innerHTML = `<section class="summary frame">
      <img class="float" src="assets/bot.svg" width="118" alt="">
      <h1>${title}</h1>
      <p>${pad(l.id)} · ${l.title}</p>
      <div class="summary-score"><img src="assets/star.svg" alt="" width="24"> +${score()-initialScore} XP</div>
      ${mode==='lesson'?`<ul>${labels.map((label,i)=>`<li>${label}<b>${Array.from({length:l.sizes[i]},(_,p)=>won(l,i,p)).filter(Boolean).length}/${l.sizes[i]}</b></li>`).join('')}</ul>`:''}
      ${pending.length&&mode!=='retry'?`<a href="#review" class="link">${icon('repeat')}Заданий на повторение · ${pending.length}</a>`:''}
      <div class="actions"><a class="btn" href="${mode==='lesson'?'#course':'#review'}">${mode==='lesson'?'К курсу':'К повторению'}</a>${go}</div>
    </section>`;
    toTop();
  }

  let playing, timer;
  function stopAudio() {
    if (playing) {
      playing.classList.remove('playing');
      playing = null;
      speechSynthesis.cancel();
    }
  }
  function say(btn,customLine) {
    const active = playing === btn;
    stopAudio();
    if (active) return;
    const line = customLine || {q:lesson.q, term:lesson.words[part]?.[0], a:lesson.text, round:current()?.join(' ')}[btn.dataset.say];
    const msg = new SpeechSynthesisUtterance(line);
    msg.lang = 'en-US';
    msg.rate = .86;
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v=>v.lang==='en-US'&&v.localService) || voices.find(v=>v.lang.startsWith('en'));
    if (voice) msg.voice = voice;
    playing = btn;
    btn.classList.add('playing');
    msg.onend = msg.onerror = e => {
      if (playing!==btn) return;
      btn.classList.remove('playing');
      playing = null;
      if (e.type==='error') {
        $('#toast').textContent = 'Браузер не смог озвучить текст. Проверь доступность английского голоса.';
        $('#toast').hidden = false;
        clearTimeout(timer);
        timer = setTimeout(()=>$('#toast').hidden=true,4200);
      }
    };
    speechSynthesis.speak(msg);
  }
  function toTop() {
    window.scrollTo(0,0);
    game.focus({preventScroll:true});
  }
  function showAction() {
    const target = $('.feedback') || $('.compare') || $('.hint') || $('.excerpt');
    if (target) target.scrollIntoView({block:'nearest'});
  }
  game.addEventListener('input', e => {
    if (e.target.id==='draft') draft=e.target.value;
  });
  game.addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn || btn.disabled) return;
    const i = Number(btn.dataset.i);
    const action = btn.dataset.act;
    if (action==='listen') return say(btn);
    if (action==='continue') {
      if (btn.hash===location.hash) { e.preventDefault(); route(); }
      return;
    }
    if (action==='topic') {
      state.topic = i;
      save();
      home();
      $('.topic[aria-pressed=true]').focus({preventScroll:true});
      return;
    }
    if (action==='random') {
      const remaining=lessons.filter(l=>!completed(l));
      location.hash='lesson-'+pick(remaining.length?remaining:lessons).id;
      return;
    }
    if (action==='practice') {
      location.hash='practice-'+pick(lessons.filter(l=>l!==lesson)).id+'-'+i;
      return;
    }
    stopAudio();
    const top = window.scrollY;
    if ($('#draft')) draft=$('#draft').value;
    task.expanded = !!$('.previous[open]');
    switch(action) {
      case 'stage':
        if (i!==stage) start(i, firstGap(lesson,i)??0);
        return;
      case 'finish': return start(nextStage(lesson),firstGap(lesson,nextStage(lesson)));
      case 'translate': showTranslation=!showTranslation; break;
      case 'hint': task.hint=!task.hint; break;
      case 'choose': task.choice=i; record(i===part); break;
      case 'remove': task.chosen.splice(i,1); break;
      case 'undo': task.chosen.pop(); break;
      case 'add': task.chosen.push(i); break;
      case 'check':
        task.prefix=correctPrefix();
        record(task.prefix===current().length);
        break;
      case 'retry':
        task.outcome='';
        task.hint=false;
        if (stage===0) task.order=shuffled(count());
        else task.chosen=task.chosen.slice(0,task.prefix);
        break;
      case 'next': return next();
      case 'compare': task.outcome='compare'; break;
      case 'remember': record(true); return result();
      case 'again':
        record(false);
        task.outcome='';
        task.hint=true;
        draft='';
        break;
    }
    exercise();
    window.scrollTo(0,top);
    if (['check','choose','hint'].includes(action)) showAction();
    if (action==='compare') $('h3').scrollIntoView({block:'start'});
    if (action==='again'||action==='retry') $('.task').scrollIntoView({block:'start'});
    if (action==='add' && task.chosen.length===current().length) $('.actions').scrollIntoView({block:'nearest'});
    if (e.detail===0 && (action==='choose' || action==='add' || action==='check')) {
      const nextBtn = $('.feedback button') || $('.bank button:not([disabled])') || $('.actions .primary');
      nextBtn?.focus({preventScroll:true});
    }
  });

  function route() {
    stopAudio();
    window.closeWordPop();
    const hash=location.hash;
    if (/^#q\d+$/.test(hash)) return location.replace('reference.html'+hash);
    const match = hash.match(/^#(lesson|practice|retry)-(\d+)(?:-([012]))?(?:-(\d+))?$/);
    const l = match && lessons[Number(match[2])-1];
    const s = match && Number(match[3]||0);
    const p = match && Number(match[4]||0);
    const isReview = hash==='#review'||(l&&match[1]!=='lesson');
    $('#review-link').setAttribute('aria-current',isReview?'page':'false');
    $('#course-link').setAttribute('aria-current',isReview?'false':'page');
    document.body.classList.toggle('in-lesson', !!l);
    lesson=null;
    document.title = (l ? l.title+' · ' : isReview?'Повторение · ':'')+'IT English · КМ-3 — ByteQuest';
    if (sprint.route(hash)) return;
    if (l && p<l.sizes[s]) openLesson(l,match[1],s,p);
    else if (isReview) review();
    else home();
    toTop();
  }
  // Another tab or a page restored from the browser's history can have newer progress.
  function syncSaved() {
    try {
      const fresh = JSON.parse(localStorage.getItem(STORE));
      if (fresh?.wins && fresh?.errors) {
        state.wins = fresh.wins;
        state.errors = fresh.errors;
        updateStats();
        if ($('.banner')) home();
        if ($('.review')) review();
      }
      const theme = localStorage.getItem('km3-theme-v1');
      if (theme) document.documentElement.dataset.theme = theme;
      syncTheme();
    } catch {}
  }
  window.addEventListener('storage', e => {
    if (e.key===STORE || e.key==='km3-theme-v1') syncSaved();
  });
  window.addEventListener('hashchange',route);
  window.addEventListener('pagehide',stopAudio);
  window.addEventListener('pageshow', event => {
    if (event.persisted) syncSaved();
  });
  document.addEventListener('keydown', e => {
    if (!lesson || e.target.matches('textarea,input') || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (/^[1-5]$/.test(e.key)) {
      const btn=document.querySelectorAll('.option,.chunk')[Number(e.key)-1];
      if (btn && !btn.disabled) {e.preventDefault(); btn.click();}
    }
    if (e.key==='Enter' && !e.target.closest('button,a,summary')) {
      const btn=$('.feedback button,.actions [data-act="check"],[data-act="compare"]');
      if (btn) {e.preventDefault(); btn.click();}
    }
  });
  syncTheme();
  updateStats();
  route();
})();
