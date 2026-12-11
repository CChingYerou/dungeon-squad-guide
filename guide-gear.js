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
    水晶项链:'item-crystal-necklace.png', 自然之理:'item-natures-order.png',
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

  // Historical sheets describe the same formations in their original builds.
  // Keep existing route targets first when the site's adaptation chose other gear.
  const historyPage = wiki + encodeURIComponent('編成例(Build369以前)');
  const archivedGear = {
    'black-feathers': {
      version:'B307', url:historyPage, title:'Wiki · 聖戦用 白黒ダクぺ 00307',
      members:{
        'dark-pegasus':['剑术教科书','双刃剑','自然之理'], stheno:['恶魔之眼','大魔法师戒指','双刃剑'],
        diablo:['引力之星','大魔法师戒指','魔法盾牌'], medusa:['恶魔之眼','锁链剑','自然之理'],
        joy:['血石项链','黄金项链','自然之理'],
      },
    },
    'tidal-relay': {
      version:'B370', url:wiki+encodeURIComponent('編成'), title:'Wiki · 身体角印 クラケン 00370',
      members:{
        kraken:['血石盾牌','大魔法师项链','古代之书'], peace:['血石盾牌','大魔法师项链','剑术教科书'],
        titan:['血石盾牌','大魔法师项链','剑术教科书'], jormungand:['血石盾牌','钢铁盾牌','血石项链','血之剑'],
        hellhound:['血石盾牌','符文盾牌','血之剑','血石项链'],
      },
    },
    'frost-curse': {
      version:'B326', url:historyPage, title:'Wiki · 聖戦16種 両利きバフォ元素パ',
      members:{
        baphomet:['自然之理','大剑','双刃剑'], kraken:['自然之理','锁链剑','大剑'],
        hellhound:['自然之理','符文石板','大剑'], medusa:['自然之理','血石项链'], chimera:['符文石板'],
      },
    },
  };

  // Conditions refer to the character's actual route targets. Each choice below
  // is editorial, including choices that are common across several formations.
  const supplements = {
    cerberus:[
      ['引力之星','炮击能吃范围威力与覆盖，手动炮击更容易打满聚集的敌人。','炮击'],
      ['魔力石','提高范围技能的装填与充能速度，缩短炮击的火力空档。','炮击'],
      ['剑术教科书','以地狱钢弹连续出手，为自己和队友积累威力。'],
    ],
    titan:[
      ['大魔法师戒指','集中提高法强，支援落雷和连锁闪电。','落雷'],
      ['黄金盾牌','强化自身雷属性技能，配合雷霆召唤追加的落雷。','雷霆召唤'],
      ['剑术教科书','用连续施放的雷系技能给自己与队友增加威力。'],
    ],
    jormungand:[
      ['魔力石','掠食聚怪依赖充能，范围技能的充能加速可以更早准备下一次掠食。','掠食'],
      ['引力之星','扩大掠食与酸性地带的覆盖，让被拉入的敌群继续吃到地带减抗。','掠食'],
      ['血石盾牌','分摊自身受到的爆发伤害，给酸性鳞片与超再生之躯争取恢复时间。','酸性鳞片'],
      ['水晶剑','酸性地带等范围技能可转化为全队攻击与覆盖加成。','酸性地带'],
    ],
    diablo:[
      ['魔力石','提高恐惧领域的充能速度，便于连续铺设这条路线的主要伤害区。','恐惧领域'],
      ['黄金盾牌','火焰技能得到威力与持续力加成，持续压制向前推进的敌人。','火焰'],
      ['大魔法师戒指','提高法强，强化迪亚波罗的法强系主动技能。'],
      ['水晶盾牌','提高黑暗宝珠的暗属性威力和覆盖。','黑暗宝珠'],
    ],
    'dark-pegasus':[
      ['水晶盾牌','提高漆黑之羽的暗属性威力，用于补强持续射击。'],
      ['锁链剑','用多枚羽毛投射物反复命中同一目标，维持减抗。'],
    ],
    kraken:[
      ['黄金项链','水箭连续施放时能给自己和随机队友叠行动速度，支援泰坦的输出节奏。','触手强击'],
      ['古代之书','扩充全队弹仓，并加速克拉肯自身弹仓技能的重新装填。'],
      ['水晶盾牌','提高水箭、海啸等冰属性技能的威力与覆盖。'],
      ['魔法理解','水箭频繁出手，为自己和队友续盾，掩护海啸充能。'],
    ],
    medusa:[
      ['水晶盾牌','强化酸属性技能的威力与覆盖，让更多目标留在猛毒雾内。','猛毒雾'],
      ['恶魔之眼','用持续技能的加速和充能补猛毒雾的施放间隔。','猛毒雾'],
      ['大魔法师戒指','提高法强，补猛毒雾的副输出。','猛毒雾'],
      ['锁链剑','用初始触手箭命中目标削减全抗，配合石化期间的集火。'],
      ['魔法盾牌','承担全队开场护盾，让控场技能有时间就绪。'],
    ],
    stheno:[
      ['大魔法师戒指','提高法强，支援斯泰诺的疫病和诅咒输出。'],
      ['水晶盾牌','增加暗属性技能的威力和覆盖，有利于向后排扩散伤害。'],
    ],
    chimera:[
      ['剑术教科书','弹仓技能频繁出手，能给自己与队友持续累积威力。'],
      ['魔法理解','施放弹仓技能时为自己与随机队友续盾。'],
      ['锁链剑','圣剑与飞斧的投射物可以持续削减命中目标的抗性。'],
    ],
    hellhound:[
      ['黄金盾牌','地狱火疾跑承担主攻，提高其火属性威力。','地狱火疾跑'],
      ['血之剑','疾跑与火爪反复造成伤害可以累积吸血，治疗溢出时再提高威力。','地狱火疾跑'],
      ['符文盾牌','受击时给全队暂时加抗并缩短技能剩余冷却，让猎犬兼顾保护与加速。'],
      ['魔法盾牌','先用全队开场护盾挡住第一轮伤害，再用哭嚎接续恢复。'],
      ['黄金项链','火爪与哭嚎施放时给自己及随机队友增加行动速度。'],
      ['血石盾牌','把受到的爆发伤害分摊到随后数秒，给哭嚎的治疗留出时间。'],
    ],
    baphomet:[
      ['水晶盾牌','提高诅咒之势等冰、暗属性技能的威力和覆盖。'],
      ['古代之书','扩充全队弹仓，并帮助巴风特恢复自身弹仓。队友可腾出装备位继续强化猛毒雾。','死亡之镰'],
      ['血石盾牌','分摊突发伤害，让巴风特存活并持续施加诅咒和减抗。'],
    ],
    beholder:[
      ['大魔法师戒指','分解光线具有法强收益，额外法强也能通过血石戒指增加生命上限。'],
      ['血石盾牌','配合血石戒指提高生存，分摊承伤给吸血光线留下恢复时间。','分解光线'],
    ],
    abundance:[
      ['血之剑','收获之镰反复命中累积吸血，回复溢出后可以提高威力。','收获之镰'],
      ['恶魔之眼','提高带持续时间技能的技能加速和周转，配合渴望迷雾。','渴望迷雾'],
      ['双刃剑','同时增加攻击力、暴击率和暴击伤害，补足丰饶的物理输出。','饥饿狩猎'],
      ['双刃剑','提高暴击率与暴击伤害，把友军物理命中触发的额外镰击转为更多伤害。','收获之镰'],
      ['魔法理解','用贪婪之箭等技能为自己和随机队友补盾，给物理输出争取时间。'],
      ['符文盾牌','受击时帮助全队缩短剩余冷却并暂时加抗，适合丰饶兼任防具位。'],
      ['血石盾牌','分摊丰饶自己受到的伤害，让她在近身压力下继续出手。'],
    ],
    joy:[
      ['钢铁盾牌','提高全队护盾强度，保护队友等到快乐共鸣补血。'],
      ['黄金项链','施放技能给自己与队友叠行动速度，让回复位也能支援主攻。'],
      ['魔法理解','快乐之手出手时能补上护盾，填补两次共鸣回复间的空档。'],
    ],
    brave:[
      ['钢铁盾牌','提高全队护盾强度，配合傲慢姿态的保护与入场护盾。'],
      ['生命石','给勇气一次复活机会，队伍累积生命层数后还能得到护盾。'],
      ['血石盾牌','分摊自己受到的伤害，维持世界的威压的控制与减抗。'],
    ],
  };
  const plans = new WeakMap();
  function teamLoadouts(route) {
    const archive = archivedGear[route.id];
    const entries = new Map();
    const reserved = new Set();
    for (const id of route.team) {
      const listed = window.DS_TARGETS?.[route.id]?.[id]?.gear || [];
      const known = archive?.members[id] || [];
      const rows = [...new Set(listed)].slice(0,3).map(name => ({
        name, added:false, reason:'', label:known.includes(name) ? '原表 '+archive.version : '路线配装',
      }));
      rows.forEach(item => reserved.add(item.name));
      entries.set(id,rows);
    }
    function add(rows, name, reason, label, added) {
      if (rows.length === 3 || rows.some(row => row.name === name) || (teamEffects.has(name) && reserved.has(name))) return;
      rows.push({name, reason, label, added});
      reserved.add(name);
    }
    // Reserve documented team-wide effects first, even when the carrier is recruited last.
    for (const id of route.team) {
      for (const name of archive?.members[id] || []) add(entries.get(id), name, '', '原表 '+archive.version,false);
    }
    for (const id of route.team) {
      const rows=entries.get(id);
      if (rows.length===3) continue;
      const target=new Set(window.DS_TARGETS?.[route.id]?.[id]?.skills || []);
      for (const [name,reason,skill] of supplements[id] || []) {
        if (!skill || target.has(skill)) add(rows,name,reason,'机制补配',true);
      }
      // Character-guide equipment also covers new partial lineups added to the catalog later.
      for (const gear of byHero(id).gear) add(rows,gear.name,gear.detail.replace(/^[^。]+。/,''),'机制补配',true);
    }
    return entries;
  }
  function loadout(route, id) {
    if (!route?.team.includes(id)) return [];
    if (!plans.has(route)) plans.set(route, teamLoadouts(route));
    return plans.get(route).get(id);
  }
  const goals = (route,id) => loadout(route,id).map(item => item.name);

  function token(name, file, result = false) {
    return '<span class="gg-token' + (result ? ' gg-result' : '') + '">' + art(file) + '<span>' + esc(name) + '</span></span>';
  }
  function recipe(item, index, teamOwner, heroId) {
    const {name,label,reason,rank} = item;
    const parts = window.DS_RUN.recipes[name];
    if (!parts) return '';
    let aura = '';
    if (teamEffects.has(name) && teamOwner !== heroId) {
      aura = '<small class="gg-aura">与' + esc(byHero(teamOwner).name) + '的全队效果重复</small>';
    }
    return '<li class="gg-recipe" tabindex="-1" data-gear-rank="'+rank+'"><div class="gg-slot-head"><b>装备槽 '+(index+1)+'</b><span>'+esc(label)+'</span></div>' +
      window.GuidePriority.gearTag(rank)+'<div class="gg-equation">' +
      token(parts[0], materialArt[parts[0]]) + '<span class="gg-op">＋</span>' +
      token(parts[1], materialArt[parts[1]]) + '<span class="gg-op">→</span>' +
      token(name, window.DS_GEAR_ART[name], true) + '</div>' + (reason ? '<p class="gg-slot-reason">'+esc(reason)+'</p>' : '') + aura + '</li>';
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
    hands:['左右开弓','全队成员的第三个主动技能不能发动，先学准备施放的核心主动，再学用作被动前置的第三主动。'],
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
    'nightmare-domain':['hands',true], 'frost-curse':['hands',true], 'foxfire-assault':['fire',true], 'titan-orb-assault':['orb',true],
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
  function equipmentPage(route, member = '') {
    const owners = new Map();
    for (const item of window.GuideGearOrder.forRoute(route)) {
      if (!owners.has(item.name)) owners.set(item.name, item.id);
    }
    const members = (member ? [member] : route.team).map(id => {
      const hero = byHero(id);
      const items = window.GuidePriority.equipment(route,id);
      const original = window.DS_TARGETS[route.id]?.[id];
      const recommendation = original?.reason?.split(/(?<=[。！？])/).filter(sentence =>
          /双戒|双水晶|先合|优先做|装备|可换大剑|换古代之书|戒指之间|最后一个槽|符文盾牌或黄金项链/.test(sentence) &&
          !sentence.includes('未列')).join('');
      const header = '<button type="button" class="gg-character" data-guide-hero="' + esc(id) + '">' +
        art(window.DS_ART[id]) + '<span><strong>' + esc(hero.name) + '</strong><small>' +
        (route.lead === id ? '首发' : '队友') + '</small></span></button>';
      const archive = archivedGear[route.id];
      const omitted = (names=[]) => names.filter(name=>!items.some(row=>row.name===name)).map(esc).join('、');
      const alternative = omitted(original?.gear);
      const historicAlternative = omitted(archive?.members[id]);
      return '<article class="gg-member" data-gear-member="' + esc(id) + '">' + (member ? '' : '<header>' + header + '</header>') +
        '<ul class="gg-formulas">' + items.map((item,index) => recipe(item,index,owners.get(item.name),id)).join('') + '</ul>' +
        (alternative ? '<p class="gg-member-note">路线备选 · '+alternative+'</p>' : '') +
        (historicAlternative ? '<p class="gg-member-note">'+archive.version+' 原表也列有 '+historicAlternative+'，可替换上面的一个槽位。</p>' : '') +
        (recommendation ? '<p class="gg-member-note">' + esc(recommendation) + '</p>' : '') + '</article>';
    }).join('');
    const [relicKey, documented] = routeRelic[route.id] || ['cycle',false];
    const [relicName, relicEffect] = relics[relicKey];
    const picks = allocations(route);
    const tiles = picks.map((pick,index) => !member || pick.id === member ? legendTile(pick,index) : '').join('');
    const showBone = route.element.includes('黑暗') && route.team.includes('diablo');
    const showWhale = ['original-statue-breaker','tidal-relay'].includes(route.id);
    const gift = showBone ? {item:'bone',id:'diablo',god:'丽贝卡'} :
      showWhale ? {item:'whale',id:route.team.includes('kraken') ? 'kraken' : route.lead,god:'穆里尔'} : null;
    const giftText = gift && (!member || gift.id === member) ? '<div class="gg-gift">' + art('legend-' + legends[gift.item][1] + '.png') +
      '<p><strong>' + gift.god + '的赠礼 · ' + legends[gift.item][0] + '</strong>交给' + esc(byHero(gift.id).name) +
      '时占用该角色的特殊槽。' + esc(legends[gift.item][2]) + '</p></div>' : '';
    const archive=archivedGear[route.id];
    const showRelic = !member || member === route.lead;
    return '<div class="gg-page">'+(member ? '' : window.GuidePriority.order(route,'gear'))+
      '<section><h3>' + (member ? '装备与合成' : '五人配装') + '</h3>' +
      (member ? '' : '<p class="gg-intro">按全队顺位合成，材料不足时可先做下一件。「机制补配」标出按分工补齐的装备。</p>') +
      '<div class="gg-members">' + members + '</div></section>' +
      '<section class="gg-artifacts"><h3>神器分配</h3><p class="gg-intro">' +
      (tiles || giftText ? '传奇装备和魔神装备共用每人一个特殊槽。以下按路线目标技能推演，遇到适合的掉落时再分配。' : '本路线的推荐神器优先分给其他队员。') + '</p>' +
      (tiles ? '<ul class="gg-legends">' + tiles + '</ul>' : '') + giftText + '</section>' +
      (showRelic ? '<section class="gg-relic"><div><small>本局圣物 · ' + (documented ? '攻略选用' : '机制推荐') + '</small><h4>' +
      esc(relicName) + '</h4><p>' + esc(relicEffect) + '</p></div><p class="gg-relic-slot">全队共用，最多四件。角色专属圣物由首发决定。</p></section>' : '') +
      '<footer class="gg-sources">' + link(sources.database,'B402 装备名称') + link(sources.gear,'Wiki 配方与装备效果 · B386') +
      (showRelic ? link(sources.relic,'Wiki 圣物机制') : '') + (archive ? link(archive.url,archive.title) : '') +
      (showRelic && documented && route.sources?.[0] ? link(route.sources[0].url,'本路线圣物出处') : '') +
      '</footer></div>';
  }
  window.GuideGear = {render:equipmentPage,memberEquipment:equipmentPage,loadout,goals,
    isTeamEffect:name => teamEffects.has(name),core:(route,id) => goals(route,id)[0] || ''};
})();
