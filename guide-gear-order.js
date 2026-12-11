/* Craft order is editorial. The route's three existing recipes per member stay
   intact, including historical examples with overlapping team effects. */
(() => {
  'use strict';

  // The first three crafts are shown together. Two follow-ups account for the
  // second damage dealer, support duties and competition for the same materials.
  const plans = {
    'inferno-battery': {
      first: [['cerberus','水晶剑'], ['cerberus','引力之星'], ['hellhound','血石项链'],
        ['chimera','锁链剑'], ['cerberus','魔力石']],
      reason: '地狱三头犬先用水晶剑扩大全队覆盖，再用引力之星强化炮击。猎犬有了回复后，血石项链能把满血时间转为技能加速。',
    },
    'storm-tide': {
      first: [['titan','大魔法师项链'], ['kraken','魔法理解'], ['titan','黄金盾牌'],
        ['chimera','锁链剑'], ['titan','大魔法师戒指']],
      reason: '第一组戒指和项链留给泰坦，连续雷击可以叠威力。克拉肯用水箭铺浸湿时顺带补盾，双盾再给泰坦加强雷伤。',
    },
    'plague-choir': {
      first: [['stheno','恶魔之眼'], ['stheno','大魔法师戒指'], ['hellhound','血石项链'],
        ['diablo','水晶盾牌'], ['chimera','剑术教科书']],
      reason: '斯泰诺先用恶魔之眼缩短低语的空窗，再补法强。第二条项链给猎犬，帮助全队撑过疫病叠层期。',
    },
    'fox-thunder': {
      first: [['ninetailed','魔法理解'], ['titan','大魔法师项链'], ['titan','黄金盾牌'],
        ['chimera','剑术教科书'], ['brave','魔法盾牌']],
      reason: '九尾狐用符咒频繁补盾。泰坦入队后，项链和双盾优先给落雷。奇美拉先来时，可先做剑术教科书。',
    },
    'venom-mist': {
      first: [['medusa','大魔法师戒指'], ['jormungand','水晶剑'], ['medusa','恶魔之眼'],
        ['jormungand','魔力石'], ['medusa','水晶盾牌']],
      reason: '美杜莎先补法强，耶梦加得带水晶剑让毒雾覆盖更多被拉来的敌人。再用恶魔之眼加快下一轮施放。',
    },
    'hound-rush': {
      first: [['hellhound','大剑'], ['hellhound','黄金盾牌'], ['diablo','引力之星'],
        ['hellhound','血之剑'], ['brave','魔法盾牌']],
      reason: '先把攻击和火伤集中给地狱猎犬。迪亚波罗随后扩大火焰覆盖，让更多敌人受到火伤，给疾跑追加触发机会。',
    },
    'world-serpent': {
      first: [['jormungand','大剑'], ['jormungand','魔力石'], ['abundance','大剑'],
        ['medusa','大魔法师戒指'], ['abundance','恶魔之眼']],
      reason: '第一把大剑给耶梦加得强化掠食，魔力石加快聚怪。第二把大剑留给丰饶使徒，让饥饿接手持续输出。',
    },
    'nightmare-domain': {
      first: [['diablo','引力之星'], ['diablo','大魔法师戒指'], ['brave','魔法盾牌'],
        ['diablo','魔力石'], ['stheno','恶魔之眼']],
      reason: '双水晶与双戒先给迪亚波罗，扩大噩梦覆盖并提高法强。勇气使徒再补开场盾，保护队友等到领域展开。',
    },
    'black-feathers': {
      first: [['dark-pegasus','剑术教科书'], ['stheno','恶魔之眼'], ['dark-pegasus','双刃剑'],
        ['medusa','锁链剑'], ['joy','血石项链']],
      reason: '黑色天马用密集羽毛叠加威力，第二本魔法书给斯泰诺强化低语。再给天马补暴击，集中处理高血量目标。',
    },
    'tidal-relay': {
      first: [['kraken','血石盾牌'], ['peace','魔法理解'], ['titan','大魔法师项链'],
        ['hellhound','符文盾牌'], ['kraken','古代之书']],
      reason: '克拉肯先分摊伤害，和平使徒出手续盾，撑到再生波浪开始回血。泰坦到场后再用项链叠加雷伤。',
    },
    'frost-curse': {
      first: [['baphomet','自然之理'], ['kraken','水晶盾牌'], ['baphomet','大剑'],
        ['hellhound','血石项链'], ['kraken','锁链剑']],
      reason: '按这条旧版路线的复活思路，先保住巴风特。克拉肯强化冰伤和覆盖后，再把双剑给巴风特补输出。',
    },
    'prismatic-volley': {
      first: [['chimera','剑术教科书'], ['titan','大魔法师项链'], ['titan','黄金盾牌'],
        ['ninetailed','魔法理解'], ['kraken','魔力石']],
      reason: '奇美拉用多种弹仓技能先叠威力，转辅助后仍有收益。泰坦接手主攻时，把第一组戒指和项链及双盾交给她。',
    },
    'blood-ray': {
      first: [['beholder','血石戒指'], ['hellhound','血石项链'], ['beholder','大魔法师戒指'],
        ['abundance','大剑'], ['cerberus','古代之书']],
      reason: '旁观者先用血石戒指联动生命与法强。猎犬带血石项链抬高全队生命，再为吸血光线补法强。',
    },
    'jorm-acid-t16': {
      first: [['jormungand','引力之星'], ['peace','水晶剑'], ['jormungand','水晶盾牌'],
        ['jormungand','大魔法师项链'], ['hellhound','黄金项链']],
      reason: '和平使徒靠技能「引力星」聚怪，双水晶合出的「引力之星」给耶梦加得。再由和平带水晶剑，配合水晶盾牌扩大酸伤覆盖。',
    },
    'jorm-spore-t20': {
      first: [['jormungand','引力之星'], ['jormungand','水晶盾牌'], ['chimera','锁链剑'],
        ['baphomet','水晶剑'], ['jormungand','血之剑']],
      reason: '水晶先给耶梦加得扩大孢子和酸地覆盖，再让奇美拉用飞斧持续削抗。若主攻频繁掉血，可提前合血之剑。',
    },
    'stheno-plague-t20': {
      first: [['stheno','恶魔之眼'], ['stheno','大魔法师戒指'], ['medusa','锁链剑'],
        ['diablo','水晶盾牌'], ['beholder','魔法理解']],
      reason: '先缩短斯泰诺低语与乌鸦群的空窗，再集中补法强。美杜莎用触手箭挂减抗，方便在石化期间集火。',
    },
    'chimera-chaos-t20': {
      first: [['chimera','大剑'], ['cerberus','古代之书'], ['chimera','大魔法师戒指'],
        ['abundance','魔法盾牌'], ['titan','剑术教科书']],
      reason: '奇美拉先补攻击，地狱三头犬带古代之书扩充全队弹仓。双戒继续给奇美拉，先养成三种主动与混沌宝珠。',
    },
    'medusa-venom-t20': {
      first: [['medusa','大魔法师戒指'], ['brave','魔法理解'], ['medusa','恶魔之眼'],
        ['brave','古代之书'], ['hellhound','血石项链']],
      reason: '美杜莎先以法强支援触手叠毒。勇气使徒频繁出手补盾，取得猛毒雾后再给美杜莎恶魔之眼。',
    },
    'medusa-venom-baphomet': {
      first: [['medusa','大魔法师戒指'], ['baphomet','古代之书'], ['medusa','恶魔之眼'],
        ['hellhound','血石项链'], ['baphomet','水晶盾牌']],
      reason: '双戒先给美杜莎。巴风特分担扩充弹仓的任务，让触手箭持续施毒，下一本魔法书再用来给毒雾提速。',
    },
    'titan-fox-farm': {
      first: [['titan','大魔法师项链'], ['titan','黄金盾牌'], ['ninetailed','魔法理解'],
        ['chimera','剑术教科书'], ['kraken','魔力石']],
      reason: '泰坦起手就能用雷系技能叠威力，再用双盾强化雷伤。九尾狐负责补盾，避免把泰坦的戒指过早用在辅助装上。',
    },
    'stheno-blood-assault': {
      first: [['stheno','恶魔之眼'], ['stheno','大魔法师戒指'], ['brave','血石项链'],
        ['peace','锁链剑'], ['hellhound','黄金项链']],
      reason: '先保证斯泰诺血之低语的施放频率和法强，再让勇气使徒抬高全队血线，等和平使徒完成转酸。',
    },
    'foxfire-assault': {
      first: [['ninetailed','黄金盾牌'], ['ninetailed','大魔法师戒指'], ['stheno','恶魔之眼'],
        ['ninetailed','双刃剑'], ['brave','血石项链']],
      reason: '九尾狐先用黄金盾牌强化闪电火焰，再合双戒提高法强。恶魔之眼给斯泰诺，让低语补足全场持续伤害。',
    },
    'titan-orb-assault': {
      first: [['titan','大魔法师项链'], ['titan','大魔法师戒指'], ['stheno','恶魔之眼'],
        ['titan','剑术教科书'], ['peace','锁链剑']],
      reason: '泰坦用同属性连发提高闪电法球威力，双戒继续给法球补法强。持续技能装备留给斯泰诺的低语。',
    },
    'kraken-river-assault': {
      first: [['kraken','锁链剑'], ['stheno','恶魔之眼'], ['stheno','大魔法师戒指'],
        ['kraken','剑术教科书'], ['brave','血石项链']],
      reason: '克拉肯只需先用水箭叠减抗，魔法书和双戒优先交给主攻斯泰诺，确保低语持续覆盖全场。',
    },
    'hound-frost-assault': {
      first: [['hellhound','魔法理解'], ['stheno','恶魔之眼'], ['stheno','大魔法师戒指'],
        ['medusa','锁链剑'], ['brave','血石项链']],
      reason: '地狱猎犬先补盾，填上哭嚎的治疗间隔。后续法强与持续技能加速交给斯泰诺，支撑转酸后的低语输出。',
    },
    'baphomet-hunger-assault': {
      first: [['baphomet','大魔法师戒指'], ['baphomet','水晶盾牌'], ['stheno','恶魔之眼'],
        ['baphomet','大魔法师项链'], ['peace','锁链剑']],
      reason: '双戒给巴风特提高灵魂风暴的法强，再用水晶盾牌扩大属性技能覆盖。斯泰诺拿恶魔之眼接续低语。',
    },
    'pegasus-shield-assault': {
      first: [['dark-pegasus','大魔法师戒指'], ['dark-pegasus','水晶盾牌'], ['stheno','恶魔之眼'],
        ['hellhound','魔法理解'], ['dark-pegasus','大魔法师项链']],
      reason: '黑色天马先集中法强，再补暗伤与范围，让羽之盾多次命中。持续技能加速留给斯泰诺补足盾的空窗。',
    },
    'jorm-abundance-assault': {
      first: [['abundance','大剑'], ['jormungand','大剑'], ['jormungand','符文石板'],
        ['medusa','锁链剑'], ['abundance','恶魔之眼']],
      reason: '丰饶使徒到场时优先给她大剑强化饥饿。耶梦加得用第二把大剑抬高攻击，再靠石板支援攻击较低的队友。',
    },
    'beholder-critical-assault': {
      first: [['beholder','血石戒指'], ['brave','血石项链'], ['beholder','大魔法师戒指'],
        ['stheno','恶魔之眼'], ['beholder','大魔法师项链']],
      reason: '旁观者先取得生命与法强的联动，勇气使徒再给全队加生命。后续双戒集中强化吸血光线，配合暴击收益。',
    },
    'chimera-hook-assault': {
      first: [['chimera','魔法理解'], ['stheno','恶魔之眼'], ['stheno','大魔法师戒指'],
        ['chimera','古代之书'], ['medusa','锁链剑']],
      reason: '奇美拉独自负责恢复，先用三种弹仓技能频繁补盾。斯泰诺接手主攻，再为低语补加速和法强。',
    },
    'cerberus-abundance-assault': {
      first: [['cerberus','大剑'], ['abundance','大剑'], ['cerberus','符文石板'],
        ['abundance','恶魔之眼'], ['cerberus','锁链剑']],
      reason: '先给地狱三头犬大剑抬高攻击，第二把留给主攻丰饶使徒。三头犬再带石板，支援攻击低于自己的队友。',
    },
    'diablo-acid-assault': {
      first: [['diablo','大魔法师戒指'], ['diablo','水晶盾牌'], ['stheno','恶魔之眼'],
        ['peace','锁链剑'], ['brave','血石项链']],
      reason: '双戒与水晶盾牌先给迪亚波罗，噩梦在转酸前后都能利用相应的属性增益。斯泰诺再用恶魔之眼强化低语。',
    },
    'medusa-hunger-assault': {
      first: [['medusa','大魔法师戒指'], ['abundance','大剑'], ['stheno','古代之书'],
        ['medusa','恶魔之眼'], ['abundance','剑术教科书']],
      reason: '先养美杜莎的猛毒，再把双剑给丰饶使徒补饥饿输出。斯泰诺带古代之书，同时扩充两名主攻的弹仓。',
    },
    'fox-joy-farm': {
      first: [['ninetailed','魔法理解'], ['titan','大魔法师项链'], ['titan','黄金盾牌'],
        ['joy','钢铁盾牌'], ['kraken','魔力石']],
      reason: '九尾狐先用符咒补盾，欢欣使徒靠共鸣接续保护。项链和双盾给泰坦，保住落雷的主要伤害来源。',
    },
    'original-feather-mine': {
      first: [['dark-pegasus','大魔法师戒指'], ['dark-pegasus','引力之星'], ['jormungand','水晶剑'],
        ['hellhound','血石项链'], ['diablo','魔力石']],
      reason: '双戒先给黑色天马提高陷阱法强。敌人常从陷阱边缘走过时，再用双水晶扩大覆盖，由耶梦加得带水晶剑继续增幅范围。',
    },
    'original-statue-breaker': {
      first: [['medusa','大剑'], ['kraken','锁链剑'], ['medusa','剑术教科书'],
        ['jormungand','水晶剑'], ['beholder','大魔法师戒指']],
      reason: '前两把长剑留给美杜莎，强化石化期间的物理爆发。克拉肯随后用水箭削抗，美杜莎再补教科书叠威力。',
    },
    'original-fox-starfall': {
      first: [['ninetailed','大魔法师戒指'], ['ninetailed','黄金盾牌'], ['brave','水晶剑'],
        ['medusa','锁链剑'], ['brave','魔力石']],
      reason: '双戒和双盾集中给九尾狐，先让狐火打出稳定的神圣伤害。勇气使徒带水晶剑，扩大星落与全队范围技能的覆盖。',
    },
    'original-glacial-dynamo': {
      first: [['titan','大魔法师戒指'], ['kraken','锁链剑'], ['titan','大魔法师项链'],
        ['peace','水晶盾牌'], ['cerberus','水晶剑']],
      reason: '双戒先给泰坦强化法球和闪电波。克拉肯用水箭同时铺浸湿与减抗，再让泰坦靠连续施放叠属性威力。',
    },
  };

  const orders = new WeakMap();
  function forRoute(route) {
    if (orders.has(route)) return orders.get(route);
    const priorities = plans[route.id]?.first || [];
    const available = route.team.flatMap(id =>
      window.GuideGear.loadout(route,id).map(({name}) => ({id,name})));
    const ordered = [];
    const duplicates = [];
    const effects = new Set();
    const add = item => {
      if (effects.has(item.name)) {
        duplicates.push(item);
        return;
      }
      if (window.GuideGear.isTeamEffect(item.name)) effects.add(item.name);
      ordered.push(item);
    };
    for (const [id,name] of priorities) {
      const index = available.findIndex(item => item.id === id && item.name === name);
      if (index !== -1) add(available.splice(index,1)[0]);
    }

    // Give unequipped members their first useful item before filling the next
    // slot. Prefer a team effect, keeping the guide's order within each group.
    const holders = [...new Set([...ordered.map(item => item.id), ...route.team])];
    for (let slot = 0; slot < 3; slot++) {
      for (const id of holders) {
        if (ordered.filter(item => item.id === id).length > slot) continue;
        const choices = available.filter(item => item.id === id);
        const next = choices.find(item => window.GuideGear.isTeamEffect(item.name) && !effects.has(item.name))
          || choices.find(item => !effects.has(item.name));
        if (!next) continue;
        available.splice(available.indexOf(next),1);
        add(next);
      }
    }
    const result = ordered.concat(duplicates,available);
    orders.set(route,result);
    return result;
  }

  window.GuideGearOrder = {forRoute, reason:route => plans[route.id]?.reason || ''};
})();
