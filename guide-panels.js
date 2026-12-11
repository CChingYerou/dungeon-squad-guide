/* Read-only guide pages. Recommendations use the route's five planned members. */
(() => {
  'use strict';
  const R = window.DS_RUN;
  const heroes = new Map(window.DS_HEROES.map(hero => [hero.id, hero]));
  const routes = new Map(window.DS_BUILDS.map(route => [route.id, route]));
  const skillIcons = new Map(Object.entries(window.DS_SKILL_ART || {}).map(([name, icon]) => [name.split(' → ')[0], icon]));
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
  const image = (path, cls) => path ? '<img class="'+cls+'" src="'+escape(path)+'" alt="" loading="lazy">' : '';
  const sources = refs => [...new Map(refs.filter(ref => ref && /^https?:\/\//i.test(ref.url))
    .map(ref => [ref.url, ref])).values()]
    .map(ref => '<a href="'+escape(ref.url)+'" target="_blank" rel="noopener noreferrer">'+escape(ref.name)+' ↗</a>').join('');
  const references = refs => '<div class="gp-sources">'+sources(refs)+'</div>';

  function summonSuggestions(route) {
    const all = window.DS_SUMMONS || [];
    const relevant = all.filter(s => s.leads?.includes(route.lead) || s.elements?.some(e => route.element.includes(e)));
    const general = all.find(s => s.id === 'knight-commander');
    const picks = [...new Set([...relevant, general].filter(Boolean))].slice(0, 2);
    if (!picks.length) return '';
    return '<details class="gp-extra"><summary>堕落勇者 · 手动召唤<span>'+picks.map(s => escape(s.name)).join(' / ')+'</span></summary>'+
      '<div class="gp-extra-body">'+picks.map(s => '<section><h4>'+escape(s.name)+'</h4><p>'+escape(s.when)+'</p>'+
        '<small>'+escape(s.role)+' · '+escape(s.version)+'</small>'+references(s.sources || [])+'</section>').join('')+'</div></details>';
  }

  function overview(route) {
    const plan = window.DS_GOD_ROUTES[route.id];
    return '<div class="gp gp-overview"><div class="gp-section-title"><h3>队伍玩法</h3><span>'+escape(route.formation)+'</span></div>'+
      '<p class="gp-intro">'+escape(route.summary)+'</p><div class="priority-overview">'+
      window.GuidePriority.order(route,'skills',true)+window.GuidePriority.order(route,'gear',true)+'</div><div class="gp-phases">'+
      [['开局怎么打',plan.opening],['成型后怎么选',plan.turningPoint]].map(([label, desc]) =>
        '<section><h4>'+label+'</h4><p>'+escape(desc)+'</p></section>').join('')+'</div>'+
      summonSuggestions(route)+'<details class="gp-extra"><summary>路线依据<span>'+escape(route.version)+'</span></summary>'+
      references(route.sources || [])+'</details></div>';
  }

  // These branches fill gaps in the published route examples. Names are from
  // the B402 catalog, effects from the individual character Wiki pages.
  const branchNotes = {
    '炮击': ['暗黑炮击','额外暗爆的范围比原爆炸大。需要更快击中移动目标时，可改雷霆轰击。'],
    '火焰': ['活祭','接触火焰的敌人继续受到火伤，并为迪亚波罗回血，可延续队伍的火伤触发。需要落点爆发时改巨型火焰。'],
    '末日': ['开天辟地','附加物伤并降低物抗。搭配三头犬时，炮击和地狱钢弹的物伤也能受益。'],
    '电流剑': ['麻痹冲击','附加物伤，适合补物理属性；已有物伤、还缺暗伤时改黑色闪电。'],
    '死亡与腐败': ['酸性地狱','敌人留在腐败区时会受到持续酸伤，可用控制延长结算窗口。'],
    '渴望迷雾': ['渴望鲜血','雾散时按敌人已有的饥饿层数造成物伤，命中敌人还能为全队回血。'],
    '水龙卷': ['极寒之雪','延长龙卷覆盖并用暴风雪减缓敌人，给黑羽更多命中时间。自身缺乏回复时可换血龙卷。'],
    '酸性鳞片': ['吮吸之鳞','护盾额外覆盖两位随机队友，结束时按吸收量回血，适合由耶梦加得承担保护。'],
    '收获之镰': ['绝命镰刀','先削高生命目标的血线，让主攻接手。队伍改以雷为主时可换闪光镰刀降雷抗。'],
    '焦土化': ['集中炮火','冲击波连续命中会提高威力并加快伤害。先用石化等控制留住敌人，便于后续命中。'],
    '五芒星的诅咒': ['诅咒冲击','用物伤和眩晕留住前排。搭配美杜莎时，可接在石化结束后继续控制。'],
    '开创之星': ['行星爆炸','首段爆炸附火并降低火抗。九尾若已取得幻想火花，也能用上这次减抗。'],
    '歼灭闪光': ['漆黑光棱','光线附加暗伤并降低暗抗。若有漆黑之羽或暗黑飞斧持续命中，队友也能受益。']
  };

  // Only missing picks from the matching Wiki example. Site variants keep their existing slots.
  const archiveSkills = {
    'black-feathers': {
      version:'B307',
      masteries:'深渊之羽 极寒之雪 落雷之羽 灵魂抽取 黑色电流 三眼乌鸦 硫磺云 噩梦 极寒黑暗 黑色触手 黑色石像 高潮粉末 连锁快乐 幻象 屈服高潮'.split(' '),
      members:{
        'dark-pegasus':'黑之障 羽毛显现',
        stheno:'破灭乌鸦群 瘟疫术师 破灭征兆 慢性死亡',
        diablo:'恐惧领域 恐怖扩散',
        medusa:'堕落之血 曾神圣的存在',
        joy:'生气榨取 受控高潮 快乐使者',
      },
      notes:{
        'dark-pegasus':'B307 原表的第三被动是轻型羽毛。本路线保留千羽，可用轻型羽毛替换这个位置。',
        diablo:'B307 原表有支配。按 B402 前置，须先以末日替换一个非初始主动，才能学支配。',
        medusa:'B307 原表用石之诅咒。本路线同一主动位用石化魔眼，两者都能解锁石像狩猎。',
      },
    },
    'tidal-relay': {
      version:'B370',
      masteries:'水爆弹 嗜血宝珠 再生波浪 流星雨 虚无长河 银河磁场 天空之怒 红色闪电 沼泽地带 吮吸之鳞 疮口之舔 火花庆典'.split(' '),
      members:{
        kraken:'波涛宝珠 激流 死亡之柱',
        peace:'破灭引渡者 黑洞',
        titan:'闪电剑 闪电线',
        jormungand:'过度成长',
        hellhound:'火花洗礼 地狱猎人 火山之心',
      },
    },
    'frost-curse': {
      version:'B326',
      masteries:'凝结之手 连锁驱逐 饥饿灵感 水之楔 波涛之歌 血色眼珠 灵魂钩锁'.split(' '),
      members:{
        baphomet:'苦痛的诅咒',
        kraken:'海啸 激流 大海之主',
        hellhound:'火花洗礼 火山之心 群体狩猎',
        medusa:'诅咒之眼 曾神圣的存在',
      },
      notes:{
        hellhound:'B326 原表在地狱猎人的位置选熔岩之爪，哭嚎走狂乱呼唤。本路线保留地狱猎人，并以疮口之舔补治疗。',
      },
    },
  };
  const archiveNote = (route,id) => archiveSkills[route.id]?.notes?.[id];
  const archivedMastery = (route,skill) => skill.masteries?.find(name => archiveSkills[route.id]?.masteries.includes(name));
  function assembleSkills(route, id) {
    const catalog = R.catalog(id);
    const listed = window.DS_TARGETS[route.id]?.[id]?.skills || [];
    const named = new Set([...listed, ...catalog.filter(skill => R.guideFor(skill,route)).map(skill => skill.name)]);
    const target = [...named].map(name => catalog.find(skill => skill.name === name)).filter(Boolean);
    const initial = catalog.find(s => s.initial);
    if (initial && !target.includes(initial)) target.push(initial);
    const archive = archiveSkills[route.id];
    for (const name of archive?.members[id]?.split(' ') || []) {
      const skill = catalog.find(s => s.name === name);
      if (skill && !target.includes(skill)) target.push({...skill, referenceVersion:archive.version});
    }
    return window.GuideLoadouts.complete(route,id,target);
  }

  const kits = new WeakMap();
  function memberSkills(route, id) {
    if (!route?.team.includes(id)) return [];
    if (!kits.has(route)) kits.set(route,new Map());
    const members = kits.get(route);
    if (!members.has(id)) members.set(id,assembleSkills(route,id));
    return members.get(id);
  }

  function plannedTeam(route) {
    const members = {};
    for (const id of route.team) {
      const skills = {};
      for (const skill of memberSkills(route, id)) {
        const mastery = masteryChoice(route,id,skill,R.guideFor(skill,route))?.name;
        skills[skill.name] = {traits:skill.supplementTrait ? [skill.supplementTrait] : [], mastery:skill.masteries?.includes(mastery) ? mastery : ''};
      }
      members[id] = {skills, gear:window.GuideGear.goals(route,id)};
    }
    return {members, blessings:[]};
  }

  // If the route does not prescribe a branch, show a named comparison with
  // its own provenance. Prefer the same element, role and supporting members.
  function comparisonMastery(route, id, skill) {
    const candidates = (skill.guides || []).filter(g => skill.masteries.includes(g.mastery) && routes.has(g.routeId));
    const score = guide => {
      const other = routes.get(guide.routeId);
      const alike = route.team.filter(member => member !== id && other.team.includes(member)).length;
      return 8 * Number(other.element === route.element) +
        5 * Number((other.lead === id) === (route.lead === id)) + alike;
    };
    const comparison = candidates.sort((a,b) => score(b) - score(a))[0];
    if (!comparison) return null;
    return {name:comparison.mastery, label:'参照路线', reason:'「'+routes.get(comparison.routeId).name+'」采用此分支。', source:comparison.source};
  }

  function masteryChoice(route, id, skill, guide) {
    if (!skill.masteries?.length) return null;
    if (guide?.mastery) return {name:guide.mastery, label:route.original?'机制推荐':'路线推荐', source:guide.source};
    if (/任意[^。]*大师/.test(guide?.note)) {
      return {name:skill.masteries.join(' / '), label:'攻略允许任选', source:guide.source};
    }
    const text = [R.goals(route,id).reason, route.notes?.[id], guide?.note].filter(Boolean);
    const mentioned = skill.masteries.filter(name => text.some(note => note.includes(name)));
    if (mentioned.length) {
      const sentence = text.flatMap(t => t.split(/[。；]/)).find(s => mentioned.some(m => s.includes(m)));
      return {name:mentioned.join(' / '), label:mentioned.length === 1?'路线建议':'按需选择', reason:sentence, source:guide?.source || route.sources[0]};
    }
    const recorded = archivedMastery(route,skill);
    if (recorded) return {name:recorded,label:'原表 '+archiveSkills[route.id].version,source:route.sources[0]};
    if (skill.supplementMastery) return {name:skill.supplementMastery, label:'机制补选', source:skill.mechanicSource || skill.source};
    const note = branchNotes[skill.name];
    if (note && skill.masteries.includes(note[0])) {
      return {name:note[0], label:'机制推荐', reason:note[1], source:heroes.get(id).sources[0]};
    }
    return comparisonMastery(route,id,skill) || {name:skill.masteries.join(' / '), label:'可选大师'};
  }

  function skillTile(route, id, skill, team) {
    const priority = window.GuidePriority.skillPriority(route,id,skill.name);
    const guide = R.guideFor(skill, route);
    const advice = R.traitAdvice(route, id, skill, team);
    const master = masteryChoice(route,id,skill,guide);
    const marked = (advice?.recommended || []).map(t =>
      '<li class="gp-choice"><span aria-label="推荐">★</span>'+escape(t)+'</li>').join('');
    const alternatives = (advice?.optional || []).map(t =>
      '<li class="gp-alternative"><span aria-label="备选">☆</span>'+escape(t)+'</li>').join('');
    const required = (skill.requires || []).filter(name => team.members[id].skills[name]);
    const prerequisite = required.length ? '<p class="gp-prereq">'+(required.length===1?'先学':'前置任选其一 · ')+escape(required.join(' / '))+'</p>' : '';
    const provenance = guide?.guideVersion || (route.version+' · B402 强化表');
    return '<article class="gp-skill" tabindex="-1" data-tier="'+priority.tier+'" data-skill-name="'+escape(skill.name)+'"><div class="gp-skill-title">'+
      image(skillIcons.get(skill.name),'gp-icon')+'<h5>'+escape(skill.name)+'</h5>'+window.GuidePriority.skillTag(priority)+'</div>'+
      (skill.initial ? '<p class="gp-prereq">初始主动 · 入队自带</p>' : '')+
      (skill.supplement ? '<p class="gp-prereq"><strong>机制补选</strong> · '+escape(skill.supplement)+'</p>' : '')+
      (skill.referenceVersion ? '<p class="gp-prereq">原表选用 · '+escape(skill.referenceVersion)+'</p>' : '')+
      prerequisite+'<div class="gp-choice-title">'+escape(advice?.basis || '强化')+'</div>'+
      (marked || alternatives ? '<ul class="gp-choices">'+marked+alternatives+'</ul>' :
        '<p>'+ (skill.kind === 'passive' ? '从三条副属性中选一条。' : '三次强化可按局势选取。')+'</p>')+
      (master ? '<div class="gp-mastery"><small>最终大师 · '+escape(master.label)+'</small><strong>'+escape(master.name)+'</strong>'+
        (master.reason?'<p>'+escape(master.reason)+'</p>':'')+'</div>' : '')+
      '<details class="gp-proof"><summary>强化说明与出处</summary>'+
        (advice?.reason ? '<p>'+escape(advice.reason)+'</p>' : '')+
        '<small>'+escape(provenance)+'</small>'+references([skill.source,skill.mechanicSource,guide?.source,master?.source,skill.referenceVersion && route.sources[0]])+'</details></article>';
  }

  function memberSkillGroups(route, id, team = plannedTeam(route)) {
    const chosen = memberSkills(route,id);
    const actives = chosen.filter(skill => skill.kind === 'active');
    const hands = ['nightmare-domain','frost-curse'].includes(route.id);
    const handsNote = hands ? '<p class="gp-slot-rule">携带「左右开弓」时，先学「'+escape(actives[1].name)+'」。第三主动「'+escape(actives[2].name)+'」仍可学习并解锁被动，但无法发动。</p>' : '';
    const groups = [['active','主动技能'],['passive','被动技能']].map(([kind, label]) =>
      '<section class="gp-skill-group" data-skill-group="'+kind+'"><h4>'+label+'</h4>'+(kind==='active'?handsNote:'')+'<div class="gp-skills-grid">'+
      chosen.filter(skill => skill.kind === kind).map(skill => skillTile(route,id,skill,team)).join('')+'</div></section>');
    const note = archiveNote(route,id);
    return '<div class="gp">'+(note?'<p class="gp-caption">'+escape(note)+'</p>':'')+groups.join('')+'</div>';
  }

  function skills(route) {
    const team = plannedTeam(route);
    const members = route.team.map(id => {
      const target = R.goals(route,id);
      const name = heroes.get(id).name;
      const picks = window.GuideSkillOrder.forRoute(route).filter(s => s.id===id && s.tier!=='late');
      const caption = picks.length ? picks.slice(0,3).map(s => (s.initial?'强化':'')+s.name).join(' · ') : '后期再补';
      const role = target.reason || route.notes?.[id] || heroes.get(id).summary;
      return '<details class="gp-member" data-skill-hero="'+escape(id)+'"'+(id === route.lead?' open':'')+'>'+
        '<summary>'+image(window.DS_ART[id],'gp-face')+'<span class="gp-member-label"><strong>'+escape(name)+'</strong>'+
        '<small>'+escape(caption)+'</small></span><span class="gp-expander" aria-hidden="true"></span></summary>'+
        '<div class="gp-member-body"><p class="gp-member-role">'+escape(role)+'</p>'+
        memberSkillGroups(route,id,team)+'</div></details>';
    });
    return '<div class="gp gp-skills">'+window.GuidePriority.order(route,'skills')+
      '<p class="gp-caption">初始主动入队自带。主动技选三条强化后选大师，被动技选一条。★ 为推荐强化，☆ 为备选。</p>'+members.join('')+'</div>';
  }

  function godCards(route, member) {
    const data = window.DS_GODS;
    const picks = window.DS_GOD_ROUTES[route.id].picks;
    const slots = new Map();
    const cards = picks.map((pick,i) => {
      const b = data.blessings[pick.id];
      const previous = slots.get(b.slot);
      if (R.blessingSlots[b.slot] && !previous) slots.set(b.slot,b);
      if (member && pick.hero !== member) return '';
      const beneficiary = [heroes.get(pick.hero)?.name, pick.skill, pick.mastery].filter(Boolean);
      const prerequisites = (b.requires || []).map(id => data.blessings[id].name);
      const label = i === 0 ? '首选' : previous ? '同栏备选' : prerequisites.length ? '进阶' : '补位';
      return '<article class="gp-god'+(i === 0?' gp-featured':'')+'"><div class="gp-god-title">'+
        image(data.portraits[b.god],'gp-emblem')+'<div><small>'+escape(b.god)+' · '+escape(R.blessingSlots[b.slot] || '进阶祝福')+'</small>'+
        '<h4>'+escape(b.name)+'</h4></div><strong class="gp-priority">'+label+'</strong></div>'+
        (beneficiary.length ? '<p class="gp-beneficiary">配合 '+escape(beneficiary.join(' · '))+'</p>' : '')+
        '<p class="gp-god-when">'+escape(pick.when)+'</p><p>'+escape(pick.why)+'</p>'+
        (previous ? '<p class="gp-condition">和「'+escape(previous.name)+'」共用'+escape(R.blessingSlots[b.slot])+'栏，二选一。</p>' : '')+
        (prerequisites.length ? '<p class="gp-condition">取得以下任一前置后可选 · '+escape(prerequisites.join(' / '))+'</p>' : '')+
        '<details class="gp-proof"><summary>祝福效果与出处</summary><p>'+escape(b.effect)+'</p><small>'+
        escape(pick.source ? '玩家攻略记录' : '按队伍机制推演')+'</small>'+references([pick.source,b.source])+'</details></article>';
    }).join('');
    return cards ? '<div class="gp-god-grid">'+cards+'</div>' : '';
  }
  const gods = route => '<div class="gp gp-gods"><div class="gp-section-title"><h3>祝福优先级</h3></div>'+godCards(route)+'</div>';
  const memberGods = (route,id) => {
    const cards = godCards(route,id);
    return cards ? '<div class="gp gp-gods">'+cards+'</div>' : '';
  };

  window.GuidePanels = {overview, skills, gods, memberSkills, memberSkillGroups, memberGods, archiveNote, skillIcon:name => skillIcons.get(name)};
})();
