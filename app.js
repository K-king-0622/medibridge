
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const paths = {
  bookmark: '<path d="M6.5 3h11A1.5 1.5 0 0 1 19 4.5V21l-7-4.5L5 21V4.5A1.5 1.5 0 0 1 6.5 3Z"/>',
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  up: '<path d="M5 19 18.5 5.5M6 5h13v13"/>',
  top: '<path d="M12 21V4m-7 7 7-7 7 7"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  x: '<path d="m5 5 14 14m0-14L5 19"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  playCircle: '<circle cx="12" cy="12" r="9.5"/><path d="M10 8.6v6.8l5.7-3.4z" fill="currentColor" stroke-width="1.2"/>',
  wave: '<path stroke-width="2.4" d="M2 11v2m5-6v10m5-14v18m5-15v12m5-8v4"/>',
  globe: '<circle cx="12" cy="12" r="9.7"/><ellipse cx="12" cy="12" rx="4.2" ry="9.7"/><path d="M2.3 12h19.4"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1.4"/><path d="M7.8 4H5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3M8 11h8m-8 5h6"/>',
  checkup: '<rect x="4" y="4" width="16" height="18" rx="2"/><rect x="8" y="2" width="8" height="4" rx="1" fill="white"/><path d="m8 14 3 3 5-6"/>',
  surgery: '<path d="m12 9 6.3-6.3a2.12 2.12 0 0 1 3 3L15 12m-3-3 3 3-7 7c-2 2-4 2.6-6 2l3-5 7-7zm-3 3 3 3"/>',
  internal: '<path d="M5 3H3v5a5 5 0 0 0 10 0V3h-2M8 13v2a5.5 5.5 0 0 0 11 0v-2"/><circle cx="19" cy="10.5" r="2.5"/>',
  cardio: '<path d="M3 10c-2-6 5-10 9-5 4-5 11-1 9 5M4 15l8 7 8-7M1 12h6l2-3 4 7 2-5 2 1h6"/>',
  dental: '<path d="M5 13C-1 4 5 1 10 3q2 1 4 0c5-2 11 1 5 10-1 2-1 8-4 8s0-7-3-7-1 7-3 7-3-6-4-8Z"/>',
  pediatrics: '<circle cx="12" cy="12" r="9"/><path d="M11 4q5 3 0 4m-3 3v1m8-1v1m-7 4q3 3 6 0"/>',
  obgyn: '<circle cx="12" cy="8.5" r="6"/><path d="M12 15v7m-3.5-3.5h7"/>',
  emergency: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V3h8v4m-4 4v6m-3-3h6"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  download: '<path d="M12 2v13m-5-5 5 5 5-5M3 16v4a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-4"/>',
  play: '<path d="M6 4 20 12 6 20Z" fill="currentColor"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  sound: '<path d="M11 4 5 9H2v6h3l6 5V4ZM15 8q4 4 0 8m3-11q7 7 0 14"/>',
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
$$('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));
const langs = {
  en: ['英语','us','en-US'], ja: ['日语','jp','ja-JP'], ko: ['韩语','kr','ko-KR'],
  ru: ['俄语','ru','ru-RU'], fr: ['法语','fr','fr-FR'], de: ['德语','de','de-DE'],
  es: ['西班牙语','es','es-ES'], ar: ['阿拉伯语','sa','ar-SA'], id: ['印尼语','id','id-ID']
};
const langCodes = Object.keys(langs);
const findCourse = id => COURSES.find(c => c.id === id);
const state = {lang: 'all', level: '全部难度', expanded: false, course: 'checkup', lessonLang: 'en'};
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem('medibridge.saved') || '[]');
  if (Array.isArray(ids)) saved = new Set(ids.filter(findCourse));
} catch { /* The catalog still works with browser storage disabled. */ }

function flag(lang) {
  return `<img class="flag ${lang}" src="assets/flags/${langs[lang][1]}.png" alt="">`;
}
function i18n(lang) {
  return `lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`;
}
function option(value, name, selected) {
  return `<option value="${value}" ${value === selected ? 'selected' : ''}>${name}</option>`;
}
function select(kind, selected, id, all = '') {
  const options = kind === 'lang' ? langCodes.map(l => option(l,langs[l][0],selected)) :
    COURSES.map(c => option(c.id,c.dept,selected));
  return `<div class="select-wrap"><select id="${id}" aria-label="${kind === 'lang' ? '选择语种' : '选择科室'}">${all ? option('',all,selected) : ''}${options.join('')}</select>${icon('down')}</div>`;
}
const bar = $('#language-bar');
bar.innerHTML = ['all', ...langCodes].map(l => `<button class="lang" data-lang="${l}">${l === 'all' ? `<span class="flag">${icon('globe')}</span>全部语种` : flag(l) + langs[l][0]}</button>`).join('');
const levels = ['全部难度','入门','进阶','高级'];
$('#levels').innerHTML = levels.map(level => `<button data-level="${level}">${level}</button>`).join('');

function bookmark(c) {
  const on = saved.has(c.id);
  return `<button class="bookmark" aria-label="${on ? '取消收藏' : '收藏'}${c.dept}课程" aria-pressed="${on}" data-action="save" data-course="${c.id}">${icon('bookmark')}</button>`;
}
function card(c) {
  return `<article class="course">
    <div class="cover"><img src="assets/${c.id}.webp" alt=""><span class="tag">${icon(c.id)}${c.dept}</span></div>
    <div class="card-body">
      <h3><button data-action="detail" data-course="${c.id}">${c.title}</button></h3>
      <p>${c.summary}</p>
      <div class="meta"><span>${icon('clock')}6 个模块</span><span>${icon('globe')}${state.lang === 'all' ? '9 种语言' : langs[state.lang][0]}</span><strong>${c.level}</strong></div>
    </div>${bookmark(c)}
  </article>`;
}
function updateCatalog() {
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === state.lang));
  $$('[data-level]').forEach(b => b.setAttribute('aria-pressed', b.dataset.level === state.level));
  const term = $('#search').value.trim().toLowerCase();
  const results = COURSES.filter(c => (state.level === levels[0] || c.level === state.level) &&
    [c.dept,c.title,c.summary,c.roles.join(''),...c.modules.map(m => m.title)].some(t => t.toLowerCase().includes(term)));
  $('#grid').innerHTML = (state.expanded ? results : COURSES.slice(0,4)).map(card).join('') ||
    '<div class="empty"><p>没有匹配的课程，换个科室或难度试试。</p><button class="text-link" data-action="reset">清除筛选</button></div>';
  $('#course-title').innerHTML = (state.lang === 'all' ? '' : `<span>${langs[state.lang][0]} · </span>`) + (state.lang === 'all' ? '按科室开始学习' : '科室课程');
  $('#filters').hidden = !state.expanded;
  $('#expand').setAttribute('aria-expanded', state.expanded);
  $('#expand').innerHTML = state.expanded ? '收起课程'+icon('top') : '查看全部课程'+icon('arrow');
}
function resetResults() {
  $('#search').value = '';
  state.level = levels[0];
  updateCatalog();
}
function setLang(lang) {
  state.lang = lang;
  state.lessonLang = lang === 'all' ? 'en' : lang;
  updateCatalog();
  renderPractice();
}
$('#expand').onclick = () => {
  state.expanded = !state.expanded;
  resetResults();
};
$('#search').oninput = updateCatalog;
const modal = $('#modal');
const content = $('#content');
let toastTimer;
function toast(msg) {
  const el = $('#toast');
  (modal.open ? modal : document.body).append(el);
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 3200);
}
function updateSaved() {
  $('#saved-count').hidden = !saved.size;
  $('.favorite-link').setAttribute('aria-label',`我的收藏，共${saved.size}门课`);
}
function toggleSaved(id) {
  if (saved.has(id)) saved.delete(id); else saved.add(id);
  let sync = true;
  try { localStorage.setItem('medibridge.saved', JSON.stringify([...saved])); } catch { sync = false; }
  updateSaved();
  $$('[data-action="save"]').filter(b => b.dataset.course === id).forEach(b => {
    b.setAttribute('aria-pressed',saved.has(id));
    b.setAttribute('aria-label',(saved.has(id) ? '取消收藏' : '收藏')+findCourse(id).dept+'课程');
  });
  if (modal.dataset.view === 'favorites' && modal.open) showFavorites();
  toast((saved.has(id) ? '课程已加入我的收藏' : '已取消收藏') + (sync ? '' : '，仅本次浏览有效'));
}
const menu = $('#menu');
function toggleMenu(open) {
  $('#nav').classList.toggle('visible',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open ? '关闭导航' : '打开导航');
  menu.innerHTML = icon(open ? 'x' : 'menu');
}
menu.onclick = () => toggleMenu(!$('#nav').classList.contains('visible'));
document.addEventListener('keydown',e => { if(e.key === 'Escape') toggleMenu(false); });
const links = $$('#nav a');
function highlightSection() {
  let active = links.filter(a => $(a.hash).getBoundingClientRect().top <= $('#header').offsetHeight + 120).pop();
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 5) active = links.at(-1);
  links.forEach(a => {
    a.classList.toggle('active',a === active);
    if (a === active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',highlightSection,{passive:true});
window.addEventListener('resize',highlightSection);
highlightSection();
updateCatalog();
updateSaved();


const labels = {
  checkup: '体检报到与身份核验', surgery: '术前风险再确认', internal: '核对症状出现时间',
  cardio: '问清心悸持续时间', dental: '约定暂停检查的手势', pediatrics: '向家长核对过敏史',
  obgyn: '询问陪诊与隐私偏好', emergency: '呼叫急诊团队'
};
let utterance = null;
let speakingButton = null;
let timeout;
function clearAudio() {
  clearTimeout(timeout);
  speakingButton?.classList.remove('speaking');
  speakingButton?.setAttribute('aria-pressed','false');
  speakingButton = null;
  utterance = null;
}
function stopAudio() {
  if (utterance) {
    clearAudio();
    window.speechSynthesis?.cancel();
  }
}
function say(text, lang, btn) {
  const playing = btn === speakingButton;
  stopAudio();
  if (playing) return;
  const synth = window.speechSynthesis;
  const message = `设备暂不支持${langs[lang][0]}朗读，请检查系统语音包。`;
  if (!synth || !window.SpeechSynthesisUtterance) return toast(message);
  const voices = synth.getVoices();
  const matches = v => v.lang.replace('_','-').toLowerCase().startsWith(lang+'-') || v.lang === lang;
  const preferred = {en:'Samantha',ja:'Kyoko',ko:'Yuna',de:'Anna',es:'Mónica',ru:'Milena',id:'Damayanti',fr:'Thomas',ar:'Maged'};
  const voice = voices.find(v => v.localService && matches(v) && v.name === preferred[lang]) ||
    voices.find(v => v.localService && v.lang.replace('_','-') === langs[lang][2]) ||
    voices.find(v => v.localService && matches(v)) || voices.find(matches);
  if (voices.length && !voice) return toast(message);
  const u = new SpeechSynthesisUtterance(text);
  u.lang = langs[lang][2];
  u.rate = 0.9;
  if (voice) u.voice = voice;
  utterance = u;
  speakingButton = btn;
  btn.classList.add('speaking');
  btn.setAttribute('aria-pressed','true');
  u.onend = () => { if (u === utterance) clearAudio(); };
  u.onerror = () => { if (u === utterance) { clearAudio(); toast(message); } };
  u.onstart = () => { if (u === utterance) clearTimeout(timeout); };
  timeout = setTimeout(() => { if (u === utterance) { stopAudio(); toast(message); } },6000);
  synth.speak(u);
}
window.speechSynthesis?.getVoices();
window.addEventListener('pagehide',stopAudio);

function voiceButton(id,lang,pos) {
  return `<button class="sound" aria-label="朗读第 ${pos+1} 句${langs[lang][0]}" aria-pressed="false" data-voice="${pos}" data-code="${lang}" data-course="${id}">${icon('sound')}</button>`;
}
function dialogue(id,lang) {
  const d = DIALOGUES[id];
  return `<div class="dialogue">${d.speakers.map((who,i) => `
  <div class="line ${['患者','家长'].includes(who) ? 'guest' : ''}">
    <b>${who}</b>
    <div><p ${i18n(lang)}>${d[lang][i]}</p><p class="translation">${d.zh[i]}</p></div>
    ${voiceButton(id,lang,i)}
  </div>`).join('')}</div>`;
}
function renderPractice() {
  const {course,lessonLang} = state;
  $('#sample').classList.remove('hide-zh');
  $('#lesson-selectors').innerHTML = select('course',course,'lesson-course') + select('lang',lessonLang,'lesson-lang');
  $('#sample').innerHTML = `<div class="sample-heading">${flag(lessonLang)}<h3>${labels[course]}</h3>
    <button class="plain" data-action="translation" aria-pressed="true">隐藏中文</button></div>${dialogue(course,lessonLang)}`;
  $('#lesson-course').onchange = e => {
    stopAudio(); state.course = e.target.value; renderPractice(); $('#lesson-course').focus({preventScroll:true});
  };
  $('#lesson-lang').onchange = e => {
    stopAudio(); state.lessonLang = e.target.value; renderPractice(); $('#lesson-lang').focus({preventScroll:true});
  };
}
renderPractice();

let historyStack = [], currentView;
function present(kicker,html) {
  $('#back').hidden = historyStack.length === 0;
  $('#dialog-kicker').textContent = kicker;
  content.classList.remove("hide-zh");
  content.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $('#dialog-title')?.setAttribute('tabindex','-1');
  $('#dialog-title')?.focus({preventScroll:true});
}
function view(type,id=state.course,lang=state.lang === 'all' ? 'en' : state.lang,opts={}) {
  if (!modal.open) historyStack = [];
  else if (currentView) historyStack.push({...currentView,scroll:modal.scrollTop});
  currentView = {type,id,lang,...opts};
  renderView();
}
function renderView() {
  stopAudio();
  const {type,id,lang,scroll} = currentView;
  modal.dataset.view = type;
  switch (type) {
    case 'detail': showDetail(findCourse(id),lang); break;
    case 'trial': showTrial(findCourse(id),lang); break;
    case 'favorites': showFavorites(); break;
    case 'handout': showHandout(lang); break;
    case 'contact': showContact(currentView); break;
    case 'privacy': showPrivacy(); break;
  }
  modal.scrollTop = scroll || 0;
}
$('#back').onclick = () => {
  if (['detail','trial'].includes(currentView.type) && ['trial','detail'].includes(historyStack.at(-1)?.type)) {
    historyStack.at(-1).lang = currentView.lang;
  }
  currentView = historyStack.pop();
  if (currentView) renderView(); else modal.close();
};
$('#close').onclick = () => modal.close();
modal.addEventListener('close',() => {
  stopAudio();
  historyStack = [];
  currentView = undefined;
  modal.dataset.view = '';
  const t = $('#toast');
  t.classList.remove('visible');
  document.body.append(t);
  content.replaceChildren();
});
modal.addEventListener('click',e => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) modal.close();
});
function action(name,label,symbol,style='primary') {
  return `<button class="btn ${style}" data-action="${name}">${label}${symbol ? icon(symbol) : ''}</button>`;
}
function langSelector(lang) {
  return `<div class="lang-select">${flag(lang)}${select('lang',lang,'modal-lang')}</div>`;
}
function moduleExample(id,i,lang) {
  const phrase = PHRASES[id][i];
  return `<div><p ${i18n(lang)}>${phrase[lang]}</p><p class="translation">${phrase.zh}</p></div>
          ${voiceButton('module-'+id,lang,i)}`;
}
function showDetail(c,l) {
  present('课程大纲',`
    <div class="detail-intro">
      <img src="assets/${c.id}.webp" alt="">
      <div><div class="mini">${c.level} · 6 个模块 · 12 课时</div>
      <h2 id="dialog-title">${c.title}</h2>
      <div class="mini">${c.roles.join(' / ')}</div></div>
      ${bookmark(c)}
    </div>
    <div class="pick-line"><b>学习语种</b>${langSelector(l)}</div>
    <div class="goal">${c.goal}</div>
    <h3>课程安排 <small>每模块 2 课时 · 每课时 45 分钟</small></h3>
    <div class="modules">${c.modules.map((m,i) => `<details ${i === 0 ? 'open' : ''}><summary><b>0${i+1}</b>${m.title}</summary><p>${m.detail}</p><div class="example">${moduleExample(c.id,i,l)}</div></details>`).join('')}</div>
    <h3>结课考核</h3><p>${c.assessment}</p>
    <div class="resources">
      <button class="text-link" data-action="examples">下载双语例句${icon('download')}</button>
      <a href="handbook.html#${c.id}" target="_blank" rel="noopener" class="text-link">查看课程手册${icon('up')}</a>
    </div>
    <div class="modal-actions">${action('trial','试听科室对话','playCircle','secondary')}<a class="btn primary" href="learn.html?course=${c.id}&amp;lang=${l}&amp;unit=0">开始学习${icon('arrow')}</a></div>`);
}
function showFavorites() {
  present('学习中心',`<h2 id="dialog-title">我的收藏</h2>
    ${saved.size ? `<div class="favorite-list">${[...saved].map(id => {
      const c = findCourse(id);
      return `<div><button class="saved-item" data-action="detail" data-course="${c.id}"><img alt="" src="assets/${id}.webp"><span>${c.title}<small>${c.level} · 12 课时 · 9 种语言</small></span></button>${bookmark(c)}</div>`;
    }).join('')}</div><p class="mini">收藏保存在当前浏览器中。</p>` :
    `<div class="empty">${icon('bookmark')}<p>还没有收藏。点击课程封面上的书签，即可在这里找到它。</p>${action('browse','探索课程','arrow')}</div>`}`);
}

function showTrial(c,l) {
  present('免费试学',`
    <div class="pick-line"><h2 id="dialog-title">${labels[c.id]}</h2>${langSelector(l)}</div>
    <p>${c.scene}</p>
    <div class="sample-heading"><h3>01　听读练习</h3><button class="plain" data-action="translation" aria-pressed="true">隐藏中文</button></div>
    ${dialogue(c.id,l)}
    <div class="quiz">
      <h3>02　情境判断</h3>
      <p>${c.question}</p>
      <div class="answers" role="group" aria-label="选择一个答案">${c.options.map((choice,i) => `<button data-answer="${i}" aria-pressed="false"><b>${'ABC'[i]}</b>${choice}</button>`).join('')}</div>
      <div role="status" class="result" hidden></div>
    </div>
    <div class="modal-actions">${action('detail','查看大纲',null,'secondary')}${action('contact','咨询本课','up')}</div>`);
  if (currentView.answer !== undefined) checkAnswer(currentView.answer,false);
}
function checkAnswer(i,scroll=true) {
  const c = findCourse(currentView.id);
  currentView.answer = i;
  const correct = c.answer === i;
  const result = $('.result');
  $$('[data-answer]').forEach((el,idx) => {
    el.setAttribute('aria-pressed',idx === i);
    el.className = idx !== i ? '' : (correct ? 'correct' : 'wrong');
  });
  result.classList.toggle('incorrect',!correct);
  result.innerHTML = `<b>${correct ? '回答正确' : '再想一想'}</b><p>${c.explanation}</p>`;
  result.hidden = false;
  if (scroll) result.scrollIntoView({block:'nearest'});
}
function showHandout(l) {
  present('学习资料',`<div class="pick-line"><h2 id="dialog-title">来华体检沟通清单</h2>${langSelector(l)}</div>
    <p>从接待人员的角度，练习核对行程、确认需求和说明报告交付方式。</p>
    <ol class="checklist">${CHECKLIST.map((line,i) => `<li><b>${String(i+1).padStart(2,'0')}</b><div><p ${i18n(l)}>${line[l]}</p><p class="translation">${line.zh}</p></div>${voiceButton('handout',l,i)}</li>`).join('')}</ol>
    <div class="modal-actions">${action('download','下载双语清单 · TXT','download')}</div>`);
}
function download(name,body) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(new Blob(['\ufeff',body],{type:'text/plain;charset=utf-8'}));
  a.href = url;
  a.download = name + '.txt';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url),10000);
}
function downloadList(l) {
  const name = `医语桥 · 来华体检沟通清单（中文与${langs[l][0]}）`;
  const list = CHECKLIST.map((item,i) => `${i+1}. ${item.zh}\r\n${item[l]}`).join('\r\n\r\n');
  download(name,`${name}\r\n\r\n${list}\r\n\r\n仅用于语言训练，不构成医疗建议。`);
}
function downloadExamples(id,l) {
  const course = findCourse(id);
  const title = `医语桥 · ${course.title}（中文与${langs[l][0]}）`;
  const lines = course.modules.map((m,i) => {
    const p = PHRASES[id][i];
    return `${i+1}. ${m.title}\r\n${p.zh}\r\n${p[l]}`;
  });
  download(title,[title,...lines,'模拟情境，仅用于语言训练，不构成医疗建议。'].join('\r\n\r\n'));
}
function showPrivacy() {
  present('医语桥 MediBridge',`<h2 id="dialog-title">隐私说明</h2>
    <h3>学习与收藏</h3><p>无需注册即可试学。收藏记录仅存放在本机浏览器，可用书签按钮移除，也可清除浏览器的网站数据。语音朗读使用设备或浏览器的语音合成服务，只朗读预设课文，不录制声音。</p>
    <h3>培训咨询</h3><p>${staticSite ? '培训需求单在浏览器中生成，仅下载到您的设备。网站不会接收或保存您填写的内容。' : '在线提交的姓名、联系方式与培训需求将保存在本站服务器，仅用于回复培训咨询。下载的需求单仅保存在当前设备。若需撤回在线咨询或删除资料，请通过咨询表说明，并提供原联系方式以便核验。'}</p>
    <h3>信息范围</h3><p>请勿在本站提交患者姓名、病例、证件号码等敏感资料。所有试学情境均为虚构，照片仅用于场景示意。</p>`);
}


const staticSite = location.protocol === 'file:' || location.hostname.endsWith('.github.io');
if (staticSite) {
  const aboutLink = $('.about-intro [data-action="contact"]');
  aboutLink.innerHTML = '填写培训需求单' + icon('arrow');
}
const hasServer = !staticSite ? fetch('api/status',{cache:'no-store'})
  .then(r => r.ok ? r.json() : null).then(data => data?.inquiries === true).catch(() => false) : Promise.resolve(false);
function showContact(args) {
  const {lang,id,team} = args;
  present('培训咨询',`<h2 id="dialog-title">${team ? '定制机构培训' : '咨询课程顾问'}</h2>
    <p id="form-tip">请填写培训需求，勿提交患者信息或病历。</p>
    <form id="inquiry">
      <div class="fields">
        <label>怎么称呼您 <em>*</em><input required autocomplete="name" name="name" maxlength="60" placeholder="姓名"></label>
        <label>联系方式 <em>*</em><input required name="contact" maxlength="120" placeholder="手机、微信号或邮箱"></label>
        <label class="wide">所在机构<input name="org" maxlength="100" autocomplete="organization" placeholder="选填，医院或机构名称"></label>
        <div><label for="form-lang">意向语种</label>${select('lang',lang,'form-lang','多语种 / 待定')}</div>
        <div><label for="form-course">意向科室</label>${select('course',id,'form-course','多科室 / 待定')}</div>
        <label class="wide">培训需求<textarea name="note" rows="3" maxlength="600" placeholder="选填，可说明人数、授课方式、时间等">${team ? '希望了解机构定制培训。' : ''}</textarea></label>
      </div>
      <label class="agree" hidden><input type="checkbox" name="consent">我同意将以上信息保存至网站服务器，用于本次培训咨询与联络。</label>
      <p id="form-error" role="alert" hidden></p>
      <button id="submit" type="submit" class="btn primary" disabled>准备中…</button>
    </form>`);
  const form = $('#inquiry');
  const submit = $('#submit');
  const error = $('#form-error');
  hasServer.then(online => {
    if (!form.isConnected) return;
    if (online) {
      form.elements.consent.required = true;
      $('.agree').hidden = false;
    } else {
      $('#dialog-title').textContent = team ? '机构培训需求单' : '培训需求单';
      $('#form-tip').textContent = '填写后可下载需求单，方便与课程顾问沟通。网站不会收到您的信息，请勿填写患者资料。';
      for (const field of [form.elements.name, form.elements.contact]) {
        field.required = false;
        field.closest('label').querySelector('em').remove();
        field.placeholder = '选填，' + field.placeholder;
      }
    }
    submit.innerHTML = online ? '提交咨询'+icon('arrow') : '下载需求单'+icon('download');
    submit.disabled = false;
    form.onsubmit = async e => {
      e.preventDefault();
      if (submit.disabled) return;
      const data = Object.fromEntries(new FormData(form));
      const l = $('#form-lang').value;
      const c = $('#form-course').value;
      data.name = data.name.trim(); data.contact = data.contact.trim();
      data.language = l ? langs[l][0] : '多语种 / 待定';
      data.course = c ? findCourse(c).title : '多科室 / 待定';
      data.consent = form.elements.consent.checked;
      error.hidden = true;
      if (online && (!data.name || !data.contact)) {
        error.textContent = '请填写姓名和联系方式。';
        error.hidden = false;
        return;
      }
      if (!online) {
        download('医语桥 · 培训需求单',`医语桥 MediBridge · 培训需求单\r\n\r\n姓名　${data.name}\r\n联系方式　${data.contact}\r\n机构　${data.org}\r\n语种　${data.language}\r\n课程　${data.course}\r\n需求　${data.note}\r\n\r\n此为离线资料，未提交至网站。`);
        toast('需求单已生成，仅保存在您的设备上。');
        return;
      }
      submit.disabled = true;
      submit.textContent = '提交中…';
      try {
        const res = await fetch('api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
        const result = await res.json();
        if (!form.isConnected) return;
        if (!res.ok || !result.ok) {
          error.textContent = result.error || '暂时无法提交，请稍后重试。';
          error.hidden = false;
          return;
        }
        historyStack = [];
        present('培训咨询',`<div class="success">${icon('check')}<h2 id="dialog-title">咨询已提交</h2><p>您的培训需求与联系方式已保存，供课程顾问跟进。</p>${action('done','返回网站')}</div>`);
      } catch {
        error.textContent = '无法确认是否提交成功，请检查网络连接。';
        error.hidden = false;
      } finally {
        submit.disabled = false;
        submit.innerHTML = '提交咨询'+icon('arrow');
      }
    };
  });
}
document.addEventListener('change',e => {
  if (e.target.id !== 'modal-lang') return;
  const selected = e.target.value;
  currentView.lang = selected;
  stopAudio();
  if (currentView.type === 'detail') {
    $('#content .lang-select img').outerHTML = flag(selected);
    $$('.modules .example').forEach((example,i) => example.innerHTML = moduleExample(currentView.id,i,selected));
    return;
  }
  renderView();
  $('#modal-lang').focus({preventScroll:true});
});
document.addEventListener('click',e => {
  if (!e.composedPath().includes(menu) && $('#nav').classList.contains('visible')) toggleMenu(false);
  const btn = e.target.closest('button');
  if (!btn) return;
  const {lang,level,action:which,greeting,voice,course,code,answer,team} = btn.dataset;
  if (lang) { stopAudio(); setLang(lang); return; }
  if (level) { state.level = level; updateCatalog(); return; }
  if (greeting) {
    say({en:'Hello!',fr:'Bonjour !',ja:'こんにちは。'}[greeting],greeting,btn);
    return;
  }
  if (voice !== undefined) {
    const line = course === 'handout' ? CHECKLIST[voice][code] : course.startsWith('module-') ?
      PHRASES[course.slice(7)][voice][code] : DIALOGUES[course][code][voice];
    say(line,code,btn);
    return;
  }
  if (answer !== undefined) { checkAnswer(Number(answer)); return; }
  const inModal = !!btn.closest('dialog');
  const id = course || (inModal ? currentView.id : state.course);
  const language = inModal ? currentView.lang : (state.lang === 'all' ? 'en' : state.lang);
  switch(which) {
    case 'reset': resetResults(); break;
    case 'detail':
      if (currentView?.type === 'trial' && historyStack.at(-1)?.type === 'detail') {
        historyStack.at(-1).lang = language;
        $('#back').click();
      } else view('detail',id,language);
      break;
    case 'trial':
      if (currentView?.type === 'detail' && historyStack.at(-1)?.type === 'trial') {
        historyStack.at(-1).lang = language;
        $('#back').click();
      } else view('trial',id,btn.id === 'start-class' ? state.lessonLang : language);
      break;
    case 'translation': {
      const hidden = btn.closest('.sample,.dialog-body').classList.toggle('hide-zh');
      btn.textContent = hidden ? '显示中文' : '隐藏中文';
      btn.setAttribute('aria-pressed',!hidden);
      break;
    }
    case 'handout': view('handout',id,state.lessonLang); break;
    case 'download': downloadList(language); break;
    case 'examples': downloadExamples(id,language); break;
    case 'save': toggleSaved(id); break;
    case 'favorites': view('favorites'); break;
    case 'privacy': view('privacy'); break;
    case 'browse':
      modal.close();
      state.expanded = true;
      resetResults();
      $('#courses').scrollIntoView();
      break;
    case 'contact': view('contact',inModal ? id : '',inModal ? language : state.lang,{team}); break;
    case 'done': modal.close(); break;
  }
});

