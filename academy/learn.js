(() => {
  'use strict';

  const screen = document.querySelector('#screen');
  const notice = document.querySelector('#study-notice');
  const languages = Object.freeze({en:'英语', id:'印尼语', ja:'日语', ko:'韩语', ru:'俄语', fr:'法语', de:'德语', es:'西班牙语', ar:'阿拉伯语'});
  const audioLocale = {en:'en-US', id:'id-ID', ja:'ja-JP', ko:'ko-KR', ru:'ru-RU', fr:'fr-FR', de:'de-DE', es:'es-ES', ar:'ar-SA'};
  const period = {monthly:'30 天', yearly:'365 天'};
  const apiBase = new URL('api/academy/', window.location.href);
  const isPublic = location.protocol === 'file:' || location.hostname.endsWith('.github.io');
  const defaultPlans = {enabled:false,mode:'disabled',items:[{id:'monthly',label:'月度会员'},{id:'yearly',label:'年度会员'}]};
  const guestKey = 'medibridge.academy.guest.v1';
  const preferencesKey = 'medibridge.academy.selection.v1';
  const reviews = [1,3,7,14,30];
  const DAY = 86400000;
  let online = false;
  let account = {user:null,member:{active:false},progress:[],plans:defaultPlans};
  let guest = readLocal(guestKey, []);
  if (!Array.isArray(guest)) guest = [];
  const knownViews = new Set(['path','review','membership','account']);
  let preference = readLocal(preferencesKey, {});
  let pageToken = 0;
  let lesson = null;
  let audio = null;
  let authMode = 'login';
  let pendingSubscription = null;

  function readLocal(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  }
  function writeLocal(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); return true; } catch { return false; }
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function code(lang) { return `lang="${lang}" dir="${lang === 'ar' ? 'rtl':'ltr'}"`; }
  function courseById(id) { return COURSES.find(course => course.id === id); }
  function unitTitle(course, unit) { return unit === 6 ? '综合情境演练' : course.modules[unit]?.title; }
  function validLang(lang) { return Object.hasOwn(languages,lang); }
  function isFree(course, lang, unit) { return unit === 0 || (unit === 6 && course === 'checkup' && ['en','id'].includes(lang)); }
  function sameUnit(a,b) { return a.course === b.course && a.lang === b.lang && a.unit === b.unit; }
  function profileProgress() { return account.user ? account.progress : guest; }
  function progressFor(query) { return profileProgress().find(row => sameUnit(row,query)); }
  function pageSelection() {
    const url = new URL(location.href);
    const course = courseById(url.searchParams.get('course')) || courseById(preference.course) || COURSES[0];
    const candidate = url.searchParams.get('lang');
    const lang = validLang(candidate) ? candidate : validLang(preference.lang) ? preference.lang : 'en';
    const value = url.searchParams.get('unit');
    const unit = /^[0-6]$/.test(value || '') ? Number(value) : null;
    return {course,lang,unit,review:url.searchParams.get('review') === '1',checkout:url.searchParams.get('checkout')};
  }
  function href(course,lang,unit,review=false) {
    const query = new URLSearchParams({course,lang});
    if (unit !== undefined && unit !== null) query.set('unit',unit);
    if (review) query.set('review','1');
    return `learn.html?${escapeHTML(query)}`;
  }
  function dateText(date) {
    const value = new Date(date);
    return date && Number.isFinite(+value) ? value.toLocaleDateString('zh-CN',{year:'numeric',month:'numeric',day:'numeric'}) : '';
  }
  function due(row) { return row.reviewAt && new Date(row.reviewAt).getTime() <= Date.now(); }
  function notify(message='', error=false) {
    notice.textContent = message;
    notice.classList.toggle('error', error);
  }
  function show(html) { screen.innerHTML = html; screen.removeAttribute('aria-busy'); }
  function button(action,label,style='secondary') {
    return `<button class="btn ${style}" data-study="${action}">${label}</button>`;
  }
  function selectList(type, selected) {
    const items = type === 'course' ? COURSES.map(c => [c.id,c.dept]) : Object.entries(languages);
    return `<select name="${type}" data-filter="${type}">${items.map(([id,name]) => `<option value="${id}" ${id === selected ? 'selected' : ''}>${name}</option>`).join('')}</select>`;
  }
  async function api(endpoint, body, requestOptions = {}) {
    const options = {...requestOptions, credentials:'same-origin', cache:'no-store'};
    if (body !== undefined) {
      options.method = 'POST';
      options.headers = {'Content-Type':'application/json'};
      options.body = JSON.stringify(body);
    }
    const response = await fetch(new URL(endpoint, apiBase), options);
    const value = await response.json().catch(() => null);
    if (!response.ok || !value) {
      const error = new Error(value?.error || '学习服务暂时无法处理，请稍后重试。');
      error.status = response.status;
      throw error;
    }
    return value;
  }
  function updateNavigation(view) {
    document.querySelectorAll('.study-header [data-view]').forEach(link => {
      if (link.dataset.view === view) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
    });
    document.querySelector('.account-link').textContent = account.user ? '我的账号' : '登录';
  }
  function move(url, replace=false) {
    history[replace ? 'replaceState' : 'pushState'](null,'',url);
    route();
  }
  function scope(view) {
    const selected = pageSelection();
    const hash = location.hash.slice(1);
    if (knownViews.has(hash) && hash !== 'path') return hash;
    if (selected.checkout === 'return' || selected.checkout === 'cancelled') return 'membership';
    return selected.unit === null || hash === 'path' ? (view || 'path') : 'lesson';
  }
  function courseAnchor(selection) { return href(selection.course.id,selection.lang); }
  function route() {
    const stamp = ++pageToken;
    stopSound();
    lesson = null;
    notify();
    const current = pageSelection();
    const view = scope();
    writeLocal(preferencesKey, (preference = {course:current.course.id,lang:current.lang}));
    updateNavigation(view);
    document.title = ({path:'学习路径',review:'复习',membership:'个人会员',account:'我的账号',lesson:'情景课堂'}[view]) + ' · 医语桥';
    if (view === 'path') return renderPath(current);
    if (view === 'review') return renderReview();
    if (view === 'account') return renderAccount();
    if (view === 'membership') return renderPlans(current);
    return openLesson(current, stamp);
  }

  function renderPath(selection) {
    const {course,lang} = selection;
    const learned = profileProgress().filter(item => item.course === course.id && item.lang === lang && item.unit < 6).length;
    const current = course.modules.findIndex((_,unit) => !progressFor({course:course.id,lang,unit}));
    const coursePath = course.modules.map((module, unit) => {
      const row = progressFor({course:course.id,lang,unit});
      const locked = !isFree(course.id,lang,unit) && !account.member?.active;
      const buttonText = locked ? '查看会员' : row ? '再练一次' : unit === current ? '开始' : '学习';
      const url = locked ? '#membership' : href(course.id,lang,unit);
      return `<li><span class="unit-no ${row ? 'done' : ''}">${row ? '✓' : String(unit+1).padStart(2,'0')}</span>
        <div><h3>${escapeHTML(module.title)}</h3><p>${row ? (due(row) ? '待复习' : '已完成 · ' + dateText(row.reviewAt) + '复习') : unit === 0 ? '免费练习' : '会员模块'}</p></div>
        <a class="btn ${buttonText === '开始' ? 'primary' : 'secondary'}" href="${url}">${buttonText}<span class="visually-hidden">${escapeHTML(module.title)}</span></a></li>`;
    }).join('');
    const showCase = ['en','id'].includes(lang);
    const caseFree = isFree(course.id,lang,6);
    const caseLink = caseFree || account.member?.active ? href(course.id, lang,6) : '#membership';
    show(`
      <h1>学习路径</h1><p class="study-intro">选择工作中最常用的科室和语种，从一个任务开始。学完一节，学习台会安排下次复习。</p>
      <div class="filter-row"><label>科室 ${selectList('course',course.id)}</label><label>学习语种 ${selectList('lang',lang)}</label></div>
      <div class="stage-grid">
        <section aria-labelledby="module-title"><h2 id="module-title" class="visually-hidden">${course.dept}模块</h2><ol class="lesson-list">${coursePath}</ol></section>
        <aside class="aside-stack" aria-label="本课程进度和综合演练">
          <div class="course-progress"><h2>${course.dept} · ${languages[lang]}</h2><p class="muted">已完成 ${learned} / ${course.modules.length} 个模块</p>
            <progress value="${learned}" max="${course.modules.length}" aria-label="课程进度"></progress></div>
          ${showCase ? `<div class="panel case-panel"><h2>${caseFree ? '来华体检接待演练' : course.dept+'综合演练'}</h2>
            <p class="muted">${caseFree ? '核对离境日期，确认报告语言，向报告团队交接。' : '处理连续 3 轮对话，完成一次沟通和交接。'}</p>
            <a class="btn primary" href="${caseLink}">${caseFree ? '免费演练' : account.member?.active ? '进入演练' : '查看会员'}</a></div>` : ''}
          ${!account.user ? '<p class="muted">当前进度保存在这个浏览器。<a class="inline-action" href="#account">账号与同步</a></p>' : ''}
        </aside>
      </div>`);
  }
  function renderReview() {
    const entries = profileProgress().filter(row => courseById(row.course) && validLang(row.lang) && unitTitle(courseById(row.course),row.unit));
    const toReview = entries.filter(due).sort((a,b) => new Date(a.reviewAt) - new Date(b.reviewAt));
    const upcoming = entries.filter(row => !due(row)).sort((a,b) => new Date(a.reviewAt) - new Date(b.reviewAt));
    show(`<h1>复习</h1><p>完成练习后，从第 1 天开始安排复习。每次到期复习后，间隔逐步延长。</p>
      <div class="study-review">
        ${toReview.length ? `<h2>到期练习（${toReview.length}）</h2><ol class="lesson-list">${toReview.map(row => {
          const course = courseById(row.course);
          return `<li><span class="unit-no">↻</span><div><h3>${unitTitle(course,row.unit)}</h3><p>${course.dept} · ${languages[row.lang]}</p></div>
          <a class="btn primary" href="${href(row.course,row.lang,row.unit,true)}">开始复习</a></li>`;
        }).join('')}</ol>` : '<div class="panel"><h2>目前没有到期练习</h2><p>可以回学习路径练一节新内容。</p><a class="text-link" href="#path">回到学习路径</a></div>'}
        ${upcoming.length ? `<div class="panel"><h2>接下来的复习</h2><ul class="rubric">${upcoming.slice(0,8).map(row => `<li>${dateText(row.reviewAt)} · ${unitTitle(courseById(row.course),row.unit)}（${languages[row.lang]}）</li>`).join('')}</ul></div>` : ''}
      </div>`);
  }

  function localLesson(query) {
    const {course,lang,unit} = query;
    if (unit === 6) return {kind:'case',scenario:ACADEMY_PREVIEW};
    const cue = PHRASES[course.id][unit];
    const info = course.modules[unit];
    return {kind:'module',title:info.title,task:info.detail,sentence:cue[lang],translation:cue.zh};
  }
  async function openLesson(selection, stamp) {
    const {course,lang,unit,review} = selection;
    if (unit === 6 && !['id','en'].includes(lang)) {
      show(`<h1>请选择演练语种</h1><p>综合案例提供英语和印尼语。其他语种可继续学习科室模块。</p><a class="text-link" href="${courseAnchor(selection)}">返回学习路径</a>`);
      return;
    }
    if (isFree(course.id,lang,unit)) {
      lesson = {selection,data:localLesson(selection), step:0, showZH:false, showSource:false, score:0, choice:null, draft:'', saved:false, review};
      renderLesson();
      return;
    }
    if (!online || !account.member?.active) {
      show(`<h1>${escapeHTML(unitTitle(course,unit))}</h1><p>这是个人会员练习。你可以在任一科室先体验首个模块。</p>
      <div class="form-actions"><a class="btn secondary" href="${href(course.id,lang,0)}">练习免费模块</a><a class="btn primary" href="#membership">查看会员</a></div>`);
      return;
    }
    screen.setAttribute('aria-busy','true');
    screen.innerHTML = '<p>正在打开练习…</p>';
    try {
      const params = new URLSearchParams({course:course.id,lang,unit});
      const data = await api('lesson?' + params);
      if (stamp !== pageToken) return;
      lesson = {selection,data,step:0,showZH:false,showSource:false,score:0,choice:null,draft:'',saved:false,review};
      renderLesson();
    } catch (error) {
      if (stamp !== pageToken) return;
      show(`<h1>暂时无法打开练习</h1><p>${escapeHTML(error.message)}</p><a href="${courseAnchor(selection)}" class="text-link">返回学习路径</a>`);
    }
  }
  function lessonFrame(title,step,total,body) {
    const {selection} = lesson;
    show(`<article class="lesson-workspace">
      <div class="lesson-crumb"><a href="${courseAnchor(selection)}">‹ 学习路径</a><span>${selection.course.dept} · ${languages[selection.lang]}${lesson.review ? ' · 复习' : ''}</span></div>
      <div class="lesson-title"><h1>${escapeHTML(title)}</h1>
      <progress class="lesson-progress" value="${step}" max="${total}" aria-label="练习进度">${step} / ${total}</progress></div>
      <div class="panel lesson-panel">${body}</div>
    </article>`);
  }
  function renderLesson() {
    const {data} = lesson;
    if (data.kind === 'case') renderCase(); else renderModule();
  }
  function renderModule() {
    const {step,data,selection,showSource,draft} = lesson;
    if (step >= 3) return renderCompletion();
    const sentence = `<div class="sentence"><p class="foreign" ${code(selection.lang)}>${escapeHTML(data.sentence)}</p><p class="muted">${escapeHTML(data.translation)}</p></div>`;
    let body;
    if (step === 0) body = `<p class="editorial-kicker">第 1 步 · 听</p><h2 tabindex="-1">抓住要传达的信息</h2><p>${escapeHTML(data.task)}</p>
      <div class="actions">${button('sound','播放')}${button('slow','慢速播放')}${button('source',showSource?'收起文本':'显示文本')}</div>
      ${showSource ? sentence : ''}<div class="actions">${button('next','我听完了','primary')}</div>`;
    if (step === 1) body = `<p class="editorial-kicker">第 2 步 · 复述</p><h2 tabindex="-1">轮到你说</h2><p>${escapeHTML(data.translation)}</p>
      <label for="draft" class="draft-label">用${languages[selection.lang]}说一遍，也可以在这里写下来
        <textarea id="draft" ${code(selection.lang)} maxlength="500" placeholder="选填 · 练习时不要填个人信息">${escapeHTML(draft)}</textarea></label>
      <div class="actions">${button('sound','再听一句')}${button('next','对照示例','primary')}</div>`;
    if (step === 2) body = `<p class="editorial-kicker">第 3 步 · 核对</p><h2 tabindex="-1">对照表达，给自己一个反馈</h2>
      ${sentence}${draft.trim() ? `<h3>你的复述</h3><p class="sentence" ${code(selection.lang)}>${escapeHTML(draft)}</p>` : ''}
      <p class="muted self-review-note">看一看关键信息是否说全，有没有改变原意。这里只保存自评结果。</p>
      <div class="actions">${button('sound','再听一句')}${button('self-review','再练一次')}${button('self-pass','信息已表达清楚','primary')}</div>`;
    lessonFrame(data.title, step,3,body);
  }
  function renderCase() {
    const {scenario} = lesson.data;
    const {step,selection,choice,showZH} = lesson;
    const {lang} = selection;
    const total = scenario.turns.length + 2;
    if (step >= total) return renderCompletion();
    if (step === total - 1) return renderHandoff(total);
    if (step === 0) {
      lessonFrame(scenario.title,0,total,`<p class="editorial-kicker">连续情境 · ${escapeHTML(scenario.role)}</p>
        <h2 tabindex="-1">你的工作任务</h2><p>${escapeHTML(scenario.task)}</p><p class="sentence">${escapeHTML(scenario.goal)}</p>
        <div class="actions">${button('next','开始演练','primary')}</div>`);
      return;
    }
    const turn = scenario.turns[step-1];
    const answer = choice === null ? null : turn.options[choice];
    const options = turn.options.map((option,index) => {
      let style = '';
      if (answer && option.correct) style = 'correct';
      if (answer && choice === index && !option.correct) style = 'incorrect';
      return `<button class="${style}" data-pick="${index}" ${answer ? 'disabled' : ''}><span ${code(lang)}>${escapeHTML(option[lang])}</span>${showZH ? `<span class="muted">${escapeHTML(option.zh)}</span>` : ''}</button>`;
    }).join('');
    lessonFrame(scenario.title,step,total,`
      <p class="editorial-kicker">第 ${step} 轮 / 共 ${scenario.turns.length} 轮</p><h2 tabindex="-1">你会怎么回应？</h2>
      <div class="sentence"><p class="foreign" ${code(lang)}>${escapeHTML(turn[lang])}</p>${showZH ? `<p class="muted">${escapeHTML(turn.zh)}</p>` : ''}</div>
      <div class="actions">${button('sound','播放')}${button('slow','慢速播放')}${button('translate',showZH?'隐藏中文':'显示中文')}</div>
      <div class="choice-list" role="group" aria-label="选择回应">${options}</div>
      ${answer ? `<div class="feedback ${answer.correct?'':'wrong'}" role="status"><strong>${answer.correct?'这个回应合适':'这个回应需要调整'}</strong><p>${escapeHTML(answer.feedback)}</p>
      ${!answer.correct ? `<p class="muted">${escapeHTML(turn.options.find(item=>item.correct).feedback)}</p>` : ''}</div>
      <div class="actions">${button('next',step === scenario.turns.length ? '进行交接' : '继续下一轮','primary')}</div>` : ''}`);
  }
  function renderHandoff(total) {
    const {data,step,selection,draft,showSource} = lesson;
    const handoff = data.scenario.handoff;
    const lang = selection.lang;
    lessonFrame(data.scenario.title,step,total,`
      <p class="editorial-kicker">交接练习</p><h2 tabindex="-1">把下一步交给同事</h2><p>${escapeHTML(handoff.prompt)}</p>
      <label class="draft-label" for="draft">用${languages[lang]}说一遍，或写下你的交接
        <textarea id="draft" ${code(lang)} maxlength="600" placeholder="选填 · 示例中的人员和日期可用于练习">${escapeHTML(draft)}</textarea>
      </label>
      <div class="actions">${button('source',showSource ? '收起参考交接' : '对照参考交接')}${button('sound','听参考交接')}</div>
      ${showSource ? `<div class="sentence"><p class="foreign" ${code(lang)}>${escapeHTML(handoff[lang])}</p><p class="muted">${escapeHTML(handoff.zh)}</p></div>` : ''}
      <div class="actions">${button('next','查看复盘','primary')}</div>`);
  }
  function renderCompletion() {
    const {data,selection,saved,score} = lesson;
    const {course,lang,unit} = selection;
    const isCase = data.kind === 'case';
    const checks = isCase ? `<ol class="rubric">${data.scenario.rubric.map(line => `<li>${escapeHTML(line)}</li>`).join('')}</ol>` : '';
    const ratio = isCase ? `首次作答答对 ${score} / ${data.scenario.turns.length} 轮。请按下面的要点复盘这次交接。` : score === 100 ? '你已完成听读、复述和自评。下次可以先遮住范例，尝试完整说出来。' : '这句已经加入复习。下次先尝试说出关键内容，再对照范例。';
    const next = unit < 5 ? href(course.id,lang,unit+1) : courseAnchor(selection);
    const total = isCase ? data.scenario.turns.length + 2 : 3;
    lessonFrame(isCase ? data.scenario.title : data.title,total,total,`
      <p class="editorial-kicker">练习复盘</p><h2 tabindex="-1">${saved ? '已完成这次练习' : '核对并保存练习'}</h2><p>${ratio}</p>${checks}
      <div class="actions">${saved ? `<a href="${next}" class="btn primary">${unit < 5 ? '查看下一模块' : '返回学习路径'}</a><a href="#review" class="btn secondary">查看复习安排</a>` :
        button('save-progress','保存进度','primary')}${button('again','重新练习')}</div>`);
  }
  function focusLesson() {
    screen.querySelector('.lesson-panel h2')?.focus({preventScroll:true});
    screen.querySelector('.lesson-panel')?.scrollIntoView({block:'nearest'});
  }
  function stopSound() {
    if (!audio) return;
    audio = null;
    window.speechSynthesis?.cancel();
  }
  function play(fast) {
    stopSound();
    const synth = window.speechSynthesis;
    const {selection,data,step} = lesson;
    const speech = data.kind === 'case' ?
      (step === data.scenario.turns.length + 1 ? data.scenario.handoff?.[selection.lang] : data.scenario.turns[step-1]?.[selection.lang]) :
      data.sentence;
    if (!speech || !synth || !window.SpeechSynthesisUtterance) {
      notify('这个设备暂时无法朗读，可以使用文字练习。');
      return;
    }
    const candidates = synth.getVoices();
    const matching = candidates.filter(voice => voice.lang.replace('_','-').toLowerCase().split('-')[0] === selection.lang);
    if (candidates.length && !matching.length) {
      notify('这个设备缺少对应语种的语音，可以查看文本练习。');
      return;
    }
    audio = new SpeechSynthesisUtterance(speech);
    audio.rate = fast ? .93 : .72;
    audio.lang = audioLocale[selection.lang];
    if (matching.length) audio.voice = matching.find(voice=>voice.localService) || matching[0];
    audio.onerror = event => {
      if (!['interrupted','canceled'].includes(event.error)) notify('没有播放成功，请重试或查看文本。');
    };
    synth.speak(audio);
  }
  async function saveLesson(control) {
    const item = lesson;
    if (item.saved || control.disabled) return;
    control.disabled = true;
    const {selection,data,score,review} = item;
    const payload = {course:selection.course.id,lang:selection.lang,unit:selection.unit,score:data.kind === 'case' ? Math.round(score / data.scenario.turns.length * 100) : score,review};
    try {
      let persisted = true;
      if (account.user) {
        account = await api('progress',payload);
      } else {
        const previous = progressFor(payload);
        const eligible = review && due(previous || {});
        const reviewCount = (previous?.reviewCount || 0) + (eligible ? 1 : 0);
        const interval = reviews[Math.min(reviewCount,reviews.length - 1)];
        const now = Date.now();
        const next = {course:payload.course,lang:payload.lang,unit:payload.unit,score:payload.score,completedAt:new Date(now).toISOString(),reviewCount,
          reviewAt: previous && !eligible ? previous.reviewAt : new Date(now + interval * DAY).toISOString()};
        guest = [...guest.filter(record => !sameUnit(record,next)),next];
        persisted = writeLocal(guestKey,guest);
      }
      if (item !== lesson) return;
      item.saved = true;
      renderLesson();
      focusLesson();
      notify(account.user ? '已同步到你的账号。' : persisted ? '已保存到本浏览器。' : '浏览器阻止了存储，进度仅在本次打开时可用。');
    } catch(error) {
      if (item === lesson) notify(error.message,true);
    } finally { control.disabled = false; }
  }

  function renderAccount() {
    const title = authMode === 'register' ? '创建学习账号' : '登录学习账号';
    if (!online) {
      show(`<h1>学习账号</h1><div class="panel auth-panel"><h2>账号服务暂未开放</h2>
        <p>你可以继续免费体验。练习进度保存在当前浏览器，换设备后需要重新开始。</p>
        <a class="text-link" href="#path">回到学习路径</a></div>`);
      return;
    }
    if (account.user) {
      show(`<h1>我的账号</h1><div class="panel auth-panel"><h2>已登录</h2><p class="account-email">${escapeHTML(account.user.email)}</p>
        <p>${account.member?.active ? '会员有效期至 '+dateText(account.member.expiresAt) : '当前为免费账号'}</p>
        <div class="form-actions"><a class="btn primary" href="#membership">查看会员</a>${button('signout','退出登录')}</div></div>`);
      return;
    }
    show(`<h1>${title}</h1><p>登录后可以在其他设备继续练习。</p><div class="panel auth-panel"><form id="account-form">
      <label>电子邮箱<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <label>密码<input name="password" type="password" minlength="10" maxlength="128" autocomplete="${authMode === 'register' ? 'new-password' : 'current-password'}" required></label>
      <p class="muted">${authMode === 'register' ? '请使用至少 10 个字符。账号只保存邮箱、学习进度及会员状态。' : '忘记密码时，请联系运营方核验账号。'}</p>
      <div class="form-actions"><button type="submit" class="btn primary">${authMode === 'register' ? '创建账号' : '登录'}</button>
      ${button('auth-mode',authMode === 'register' ? '已有账号，去登录' : '没有账号，去注册')}</div>
      </form></div>`);
  }
  async function syncGuest() {
    const candidates = guest.filter(row => courseById(row.course) && validLang(row.lang) && isFree(row.course,row.lang,row.unit));
    let failed = false;
    for (const row of candidates) {
      try {
        if (!account.progress.some(existing=>sameUnit(existing,row))) {
          const fresh = await api('progress',{course:row.course,lang:row.lang,unit:row.unit,score:row.score});
          account = fresh;
        }
        guest = guest.filter(existing=>!sameUnit(existing,row));
        writeLocal(guestKey,guest);
      } catch { failed = true; }
    }
    return failed;
  }
  function formatPrice(plan) {
    if (!Number.isInteger(plan.price) || !plan.currency) return '金额以收银台为准';
    const symbols = {CNY:'¥'};
    const currency = plan.currency.toUpperCase();
    return (symbols[currency] || currency+' ') + (plan.price/100).toLocaleString('zh-CN',{maximumFractionDigits:2});
  }
  let returnPoll;
  let returnWasChecked = false;
  function renderPlans(selection) {
    const plans = account.plans || defaultPlans;
    const enabled = online && plans.enabled;
    const items = plans.items?.length ? plans.items : defaultPlans.items;
    const active = account.member?.active;
    show(`<h1>个人会员</h1><p class="study-intro">解锁全科室学习路径和综合演练。会员采用一次性预付，到期后可主动续费。</p>
      ${active ? `<div class="study-status">当前已开通，有效至 ${dateText(account.member.expiresAt)}。再次购买从有效期结束后顺延。</div>` : ''}
      ${selection.checkout === 'return' ? `<div class="study-status"><p>已返回医语桥。会员状态以支付平台的确认结果为准。${active?' 当前已开通。':''}</p>${button('refresh-member','刷新会员状态')}</div>` : ''}
      ${selection.checkout === 'cancelled' ? '<div class="study-status">已返回会员页。若已付款，可刷新会员状态查看确认结果。</div>' : ''}
      ${!enabled ? '<div class="study-status">会员收款暂未开放，免费课程可以直接练习。</div>' : plans.mode === 'sandbox' ? '<div class="study-status">当前连接支付宝沙箱，订单和会员状态仅用于支付测试。</div>' : ''}
      <div class="payment-grid">
        <article class="offering"><h2>免费体验</h2><p class="payment-price">¥0</p>
          <p class="payment-benefits">每科首个练习、双语科室对话和英语或印尼语体检案例。</p>
          <a class="btn secondary" href="${href('checkup','en',6)}">开始体验</a></article>
        ${items.map(plan => `<article class="offering"><h2>${escapeHTML(plan.label)}</h2>
          <p class="payment-price">${enabled ? escapeHTML(formatPrice(plan)) : '价格待发布'} · ${period[plan.id] || ''}</p>
          <p class="payment-benefits">完整模块与课程复习，英语、印尼语综合案例。购买后在账号中查看到期日。</p>
          ${enabled ? `<button class="btn primary" data-purchase="${escapeHTML(plan.id)}">用支付宝${active ? '续费' : '开通'}</button>` : '<button class="btn secondary" disabled>暂未开放</button>'}</article>`).join('')}
      </div>`);
    if (selection.checkout === 'return' && online && account.user && !active && !returnWasChecked) {
      returnWasChecked = true;
      clearTimeout(returnPoll);
      returnPoll = setTimeout(() => {
        if (pageSelection().checkout === 'return' && scope() === 'membership') refreshMember(false);
      }, 3000);
    }
  }
  async function purchase(plan,control) {
    if (!account.user) {
      pendingSubscription = plan;
      move('#account');
      notify('请先登录。付款后会员权益会开通到这个账号。');
      return;
    }
    if (!account.plans?.enabled || control.disabled) return;
    control.disabled = true;
    try {
      const mobile = navigator.userAgentData?.mobile ?? window.matchMedia('(max-width: 760px) and (pointer: coarse)').matches;
      const result = await api('checkout',{plan,mobile});
      const destination = new URL(result.url,location.href);
      if (destination.protocol !== 'https:' && destination.origin !== location.origin) throw new Error('收银台地址无效。');
      location.assign(destination.href);
    } catch (error) {
      notify(error.message,true);
    } finally { control.disabled = false; }
  }
  async function refreshMember(userFeedback = true) {
    try {
      account = await api('state');
      updateNavigation(scope());
      if (scope() === 'membership') renderPlans(pageSelection());
      if (userFeedback) notify(account.member?.active ? '会员已生效，有效期至 ' + dateText(account.member.expiresAt) + '。' : '目前还没有已生效的会员，请稍后再查。');
    } catch (error) { if (userFeedback) notify(error.message,true); }
  }

  screen.addEventListener('click', async event => {
    const chosen = event.target.closest('[data-pick]');
    if (chosen && lesson?.choice === null) {
      lesson.choice = Number(chosen.dataset.pick);
      if (lesson.data.scenario.turns[lesson.step-1].options[lesson.choice].correct) lesson.score += 1;
      renderLesson();
      screen.querySelector('.feedback').scrollIntoView({block:'nearest'});
      return;
    }
    const buying = event.target.closest('[data-purchase]');
    if (buying) return purchase(buying.dataset.purchase,buying);
    const button = event.target.closest('[data-study]');
    const action = button?.dataset.study;
    if (!action) return;
    if (action === 'auth-mode') { authMode = authMode === 'login' ? 'register' : 'login'; return renderAccount(); }
    if (action === 'signout') {
      button.disabled = true;
      try {
        await api('logout',{});
        account = await api('state');
        route();
      } catch (error) { notify(error.message,true); }
      finally { button.disabled = false; }
      return;
    }
    if (action === 'refresh-member') return refreshMember();
    if (!lesson) return;
    if (action === 'sound' || action === 'slow') return play(action === 'sound');
    if (action === 'save-progress') return saveLesson(button);
    const draft = screen.querySelector('#draft');
    if (draft) lesson.draft = draft.value;
    switch (action) {
      case 'source': lesson.showSource = !lesson.showSource; break;
      case 'translate': lesson.showZH = !lesson.showZH; break;
      case 'next': lesson.step += 1; lesson.choice = null; break;
      case 'self-review': lesson.score = 65; lesson.step = 3; break;
      case 'self-pass': lesson.score = 100; lesson.step = 3; break;
      case 'again':
        Object.assign(lesson,{step:0,score:0,choice:null,draft:'',saved:false,showSource:false,showZH:false});
        break;
      default: return;
    }
    stopSound();
    renderLesson();
    if (action === 'source' || action === 'translate') screen.querySelector(`[data-study="${action}"]`)?.focus({preventScroll:true});
    else focusLesson();
  });
  screen.addEventListener('change', event => {
    const type = event.target.dataset.filter;
    if (!type) return;
    const {course,lang} = pageSelection();
    const result = href(type === 'course' ? event.target.value : course.id, type === 'lang' ? event.target.value : lang).replaceAll('&amp;','&');
    move(result);
    screen.querySelector(`[data-filter="${type}"]`)?.focus({preventScroll:true});
  });
  screen.addEventListener('submit', async event => {
    if (event.target.id !== 'account-form') return;
    event.preventDefault();
    const form = event.target;
    const control = form.querySelector('[type=submit]');
    if (control.disabled) return;
    control.disabled = true;
    notify();
    try {
      account = await api(authMode,Object.fromEntries(new FormData(form)));
      const failed = await syncGuest();
      const returnToPlan = pendingSubscription !== null;
      pendingSubscription = null;
      move(returnToPlan ? '#membership' : '#path');
      notify(failed ? '已登录。部分本机练习暂时未同步。' : '已登录，可以继续学习。');
    } catch (error) { notify(error.message,true); }
    finally { control.disabled = false; }
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
    const target = new URL(link.href);
    if (target.origin === location.origin && target.pathname === location.pathname &&
        (link.getAttribute('href').startsWith('learn.html') || knownViews.has(target.hash.slice(1)))) {
      event.preventDefault();
      if (knownViews.has(target.hash.slice(1))) {
        target.searchParams.delete('unit');
        target.searchParams.delete('review');
        target.searchParams.delete('checkout');
      }
      move(target.href);
      window.scrollTo({top:0,behavior:'instant'});
    }
  });
  window.addEventListener('popstate',route);
  window.addEventListener('pagehide',stopSound);
  window.speechSynthesis?.getVoices();
  route();
  if (!isPublic) {
    api('state',undefined,{signal:AbortSignal.timeout(4500)}).then(state => {
      if (!Array.isArray(state.progress) || !state.plans) return;
      online = true;
      account = state;
      if (lesson) updateNavigation(scope());
      else route();
    }).catch(() => {});
  }
})();
