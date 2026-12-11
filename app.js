(() => {
  'use strict';

  const heroes = window.DS_HEROES || [];
  const events = window.DS_EVENTS || [];
  const builds = window.DS_BUILDS || [];
  const byId = new Map(heroes.map(hero => [hero.id, hero]));
  const views = ['planner', 'events', 'library', 'sources'];
  const names = { planner: '配队作战室', events: '随机事件', library: '角色图鉴', sources: '资料来源' };
  const storageKey = 'dungeon-squad-planner.v1';
  const slotLimit = 5;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const controlMarks = { plus: '＋', close: '×', check: '✓', down: '⌄', external: '↗', arrow: '→' };
  function icon(name, cls = '') {
    const file = window.DS_ICONS?.[name];
    if (file) return '<img class="icon ' + cls + '" src="' + esc(file) + '" alt="" aria-hidden="true">';
    return controlMarks[name] ? '<span class="icon control-mark ' + cls + '" aria-hidden="true">' + controlMarks[name] + '</span>' : '';
  }
  const norm = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase().trim();
  const validUrl = url => { try { return /^https?:$/.test(new URL(url).protocol); } catch { return false; } };
  const heroName = id => byId.get(id)?.name || id;
  function portrait(id, lazy = false, full = false) {
    const animated = full && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.DS_SPRITES?.[id];
    const file = animated || window.DS_ART?.[id];
    if (file) return '<img src="' + esc(file) + '" alt=""' + (lazy ? ' loading="lazy"' : '') + '>';
    return '<span class="portrait-placeholder" aria-hidden="true">' + esc(heroName(id)?.slice(0, 1)) + '</span>';
  }
  const sourceLinks = (sources = []) => [...new Map(sources.filter(s => s && validUrl(s.url)).map(s => [s.url, s])).values()].map(s =>
    '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + icon('external') + '</a>').join('');
  const pill = value => value ? '<span class="tag">' + esc(value) + '</span>' : '';
  const marks = array => (Array.isArray(array) ? array : [array]).filter(Boolean).map(pill).join('');
  function elementType(element) {
    const word = String(element);
    if (/火|炎|燃/.test(word)) return ['fire', 'flame'];
    if (/冰|冷|寒/.test(word)) return ['ice', 'frost'];
    if (/电|雷|闪/.test(word)) return ['lightning', 'skill'];
    if (/毒|酸|腐/.test(word)) return ['poison', 'venom'];
    if (/暗|黑|影/.test(word)) return ['dark', 'shadow'];
    return ['physical', 'target'];
  }

  let saved = null;
  let durable = true;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { /* A new local save can replace an invalid entry. */ }
  const cleanTeam = ids => [...new Set((Array.isArray(ids) ? ids : []).filter(id => byId.has(id)))].slice(0, slotLimit);
  const canLead = id => byId.has(id) && byId.get(id).starter !== false;
  function arrangeTeam(ids) {
    const members = cleanTeam(ids);
    if (!members.length || canLead(members[0])) return members;
    const index = members.findIndex(canLead);
    if (index < 0) return [null, ...members.slice(0, slotLimit - 1)];
    members.unshift(...members.splice(index, 1));
    return members;
  }
  function loadTeam(ids) {
    if (!Array.isArray(ids) || (ids[0] !== null && ids[0] !== '')) return arrangeTeam(ids);
    const companions = cleanTeam(ids.slice(1)).slice(0, slotLimit - 1);
    return companions.length ? [null, ...companions] : [];
  }
  const defaultHero = byId.get('diablo') || heroes.find(hero => /diablo/i.test(hero.en || '')) || heroes[0];
  const defaultTeam = defaultHero ? [defaultHero.id] : [];
  const state = {
    team: saved?.version === 1 && Array.isArray(saved.team) ? loadTeam(saved.team) : defaultTeam,
    focus: null, tab: 'skills', view: 'planner', route: null, detailRoute: null, allRoutes: false, originalsOnly:false,
    eventText: '', area: '', libraryText: '', libraryHero: null, pickerIndex: 0, previousTeam: null
  };
  state.focus = state.team.find(Boolean) || defaultHero?.id;
  state.libraryHero = state.focus;
  state.run = window.DS_RUN.normalize(saved?.version === 1 ? saved.run : null,state.team);
  let runViews;
  let app;
  let modal;
  let modalInvoker;
  let toast;
  let timer;

  function save() {
    if (state.previousTeam) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ version: 1, team: state.team, run: state.run })); durable = true; }
    catch { durable = false; }
  }
  function announce(message) {
    clearTimeout(timer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    timer = setTimeout(() => { toast.classList.remove('is-visible'); toast.textContent = ''; }, 3000);
  }
  function intro(key, title, description, action = '') {
    const party = state.view === 'planner'
      ? '<div class="banner-party live-party" aria-hidden="true" data-count="'+state.team.filter(Boolean).length+'">'+state.team.filter(Boolean).map(id=>'<span data-banner-hero="'+esc(id)+'">'+portrait(id,false,true)+'</span>').join('')+'</div>'
      : document.getElementById('banner-party')?.innerHTML || '';
    return '<header class="page-intro"><div class="intro-copy"><div class="eyebrow"><span class="eyebrow-line"></span>' + key + '</div><h1>' + title + '</h1><p>' + description + '</p></div>' + (action ? '<div class="intro-meta">' + action + '</div>' : '') + party + '</header>';
  }
  function heading(symbol, title, extra = '') {
    return '<header class="panel-head"><div class="panel-title"><span class="section-icon">' + icon(symbol) + '</span><h2>' + title + '</h2></div>' + (extra ? '<div class="panel-meta">' + extra + '</div>' : '') + '</header>';
  }
  function teamSlots() {
    const slots = Array.from({ length: slotLimit }, (_, i) => {
      const hero = byId.get(state.team[i]);
      const tag = i === 0 ? '首发' : '队友 ' + String(i).padStart(2, '0');
      if (!hero) return '<button type="button" class="slot is-empty" data-pick="' + i + '" aria-label="选择' + tag + '"><span class="slot-art"><span class="slot-plus">' + icon('plus') + '</span></span><span class="slot-meta"><strong>选择角色</strong><small>' + tag + '</small></span></button>';
      return '<button type="button" class="slot is-filled ' + (state.focus === hero.id ? 'is-selected ' : '') + (i === 0 ? 'is-lead' : '') + '" data-inspect="' + esc(hero.id) + '" aria-label="查看' + esc(hero.name) + '的攻略"><span class="slot-art">' + portrait(hero.id) + (i === 0 ? '<span class="lead-tag">' + icon('flag') + '首发</span>' : '') + '</span><span class="slot-meta"><strong>' + esc(hero.name) + '</strong><small>' + esc(hero.element) + '</small></span></button>';
    }).join('');
    return '<section class="panel squad-panel">' + heading('squad', '当前编队', '<span class="slot-count"><b>' + state.team.filter(Boolean).length + '</b> / 5</span><button type="button" class="text-button edit-team" data-edit>' + icon('edit') + '编辑</button>') + '<div class="slots">' + slots + '</div></section>';
  }
  function scoreRoute(route) {
    const team = cleanTeam(route.team);
    const current = state.team.filter(Boolean);
    const kept = current.filter(id => team.includes(id));
    const missing = team.filter(id => !state.team.includes(id));
    const outside = current.filter(id => !team.includes(id));
    const leadMismatch = Boolean(state.team[0] && route.lead && route.lead !== state.team[0]);
    const overflow = Math.max(0, missing.length + current.length - slotLimit);
    const fits = !leadMismatch && !overflow;
    const priority = [Number(fits), Number(!leadMismatch), -overflow, kept.length, Number(Boolean(state.team[0] && route.lead === state.team[0])), Number(team.includes(state.team[0])), -outside.length];
    priority.push(window.DS_RUN.match(route,state.run), Number(/B402|00402/i.test(route.version)));
    return { route, team, kept, missing, outside, leadMismatch, overflow, fits, priority };
  }
  function orderedRoutes() {
    return builds.filter(b => Array.isArray(b.team) && b.team.length).map(scoreRoute).sort((a, b) => {
      for (let i = 0; i < a.priority.length; i++) if (a.priority[i] !== b.priority[i]) return b.priority[i] - a.priority[i];
      return 0;
    });
  }
  function routeWhy(hit) {
    const lines = [];
    if (hit.kept.length) lines.push('已就位：' + hit.kept.map(heroName).join('、'));
    if (hit.leadMismatch) lines.push('此路线指定 ' + heroName(hit.route.lead) + ' 首发');
    if (hit.overflow) {
      const spaces = slotLimit - state.team.filter(Boolean).length;
      if (spaces && !hit.leadMismatch) lines.push('可从 ' + hit.missing.map(heroName).join('、') + ' 中选择 ' + spaces + ' 人');
      lines.push('复原整队需调整 ' + hit.outside.map(heroName).join('、'));
    }
    else if (hit.missing.length && !hit.leadMismatch) lines.push('可补入 ' + hit.missing.map(heroName).join('、'));
    else if (!hit.missing.length && hit.fits) lines.push('成员已齐');
    return lines.join(' · ');
  }
  function routeCard(hit, opened) {
    const { route, team, fits, kept, missing } = hit;
    const [tone, symbol] = elementType(route.element);
    const badge = !fits ? '需调整' : missing.length === 0 ? '成员已齐' : kept.length ? '可补全' : '可组建';
    const members = team.map(id => {
      const h = byId.get(id);
      return '<button type="button" class="route-member ' + (state.team.includes(id) ? 'in-team ' : '') + (id === state.focus ? 'is-selected' : '') + '" data-inspect="' + esc(id) + '" aria-label="查看' + esc(h.name) + '技能及装备">' + portrait(id, true) + '<span>' + esc(h.name) + '</span>' + (state.team.includes(id) ? icon('check') : '') + '</button>';
    }).join('');
    const forHero = route.notes?.[state.focus] ? state.focus : (route.lead || team[0]);
    const note = route.notes?.[forHero];
    const context = [route.version, route.formation].filter(Boolean).map(esc).join(' · ');
    const routeImage = icon(symbol) || portrait(route.lead || team[0], true);
    return '<details class="route-card tone-' + tone + (fits ? ' is-compatible' : ' is-reference') + '" data-route="' + esc(route.id) + '"' + (opened ? ' open' : '') + '><summary><span class="route-symbol">' + routeImage + '</span><span class="route-copy"><h3>' + esc(route.name) + '</h3><span class="route-kind">' + esc(route.element || '综合') + ' <span>·</span> ' + kept.length + ' / ' + team.length + ' 人已就位</span></span><span class="route-badge">' + (fits ? icon('check') : '') + badge + '</span>' + icon('down', 'chevron') + '</summary><div class="route-body">' +
      (context ? '<p class="route-context">' + context + '</p>' : '') + '<p class="route-description">' + esc(route.summary) +
      '</p><div class="route-members">' + members + '</div><p class="route-reason">' + esc(routeWhy(hit)) + '</p>' +
      (note ? '<p class="route-note" aria-live="polite"><b>' + esc(heroName(forHero)) + '</b> ' + esc(note) + '</p>' : '') +
      runViews.gods.routeSummary(route) +
      (route.original ? '<a class="text-button original-preview" href="#planner?'+esc(new URLSearchParams({team:route.lead,route:route.id}).toString())+'">从首发预览这篇攻略 →</a>' : '')+
      '<div class="route-actions"><div class="source-links">' + sourceLinks(route.sources) + '</div><button type="button" class="apply-button" data-apply="' + esc(route.id) + '"' + (!fits || !missing.length ? ' disabled' : '') + '>' + (fits && missing.length ? icon('plus') + '补全队伍' : fits ? '队伍已齐' : '需要调整编队') + '</button></div></div></details>';
  }
  function mixedPlan(matches) {
    const lead = state.team[0];
    if (!lead || matches.some(hit => hit.fits)) return '';
    const reference = matches.filter(hit => hit.route.lead === lead)
      .sort((a, b) => b.kept.length - a.kept.length)[0];
    if (!reference) return '';
    const { route, kept, missing } = reference;
    const current = state.team.filter(Boolean);
    const spaces = slotLimit - current.length;
    const candidates = missing.slice(0, spaces);
    function memberRow(id, recruit) {
      const hero = byId.get(id);
      const inTemplate = reference.team.includes(id);
      const advice = (inTemplate && route.notes?.[id]) || hero.summary;
      const role = (recruit ? '补位' : inTemplate ? '模板成员' : '混搭成员') + ' · ' + hero.role;
      return '<article class="mixed-member"><div class="route-members"><button class="route-member" type="button" data-inspect="' + esc(id) + '" aria-label="查看' + esc(hero.name) + '技能">' + portrait(id, true) + '<strong>' + esc(hero.name) + '</strong></button><span class="route-context">' + esc(role) + '</span></div>' +
        '<p class="route-note">' + esc(advice) + '</p><div class="route-members"><button class="text-button" type="button" data-inspect="' + esc(id) + '" data-guide-tab="skills">技能建议</button><button class="text-button" type="button" data-inspect="' + esc(id) + '" data-guide-tab="gear">装备建议</button>' +
        (recruit ? '<button class="apply-button" type="button" data-add="' + esc(id) + '">' + icon('plus') + '加入编队</button>' : '') + '</div></article>';
    }
    const recruits = candidates.length ? '<p class="route-description">可用 ' + spaces + ' 个空位。以下按参考队伍的成员顺序列出，招到谁就先加入谁。</p>' + candidates.map(id => memberRow(id, true)).join('') : '';
    const roles = '<details class="mixed-roles"' + (spaces ? '' : ' open') + '><summary class="route-context">当前 ' + current.length + ' 位成员的分工与培养</summary>' + current.map(id => memberRow(id, false)).join('') + '</details>';
    return '<details open class="route-card is-compatible mixed-card" data-mixed-ref="' + esc(route.id) + '"><summary><span class="route-symbol">' + portrait(lead, true) + '</span><span class="route-copy"><h3>' + (spaces ? '当前队伍 · 补位建议' : '当前队伍 · 培养建议') + '</h3><span class="route-kind">保留现有 ' + current.length + ' 位成员</span></span><span class="route-badge">混搭建议</span>' + icon('down', 'chevron') + '</summary><div class="route-body"><p class="route-context">编辑建议 · 参考「' + esc(route.name) + '」 · ' + esc(route.version) + '</p><p class="route-description">首发相同，已有 ' + kept.length + ' 位成员与参考队伍重合。混搭效果取决于实际获得的技能和队友。</p>' + recruits + roles + '<div class="source-links">' + sourceLinks(route.sources) + '</div></div></details>';
  }
  function routesPanel() {
    const matches = orderedRoutes().filter(h=>!state.originalsOnly || h.route.original);
    const chosen=matches.findIndex(hit=>hit.route.id===state.run.plan);
    if (chosen>0) matches.unshift(...matches.splice(chosen,1));
    const mixed = state.originalsOnly ? '' : mixedPlan(matches);
    const displayed = state.allRoutes || state.originalsOnly ? matches : matches.slice(0, 3);
    const selected = state.route === null && !mixed ? displayed[0]?.route.id : state.route;
    return '<section class="panel routes-panel" id="route-list-panel">' + heading('route', state.originalsOnly?'原创攻略':'推荐路线', '<span class="route-count">' + matches.length + ' 条路线</span><button type="button" class="text-button" data-route-filter aria-pressed="'+state.originalsOnly+'">'+(state.originalsOnly?'全部路线':'只看原创')+'</button>') +
      (state.originalsOnly?'<p class="original-intro">按 B402 技能机制设计。展开可看全队分工、开局和魔神选择；用首发预览可试填这局拿到的队友。</p>':'')+'<div class="route-list">' + mixed + displayed.map(r => routeCard(r, r.route.id === selected)).join('') + '</div>' + (!state.originalsOnly && matches.length > 3 ? '<button class="more-routes" type="button" data-more>' + (state.allRoutes ? '收起路线' : '展开其余 ' + (matches.length - 3) + ' 条路线') + icon('down') + '</button>' : '') + '</section>';
  }
  function dossier(id, mode) {
    const hero = byId.get(id);
    if (!hero) return '<aside class="panel intel-panel">' + heading('profile', '角色档案') + '<p class="empty-state">选择角色后查看技能与装备。</p></aside>';
    const index = state.team.indexOf(id);
    let controls = '';
    if (mode === 'planner' && index >= 0) controls = '<button type="button" class="text-button" data-pick="' + index + '">' + icon('edit') + '更换</button>';
    else if (mode === 'planner' && ((!state.team[0] && canLead(id)) || (state.team.length > 0 && state.team.length < slotLimit))) controls = '<button type="button" class="text-button" data-add="' + esc(id) + '">' + icon('plus') + '加入编队</button>';
    const items = (state.tab === 'skills' ? hero.skills : hero.gear) || [];
    const selected = mode === 'planner' && (builds.find(b => b.id === state.detailRoute) || runViews.context().route);
    const note = selected?.notes?.[id];
    const advice = note ? '<b>' + esc(selected.name) + ' · </b>' + esc(note) : esc(hero.summary);
    const [tone] = elementType(hero.element);
    return '<aside class="panel intel-panel tone-' + tone + '" id="dossier">' + heading('profile', '角色档案', controls) +
      '<div class="hero-portrait">' + portrait(hero.id, false, true) + '<div class="portrait-caption"><span class="portrait-en">' + esc(hero.en) + '</span><h3>' + esc(hero.name) + '</h3><div class="hero-tags">' + marks(hero.element) + marks(hero.role) + '</div></div></div><div class="intel-content"><p class="intel-summary">' + advice + '</p>' +
      '<div class="intel-tabs" role="group" aria-label="攻略分类">' + [['skills', 'skill', '技能'], ['traits', 'book', '强化'], ['gear', 'gear', '装备']].map(([key, image, label]) => '<button type="button" data-tab="' + key + '" aria-pressed="' + (state.tab === key) + '" class="' + (state.tab === key ? 'is-active' : '') + '">' + icon(image) + label + '</button>').join('') + '</div>' +
      (index>=0 && mode==='planner' ? '<button class="text-button record-link" data-record="'+esc(id)+'">编辑本局记录</button>' : '')+
      '<div class="intel-list">' + runViews.routeTargets(id,selected,state.tab) + (state.tab==='traits' ? runViews.traits(id,selected) : items.map((item, i) => {
        const image = state.tab === 'gear' ? window.DS_GEAR_ART?.[item.name] : window.DS_SKILL_ART?.[item.name];
        const mark = image ? '<img src="' + esc(image) + '" alt="">' : String(i + 1).padStart(2, '0');
        return '<article class="intel-item"><span class="item-mark">' + mark + '</span><div><h4>' + esc(item.name) + '</h4><p>' + esc(item.detail) + '</p></div></article>';
      }).join('')) + '</div><div class="source-links intel-sources">' + sourceLinks(hero.sources) + '</div></div></aside>';
  }
  function planner() {
    const share = '<button type="button" class="share-button" data-share>' + icon('share') + '分享编队</button>';
    const preview = state.previousTeam ? '<div class="panel shared-preview"><span>正在预览分享编队</span><button class="text-button" type="button" data-adopt>存为我的编队</button><button class="text-button" type="button" data-restore>返回我的编队</button></div>' : '';
    const actions='<button type="button" class="text-button originals-link" data-originals>原创攻略</button>'+share;
    return intro('SQUAD PLANNER', names.planner, '根据本局的队友、技能和装备，决定下一步。', actions) + preview + '<div class="workspace"><div class="planner-main">' + teamSlots() + runViews.panel() + runViews.gods.panel() + runViews.summonPanel() + routesPanel() + '</div>' + dossier(state.focus, 'planner') + '</div>';
  }
  const basics = [
    { name: 'Dungeon Squad · Google Play', url: 'https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonSquad', label: '开发者与游戏介绍' },
    { name: 'GameCoaster · Dungeon Squad 更新记录', url: 'https://www.gamecoaster.com/dungeonsquad-release-notes', label: '开发者版本公告' },
    { name: 'GameCoaster · v1.08.13 Build 402', url: 'https://gamecoaster.notion.site/v1-08-13-Build-402-24e4966ac9c3804cac9edc11a658c21c', label: 'B402 技能平衡调整' },
    { name: 'Matthew_GG · B402 简中配队工具', url: 'https://forum.gamer.com.tw/C.php?bsn=76118&snA=665', label: '2025 年 9 月 · DC 社区工具的汉化与数据修正' },
    { name: 'ダンジョンスクワッド攻略 Wiki', url: 'https://wikiwiki.jp/dusq/', label: '日文玩家 Wiki · 角色、装备与事件' },
    { name: 'Dungeon Squad 情报局 Wiki', url: 'https://wikiwiki.jp/dungeon_sq/', label: '日文玩家 Wiki · 历史版本攻略' },
    { name: '日文 Wiki · 装备配方表', url:'https://wikiwiki.jp/dungeon_sq/%E8%A3%85%E5%82%99', label:'基础材料与合成配方' },
    { name: '巴哈 · 装备名称对照', url:'https://forum.gamer.com.tw/Co.php?bsn=76118&sn=1378', label:'装备的社区译名' }
  ];
  function sourcePage() {
    const all = new Map();
    function add(s, group) {
      if (!s || !validUrl(s.url)) return;
      if (!all.has(s.url)) all.set(s.url, { ...s, groups: new Set() });
      all.get(s.url).groups.add(group);
    }
    basics.forEach(s => add(s, s.label));
    (window.DS_ART_SOURCES || []).forEach(s => add(s, '原版游戏素材来源'));
    add(window.DS_GEAR_ART_SOURCE, '原版装备图与合成配方');
    heroes.forEach(h => h.sources?.forEach(s => add(s, '角色资料')));
    builds.forEach(b => b.sources?.forEach(s => add(s, '配队攻略')));
    Object.values(window.DS_SKILLS || {}).flat().forEach(s=>{if(s.source) add({...s.source,url:s.source.url.split('&range=')[0]},'技能强化');s.guides?.forEach(g=>add(g.source,/推演/.test(g.guideVersion)?'原创强化依据':'路线强化实录'));});
    window.DS_GODS.sources.forEach(s=>add(s,'魔神祝福机制及头像'));
    Object.values(window.DS_GOD_ROUTES).forEach(plan=>plan.picks.forEach(p=>add(p.source,'玩家记录的祝福选择')));
    (window.DS_SUMMONS || []).forEach(s=>s.sources?.forEach(ref=>add(ref,'堕落勇者')));
    window.DS_SUMMON_RULES?.sources?.forEach(s=>add(s,'召唤栏规则'));
    events.forEach(e => e.sources?.forEach(s => add(s, '事件选项')));
    const method = '<section class="panel reference-panel">' + heading('route', '路线如何匹配') +
      '<p class="method-note">自动匹配先检查首发、五人上限和队友重合数，再比较已学技能、强化、大师与装备。招募优先提示能用现有材料配装的缺席队友，其次参考模板成员顺序。技能建议会检查技能位和前置条件，合成优先提示材料齐全的方案。排序属于工具建议，原帖的版本和适用场景列在各路线中。</p>' +
      '<p class="method-note">原创攻略依据角色技能、祝福栏位与触发条件推演，尚未在游戏内实测。魔神建议优先显示本局已有队员与技能可利用的祝福，标出同栏替换和尚缺的前置。玩家实战点名的选项有单独出处。已取的路线目标祝福也计入自动匹配。</p>'+
      '<p class="method-note">Dungeon Squad 的角色图像及游戏图标权利归 GameCoaster 所有。界面的分类图标仅用于导航；技能与装备以各条目的名称为准。</p></section>';
    const entries = Array.from(all.values()).map(s => '<a class="source-row" href="' + esc(s.url) +
      '" target="_blank" rel="noopener noreferrer"><div><small>' + esc([...s.groups].join(' · ')) + '</small><h3>' + esc(s.name) +
      '</h3><span>' + esc(new URL(s.url).host) + '</span></div>' + icon('external') + '</a>').join('');
    return intro('REFERENCES', names.sources, '角色机制、玩家配队和事件选项的出处。') + method +
      '<section class="panel reference-panel">' + heading('book', '资料索引', all.size + ' 个来源') + '<div class="source-list">' + entries + '</div></section>';
  }
  function searchField(kind, value, label) {
    return '<label class="search-field">' + icon('search') + '<input type="search" data-search="' + kind + '" value="' + esc(value) + '" placeholder="' + label + '" aria-label="' + label + '" autocomplete="off"></label>';
  }
  function eventResults() {
    const query = norm(state.eventText);
    const found = events.filter(e => (!state.area || state.area === e.area) && (!query || norm([e.name, e.area, e.note, ...(e.choices || []).flatMap(c => [c.label, c.result, c.condition])].join(' ')).includes(query)));
    return '<div class="result-count" role="status">共 ' + found.length + ' 个事件</div><div class="event-list">' + (found.length ? found.map((e, idx) => '<details class="panel event-card"' + ((!query && idx === 0) || (query && found.length === 1) ? ' open' : '') + '><summary><span class="event-symbol">' + icon('book') + '</span><div class="event-title"><small>' + esc(e.area) + '</small><h2>' + esc(e.name) + '</h2></div><span class="panel-meta">' + e.choices.length + ' 个选项</span>' + icon('down', 'chevron') + '</summary><div class="event-body">' + (e.note ? '<p class="event-note">' + esc(e.note) + '</p>' : '') + '<div class="event-options">' + e.choices.map(c => '<article class="event-choice"><h3>' + esc(c.label) + '</h3>' + (c.condition ? '<p class="condition">条件 · ' + esc(c.condition) + '</p>' : '') + '<p>' + esc(c.result) + '</p></article>').join('') + '</div><div class="source-links">' + sourceLinks(e.sources) + '</div></div></details>').join('') : '<div class="panel empty-state">未找到匹配事件。<button type="button" class="text-button" data-clear-events>清除筛选</button></div>') + '</div>';
  }
  function eventPage() {
    const areas = [...new Set(events.map(e => e.area).filter(Boolean))];
    return intro('EVENT ARCHIVE', names.events, '按事件、奖励或选项关键词查找结果，查看触发条件与代价。') + '<div class="filter-bar">' + searchField('events', state.eventText, '搜索事件、选项或结果') + '<label class="area-filter"><span>区域</span><select aria-label="事件区域" data-area><option value="">全部区域</option>' + areas.map(s => '<option value="' + esc(s) + '"' + (s === state.area ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + '</select></label></div><div id="event-results">' + eventResults() + '</div>';
  }
  function codexGrid() {
    const query = norm(state.libraryText);
    const found = heroes.filter(h => norm([h.name, h.en, h.element, h.role].join(' ')).includes(query));
    return '<div class="codex-grid">' + (found.length ? found.map(h => '<button type="button" class="codex-card ' + (h.id === state.libraryHero ? 'is-selected' : '') + '" data-hero="' + esc(h.id) + '" aria-pressed="' + (h.id === state.libraryHero) + '"><div class="codex-art">' + portrait(h.id, true) + '</div><div class="codex-copy"><small>' + esc(h.en) + '</small><h3>' + esc(h.name) + '</h3><span>' + esc(h.element) + '</span></div></button>').join('') : '<p class="empty-state">没有匹配的角色。</p>') + '</div>';
  }
  function library() {
    return intro('CHARACTER INDEX', names.library, '查看角色机制、技能分支与装备建议。') + '<div class="workspace library-workspace"><section class="panel codex-panel">' + heading('layers', '全部角色', heroes.length + ' 位') + '<div class="filter-bar">' + searchField('library', state.libraryText, '搜索角色、属性或定位') + '</div><div id="codex-results">' + codexGrid() + '</div></section>' + dossier(state.libraryHero, 'library') + '</div>';
  }

  function render() {
    const before = document.activeElement;
    const restore = before && app.contains(before) ? [...before.attributes].find(a => a.name.startsWith('data-')) : null;
    const html=({ planner, events: eventPage, library, sources: sourcePage })[state.view]();
    const previousParty=app.querySelector('.live-party');
    if (state.view==='planner' && previousParty) {
      const draft=document.createElement('template');
      draft.innerHTML=html;
      const nextParty=draft.content.querySelector('.live-party');
      const oldMembers=new Map([...previousParty.children].map(el=>[el.dataset.bannerHero,el]));
      const desired=[...nextParty.children];
      for (const [i,entry] of desired.entries()) {
        const id=entry.dataset.bannerHero, old=oldMembers.get(id);
        const sameArt=old && old.querySelector('img')?.getAttribute('src')===entry.querySelector('img')?.getAttribute('src');
        const member=sameArt ? old : entry;
        if (sameArt) oldMembers.delete(id);
        if (previousParty.children[i]!==member) previousParty.insertBefore(member,previousParty.children[i] || null);
      }
      oldMembers.forEach(el=>el.remove());
      previousParty.dataset.count=String(desired.length);
      const header=previousParty.closest('.page-intro');
      while(header.nextSibling) header.nextSibling.remove();
      draft.content.querySelector('.page-intro').remove();
      app.append(draft.content);
    } else app.innerHTML=html;
    document.querySelectorAll('[data-view]').forEach(el => {
      const active = el.dataset.view === state.view;
      el.classList.toggle('is-active', active);
      el.classList.toggle('active', active);
      if (active) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
    document.title = names[state.view] + ' · 地牢小队';
    if (restore) [...app.querySelectorAll('[' + restore.name + ']')].find(el => el.getAttribute(restore.name) === restore.value)?.focus({ preventScroll: true });
  }
  function fromHash() {
    const [path, query] = location.hash.slice(1).split('?');
    state.view = views.includes(path) ? path : 'planner';
    const shared = state.view === 'planner' && new URLSearchParams(query).get('team');
    if (shared) {
      const ids = loadTeam(shared.split(','));
      if (ids.length) {
        if (!state.previousTeam) {state.previousTeam = [...state.team];state.previousRun=state.run;}
        state.team = ids;
        const params=new URLSearchParams(query);
        let incoming={plan:params.get('route')};
        if (params.has('run')) try {incoming=JSON.parse(params.get('run'));} catch { /* Keep the route preview. */ }
        state.run=window.DS_RUN.unpack(incoming,ids);
        state.originalsOnly=false;
        state.detailRoute=null;
        state.focus = ids.find(Boolean) || defaultHero?.id;
        state.route = null;
      }
    }
  }
  function resetRoute() {
    state.run=window.DS_RUN.normalize(state.run,state.team);
    state.route = null;
    state.detailRoute = null;
    state.allRoutes = false;
    save();
  }
  function showModal(markup, focusSelector) {
    if (!modal.open) modalInvoker = document.activeElement;
    modal.innerHTML = markup;
    if (!modal.open) modal.showModal();
    (modal.querySelector(focusSelector || 'button') || modal).focus({ preventScroll: true });
  }
  function modalHeader(title) {
    return '<div class="modal-head"><h2 id="chooser-title">' + title + '</h2><button type="button" class="icon-button" data-close aria-label="关闭">' + icon('close') + '</button></div>';
  }
  function openPicker(idx) {
    const index = Math.min(idx, state.team.length, slotLimit - 1);
    state.pickerIndex = index;
    const existing = state.team[index];
    const tabs = Array.from({ length: slotLimit }, (_, i) => '<button type="button" class="picker-tab ' + (index === i ? 'is-active' : '') + '" data-pick="' + i + '"' + (i > state.team.length ? ' disabled' : '') + '>' + (i === 0 ? '首发' : '队友 ' + i) + '</button>').join('');
    const items = heroes.filter(hero => index !== 0 || canLead(hero.id)).map(hero => {
      const at = state.team.indexOf(hero.id);
      const current = at === index;
      const taken = at >= 0 && !current;
      return '<button type="button" class="pick-option ' + (current ? 'is-selected' : '') + '" data-select="' + esc(hero.id) + '"' + (taken ? ' disabled' : '') + '>' + portrait(hero.id, true) + '<div><b>' + esc(hero.name) + '</b><small>' + esc(taken ? '已在队中' : hero.element) + '</small></div>' + (current ? icon('check') : '') + '</button>';
    }).join('');
    showModal(modalHeader('编辑编队') + '<div class="picker-tabs">' + tabs + '</div><div class="picker-list">' + items + '</div>' + (existing ? '<div class="picker-actions"><button type="button" class="text-button" data-remove>移出' + esc(heroName(existing)) + '</button>' + (index > 0 && canLead(existing) ? '<button type="button" class="text-button" data-promote>' + icon('flag') + '设为首发</button>' : '') + '</div>' : ''), '.pick-option.is-selected, .picker-tab.is-active');
  }
  function commitPicker(focus, message) {
    state.focus = focus || state.team[0] || defaultHero?.id;
    state.tab = 'skills';
    resetRoute();
    modal.close();
    render();
    const primary = state.team.includes(state.focus) ? [...app.querySelectorAll('.slot[data-inspect]')].find(b => b.dataset.inspect === state.focus) : app.querySelector('.slot');
    primary?.focus({ preventScroll: true });
    announce(message + (durable ? '' : '；本次更改仅在当前页面有效'));
  }
  function applyRoute(id) {
    const route = builds.find(b => b.id === id);
    if (!route) return;
    const match = scoreRoute(route);
    if (!match.fits || !match.missing.length) return;
    const additions = [...match.missing];
    const combined = [...state.team.filter(Boolean), ...additions];
    if (!state.team[0] && combined.includes(route.lead)) combined.unshift(...combined.splice(combined.indexOf(route.lead), 1));
    state.team = arrangeTeam(combined);
    state.run.plan = id;
    state.focus = state.team.includes(state.focus) ? state.focus : state.team[0];
    resetRoute();
    state.route = id;
    render();
    announce('已补入' + additions.map(heroName).join('、') + (durable ? '' : '；本次更改仅在当前页面有效'));
  }
  async function share() {
    if (!state.team.length) { announce('先选择一位首发角色即可分享'); return; }
    const url = new URL(location.href);
    const data = new URLSearchParams({team:state.team.join(','),run:JSON.stringify(window.DS_RUN.pack(state.run,state.team))});
    url.hash = 'planner?' + data.toString();
    if (url.protocol === 'file:') {
      showModal(modalHeader('分享编队') + '<p>可复制队伍名单。部署到 GitHub Pages 后即可分享带编队的网页链接。</p><input class="share-url" aria-label="队伍名单" readonly value="' + esc(state.team.filter(Boolean).map(heroName).join('、')) + '">', 'input');
      modal.querySelector('input').select();
      return;
    }
    try { await navigator.clipboard.writeText(url.href); announce('编队链接已复制'); }
    catch {
      showModal(modalHeader('分享编队') + '<p>复制链接即可分享当前队伍。</p><input class="share-url" aria-label="编队链接" readonly value="' + esc(url.href) + '">', 'input');
      modal.querySelector('input').select();
    }
  }
  function inspect(id, mode, routeId, tab) {
    if (!byId.has(id)) return;
    if (mode === 'library') state.libraryHero = id;
    else { state.focus = id; state.detailRoute = routeId || null; }
    state.tab = tab === 'gear' ? 'gear' : 'skills';
    render();
    const panel = document.getElementById('dossier');
    if (panel && window.matchMedia('(max-width: 820px)').matches) panel.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function click(event) {
    const button = event.target.closest('button,a[data-view]');
    if (!button || button.disabled) return;
    const d = button.dataset;
    if (runViews.click(d)) return;
    if ('originals' in d || 'routeFilter' in d) {
      state.originalsOnly='originals' in d || !state.originalsOnly;
      state.route=null;state.allRoutes=false;
      render();
      if ('originals' in d) {
        const section=document.getElementById('route-list-panel');
        section.querySelector('[data-route-filter]').focus({preventScroll:true});
        section.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      }
      return;
    }
    if (d.view && views.includes(d.view)) {
      event.preventDefault();
      if (state.view !== d.view) location.hash = d.view;
      return;
    }
    if ('pick' in d || 'edit' in d) { openPicker('pick' in d ? Number(d.pick) : 0); return; }
    if ('close' in d) { modal.close(); return; }
    if ('select' in d) {
      if (!byId.has(d.select) || (!state.pickerIndex && !canLead(d.select)) || (state.team.includes(d.select) && state.team[state.pickerIndex] !== d.select)) return;
      state.team[state.pickerIndex] = d.select;
      commitPicker(d.select, '已选择' + heroName(d.select));
      return;
    }
    if ('remove' in d) {
      const [old] = state.team.splice(state.pickerIndex, 1);
      state.team = state.pickerIndex === 0 ? arrangeTeam(state.team) : loadTeam(state.team);
      commitPicker(state.team[state.pickerIndex] || state.team[0], '已移出' + heroName(old));
      return;
    }
    if ('promote' in d) {
      if (!canLead(state.team[state.pickerIndex])) return;
      const [id] = state.team.splice(state.pickerIndex, 1);
      state.team.unshift(id);
      commitPicker(id, '已将' + heroName(id) + '设为首发');
      return;
    }
    if (d.inspect) { inspect(d.inspect, 'planner', button.closest('[data-route]')?.dataset.route || button.closest('[data-mixed-ref]')?.dataset.mixedRef, d.guideTab); return; }
    if (d.add && byId.has(d.add) && !state.team.includes(d.add)) {
      if (!state.team[0] && canLead(d.add)) state.team[0] = d.add;
      else if (state.team.length > 0 && state.team.length < slotLimit) state.team.push(d.add);
      else return;
      commitPicker(d.add, '已加入' + heroName(d.add));
      return;
    }
    if (d.hero) { inspect(d.hero, 'library'); return; }
    if (['skills','traits','gear'].includes(d.tab)) { state.tab = d.tab; render(); return; }
    if ('apply' in d) { applyRoute(d.apply); return; }
    if ('more' in d) { state.allRoutes = !state.allRoutes; render(); return; }
    if ('share' in d) { void share(); return; }
    if (state.previousTeam && ('adopt' in d || 'restore' in d)) {
      if ('restore' in d) {state.team = state.previousTeam;state.run=state.previousRun;}
      state.previousRun=null;
      state.previousTeam = null;
      state.focus = state.team.find(Boolean) || defaultHero?.id;
      history.replaceState(null, '', '#planner');
      resetRoute();
      render();
      announce('adopt' in d ? (durable ? '已保存分享编队' : '浏览器无法保存，请复制编队链接') : '已返回我的编队');
      return;
    }
    if ('clearEvents' in d) { state.area = ''; state.eventText = ''; render(); app.querySelector('[data-search]')?.focus(); }
  }
  function start() {
    app = document.getElementById('app');
    if (!app) return;
    modal = document.createElement('dialog');
    modal.className = 'chooser';
    modal.setAttribute('aria-labelledby', 'chooser-title');
    toast = document.createElement('div');
    toast.className = 'app-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.append(modal, toast);
    runViews=window.DS_runViews({state,esc,heading,sourceLinks,heroName,portrait,orderedRoutes,showModal,modalHeader,save,render,modal,announce});
    document.addEventListener('change', e=>runViews.change(e.target));
    modal.addEventListener('click', e => {
      if (e.target !== modal) return;
      const b = modal.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) modal.close();
    });
    modal.addEventListener('close', () => { if (modalInvoker?.isConnected) modalInvoker.focus({ preventScroll: true }); });
    fromHash();
    render();
    document.addEventListener('click', click);
    app.addEventListener('click', e => {
      const summary = e.target.closest('details.route-card[data-route] > summary');
      if (!summary) return;
      const card = summary.parentElement;
      state.route = card.open ? '' : card.dataset.route;
      if (!card.open) app.querySelectorAll('details.route-card[data-route][open]').forEach(other => { if (other !== card) other.open = false; });
    });
    app.addEventListener('input', e => {
      if (e.target.dataset.search === 'events') {
        state.eventText = e.target.value;
        document.getElementById('event-results').innerHTML = eventResults();
      } else if (e.target.dataset.search === 'library') {
        state.libraryText = e.target.value;
        document.getElementById('codex-results').innerHTML = codexGrid();
      }
    });
    app.addEventListener('change', e => {
      if (!e.target.hasAttribute('data-area')) return;
      state.area = e.target.value;
      document.getElementById('event-results').innerHTML = eventResults();
    });
    window.addEventListener('hashchange', () => {
      const name = location.hash.slice(1).split('?')[0];
      if (name && !views.includes(name)) return;
      fromHash();
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', render);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
