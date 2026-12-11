/* The equipment tab reads the planned five members, independently of any saved run. */
(() => {
  'use strict';

  const materialArt = {
    长剑:'base-sword.png', 戒指:'base-ring.png', 项链:'base-necklace.png',
    红宝石:'base-ruby.png', 水晶:'base-crystal.png', 魔法书:'base-tome.png', 盾牌:'base-shield.png',
  };
  Object.assign(window.DS_GEAR_ART, {
    生命石:'item-lifestone.png', 黄金盾牌:'item-golden-shield.png', 魔力石:'item-mana-stone.png',
    水晶戒指:'item-crystal-ring.png', 黄金项链:'item-golden-necklace.png', 血之剑:'item-blood-sword.png',
    符文剑:'item-rune-sword.png', 双刃剑:'item-double-sword.png', 符文石板:'item-rune-slate.png',
    水晶项链:'item-crystal-necklace.png',
  });
  const wiki = 'https://wikiwiki.jp/dusq/';
  const sources = {
    gear: wiki + encodeURIComponent('装備'),
    relic: wiki + encodeURIComponent('聖物'),
    database: 'https://docs.google.com/spreadsheets/d/1FOUXYy969Xsy4UCMm_Ft9LHqSeEPonLEi8N81JsEvhw/edit#gid=354552320&range=CV2:CV95',
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const byHero = id => window.DS_HEROES.find(hero => hero.id === id);
  const art = file => '<img src="' + esc(file) + '" alt="" loading="lazy" decoding="async">';
  const link = (url, name) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(name) + '</a>';
  const teamEffects = new Set(['水晶剑','魔法盾牌','血石项链','钢铁盾牌','生命石','古代之书','符文盾牌']);

  function goals(route, id) {
    const listed = window.DS_RUN.goals(route, id).gear;
    if (!listed.length && route.id === 'medusa-venom-baphomet' && id === 'baphomet') return ['水晶盾牌'];
    return listed;
  }

  function token(name, file, result = false) {
    return '<span class="gg-token' + (result ? ' gg-result' : '') + '">' + art(file) + '<span>' + esc(name) + '</span></span>';
  }
  function recipe(name, teamOwner, heroId) {
    const parts = window.DS_RUN.recipes[name];
    if (!parts) return '';
    let aura = '';
    if (teamEffects.has(name) && teamOwner !== heroId) {
      aura = '<small class="gg-aura">与' + esc(byHero(teamOwner).name) + '的全队效果重复</small>';
    }
    return '<li class="gg-recipe"><div class="gg-equation">' +
      token(parts[0], materialArt[parts[0]]) + '<span class="gg-op">＋</span>' +
      token(parts[1], materialArt[parts[1]]) + '<span class="gg-op">→</span>' +
      token(name, window.DS_GEAR_ART[name], true) + '</div>' + aura + '</li>';
  }

  // Skill-to-item matches use the listed unique effect. The suggested holder is an editorial choice.
  const legends = {
    echo:['大地回响','earth-echo','扩大目标技能的伤害范围并提高威力。'],
    orbit:['魔法公转体','magic-orbit','为目标技能追加投射物，并加快装填与充能。'],
    flute:['自然之笛','nature-flute','提高目标技能的威力并延长持续时间。'],
    spear:['古代之枪','ancient-spear','增加目标技能的贯穿次数，并提高贯穿时的威力。'],
    sphere:['无限之球','infinity-sphere','加快目标技能的持续伤害结算，并延长持续时间。'],
    heart:['火山心脏','volcano-heart','延长目标技能的持续时间，加快其伤害结算。'],
    thunder:['雷神之铠','thunder-armor','强化佩戴者造成的雷伤，同时增加雷抗。'],
    ice:['冰铠','ice-armor','提高佩戴者的冰伤，受到冰伤时免伤，并冻结攻击者。'],
    sap:['树液长袍','sap-robe','提高酸伤并削减攻击者的酸抗。佩戴者的技能加速和伤害范围会下降。'],
    space:['不稳定的空间','unstable-space','周期性改变范围与范围伤害加成，适合以范围技能清场的输出。'],
    valor:['勇气之心','braveheart','随本场战斗时间积累攻击力和法强，长时间打首领时收益较高。'],
    key:['时间之钥','time-key','降低全体敌人的行动速度。佩戴者也会变慢，优先留给辅助。'],
    bone:['骨锤','bone-hammer','全队造成暗伤有机会触发额外范围伤害。佩戴者的技能加速和生命会下降。'],
    whale:['鲸骨','whale-bone','佩戴者打出冰伤时降低物抗，打出物伤时降低冰抗。'],
  };
  const skillItems = {
    羽毛陷阱:'echo', 闪电波:'echo', 火花洗礼:'echo', 捕获阵:'echo',
    羽之盾:'orbit', 闪电法球:'orbit', 酸性荆棘:'orbit',
    触手之江:'flute', 影蛇:'flute', 破灭乌鸦群:'flute', 狐火:'flute', 分解光线:'flute',
    石化魔眼:'spear', 死亡之令:'spear', 爆破弹:'spear', 钢铁之羽:'spear',
    波涛宝珠:'sphere', 触手波浪:'sphere', 末日:'sphere', 灵魂风暴:'sphere',
    火焰:'heart', 酸性地带:'heart', 地狱荆棘:'heart', 灵魂驱逐:'heart', 焦土化:'heart',
  };
  // Some routes explicitly have a second damage dealer (or an offensive support starter).
  const mainCarries = {
    'fox-thunder':'titan', 'fox-joy-farm':'titan', 'prismatic-volley':'titan',
    'cerberus-abundance-assault':'abundance', 'medusa-hunger-assault':'abundance',
  };
  function personalPick(route, id) {
    const skills = window.DS_TARGETS?.[route.id]?.[id]?.skills || [];
    const matching = skills.find(skill => skillItems[skill]);
    if (matching) return {id, item:skillItems[matching], trigger:matching};
    if (id === 'titan') return {id, item:'thunder', trigger:'连续造成雷伤'};
    if (id === 'medusa' && skills.includes('猛毒雾')) return {id, item:'sap', trigger:'猛毒雾为主攻'};
    if (id === 'kraken' && skills.includes('海啸')) return {id, item:'ice', trigger:'海啸保留冰伤'};
    if (id === 'diablo' && skills.includes('恐惧领域')) return {id, item:'space', trigger:'恐惧领域清场'};
    return {id, item:'valor', trigger:'首领战进入持久战'};
  }
  function allocations(route) {
    const main = mainCarries[route.id] || route.lead;
    const picks = [personalPick(route, main)];
    // The trap, poison and shield builds concentrate the corresponding item on their actual damage skill.
    if (main === 'medusa' && window.DS_TARGETS[route.id][main].skills[0] === '猛毒雾') {
      picks[0] = {id:main, item:'sap', trigger:'猛毒雾为主攻'};
    }
    const second = route.team.filter(id => id !== main).map(id => personalPick(route, id))
      .find(pick => pick.item !== 'valor' && pick.item !== picks[0].item);
    if (second) picks.push(second);
    const support = route.team.find(id => ['brave','joy','hellhound','peace','baphomet'].includes(id) && !picks.some(p => p.id === id)) ||
      route.team.find(id => !picks.some(p => p.id === id));
    if (support) picks.push({id:support, item:'key', trigger:'敌群推进过快'});
    return picks;
  }

  // Only explicitly documented relic choices carry the source-route label.
  const relics = {
    poison:['剧毒熟练','提高剧毒层数上限，并随目标的剧毒层数增加剧毒伤害。'],
    hands:['左右开弓','第三个主动技能无法发动。把恐惧领域放进可发动的两个主动位置。'],
    fire:['永恒狐火','延长狐火持续时间，火焰停留得越久，伤害越高。'],
    orb:['穿透法球','闪电法球穿过敌人后提高伤害，朝多排敌人释放。'],
    rage:['狂暴化','全队增加攻击力，同时降低抗性。同行辅助优先补盾和恢复。'],
    trap:['隐蔽陷阱','让羽毛陷阱在待触发期间积累威力。先铺陷阱，再用掠食把敌人拉入。'],
    gaze:['深邃凝视','加快石化魔眼充能并让它多次发动，更频繁地打出石化。'],
    run:['反复疾跑','增加地狱火疾跑的投射物，并缩短着火的猎物的再次触发间隔。'],
    shield:['羽毛风暴','延长羽之盾与水龙卷的持续时间，持续期间伤害逐步上升。'],
    cycle:['循环','提高全队技能加速，适合需要提升全队出手频率时选取。'],
  };
  const routeRelic = {
    'medusa-venom-t20':['poison',true], 'medusa-venom-baphomet':['poison',true], 'venom-mist':['poison',false],
    'nightmare-domain':['hands',true], 'foxfire-assault':['fire',true], 'titan-orb-assault':['orb',true],
    'cerberus-abundance-assault':['rage',true], 'pegasus-shield-assault':['shield',false],
    'hound-rush':['run',false], 'hound-frost-assault':['run',false],
    'original-feather-mine':['trap',false], 'original-statue-breaker':['gaze',false],
    'original-fox-starfall':['fire',false], 'original-glacial-dynamo':['orb',false],
  };
  function legendTile({id,item,trigger}, index) {
    const [name, file, effect] = legends[item];
    const label = item === 'key' ? '控场备选' : (index === 0 ? '主力优先' : '队友适配');
    return '<li class="gg-legend"><div class="gg-legend-top">' + art('legend-' + file + '.png') +
      '<div><small>' + label + '</small><strong>' + esc(name) + '</strong></div></div><p class="gg-holder">' +
      esc(byHero(id).name) + ' · ' + esc(trigger) + '</p><p>' + esc(effect) + '</p></li>';
  }
  function render(route) {
    const owners = new Map();
    for (const id of route.team) for (const gear of goals(route,id)) if (!owners.has(gear)) owners.set(gear, id);
    const members = route.team.map(id => {
      const hero = byHero(id);
      const items = goals(route, id);
      const isFallback = !window.DS_RUN.goals(route,id).gear.length;
      const recommendation = isFallback ? '原帖只指定替补技能。按冰、暗技能伤害配水晶盾牌。' :
        window.DS_TARGETS[route.id]?.[id]?.reason?.split(/(?<=[。！？])/).filter(sentence =>
          /双戒|双水晶|先合|优先做|装备|可换大剑|换古代之书|戒指之间|最后一个槽|符文盾牌或黄金项链/.test(sentence) &&
          !sentence.includes('未列')).join('');
      const header = '<button type="button" class="gg-character" data-guide-hero="' + esc(id) + '">' +
        art(window.DS_ART[id]) + '<span><strong>' + esc(hero.name) + '</strong><small>' +
        (isFallback ? '机制补配' : (route.lead === id ? '首发' : '队友')) + '</small></span></button>';
      return '<article class="gg-member" data-gear-member="' + esc(id) + '"><header>' + header + '</header>' +
        '<ul class="gg-formulas">' + items.map(n => recipe(n,owners.get(n),id)).join('') + '</ul>' +
        (recommendation ? '<p class="gg-member-note">' + esc(recommendation) + '</p>' : '') + '</article>';
    }).join('');
    const [relicKey, documented] = routeRelic[route.id] || ['cycle',false];
    const [relicName, relicEffect] = relics[relicKey];
    const picks = allocations(route);
    const showBone = route.element.includes('黑暗') && route.team.includes('diablo');
    const showWhale = ['original-statue-breaker','tidal-relay'].includes(route.id);
    const gift = showBone ? {item:'bone',id:'diablo',god:'丽贝卡'} :
      showWhale ? {item:'whale',id:route.team.includes('kraken') ? 'kraken' : route.lead,god:'穆里尔'} : null;
    const giftText = gift ? '<div class="gg-gift">' + art('legend-' + legends[gift.item][1] + '.png') +
      '<p><strong>' + gift.god + '的赠礼 · ' + legends[gift.item][0] + '</strong>交给' + esc(byHero(gift.id).name) +
      '时占用该角色的特殊槽。' + esc(legends[gift.item][2]) + '</p></div>' : '';
    return '<div class="gg-page"><section><h3>五人配装</h3><p class="gg-intro">每人有三个普通装备槽。两件基础材料可合成一件成品，同名装备的全队效果只生效一次。</p>' +
      '<div class="gg-members">' + members + '</div></section>' +
      '<section class="gg-artifacts"><h3>神器分配</h3><p class="gg-intro">传奇装备和魔神装备共用每人一个特殊槽。以下按路线目标技能推演，遇到适合的掉落时再分配。</p>' +
      '<ul class="gg-legends">' + picks.map(legendTile).join('') + '</ul>' + giftText + '</section>' +
      '<section class="gg-relic"><div><small>本局圣物 · ' + (documented ? '攻略选用' : '机制推荐') + '</small><h4>' +
      esc(relicName) + '</h4><p>' + esc(relicEffect) + '</p></div><p class="gg-relic-slot">全队共用，最多四件。角色专属圣物由首发决定。</p></section>' +
      '<footer class="gg-sources">' + link(sources.database,'B402 装备名称') + link(sources.gear,'Wiki 配方与装备效果 · B386') +
      link(sources.relic,'Wiki 圣物机制') + (documented && route.sources?.[0] ? link(route.sources[0].url,'本路线圣物出处') : '') +
      '</footer></div>';
  }
  window.GuideGear = {render,goals,core:(route,id) => goals(route,id)[0] || ''};
})();
