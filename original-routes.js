/* Original route designs. Skill choices refer to the B402 catalog in traits.js. */
(() => {
  'use strict';
  const source = (name, page, anchor = '') => ({
    name, url: 'https://wikiwiki.jp/dusq/' + encodeURIComponent(page) + anchor,
  });
  const gods = source('日文 Wiki · 魔神祝福的作用与槽位', '魔神の祝福');
  const equipment = source('日文 Wiki · 合成装备与材料', '装備');
  const database = {
    name: '社区配队表 · B402 技能、特性与大师',
    url: 'https://docs.google.com/spreadsheets/d/1FOUXYy969Xsy4UCMm_Ft9LHqSeEPonLEi8N81JsEvhw/edit#gid=499157594',
  };
  const target = (skills, gear, reason) => ({skills: skills.split(' '), gear: gear.split(' '), reason});

  function add({id, name, element, formation, summary, members, refs, opening, turningPoint, picks, guides}) {
    const team = Object.keys(members);
    const notes = Object.fromEntries(team.map(hero => [hero, members[hero].reason]));
    window.DS_TARGETS[id] = members;
    window.DS_BUILDS.push({
      id, name, element, formation, summary, team, lead: team[0], notes,
      version: '原创推演 · B402 机制', original: true,
      sources: [...refs, database, equipment, gods],
    });
    window.DS_GOD_ROUTES[id] = {opening, turningPoint, picks, source: gods};
    // Positions are one-based, exactly as in the B402 catalog. Each guide stays within one skill's choices.
    for (const [hero, skillName, positions, mastery, note] of guides) {
      const skill = window.DS_SKILLS[hero].find(s => s.name === skillName);
      const guide = {
        routeId: id, guideVersion: 'B402 机制推演', context: name, source: skill.source,
        recommended: positions.map(position => skill.traits[position - 1]), note,
      };
      if (mastery) guide.mastery = mastery;
      (skill.guides ??= []).push(guide);
    }
  }

  add({
    id: 'original-feather-mine', name: '羽爆伏击', element: '火焰', formation: '元素阵型',
    summary: '用黑色天马的羽毛陷阱铺火力，队友连续施放技能让陷阱专家补放陷阱，再用掠食把散开的敌人聚到爆炸区。黑羽保留暗伤，羽爆负责补火伤。',
    members: {
      'dark-pegasus': target('羽毛陷阱 陷阱专家 漆黑之羽 黑之障 钢铁之羽 千羽','大魔法师戒指 引力之星 大魔法师项链',
        '主攻先拿羽毛陷阱与陷阱专家，能够追加布置后再追羽爆。先合双戒提高陷阱法强；若敌人频繁踩空，之后优先双水晶扩大覆盖。'),
      jormungand: target('掠食 酸性地带 腐蚀光环 酸性孢子 腐化恶灵 过度成长','水晶剑 血石盾牌 符文盾牌',
        '手动指挥时将掠食落点放在已铺好的陷阱旁。掠食选拉力和范围，酸性地带经腐蚀光环削火抗。水晶剑放在有多个范围技能的耶梦身上。'),
      hellhound: target('猎犬的哭嚎 群体狩猎 地狱火爪 地狱猎人 地狱火疾跑 着火的猎物','血石项链 钢铁盾牌 黄金项链',
        '哭嚎先升疮口之舔。地狱猎人从猎犬、三头犬和迪亚波罗取得三份地狱之力，选择增加伤害范围；满血时血石项链也能加速队友。'),
      cerberus: target('炮击 爆破狂 地狱钢弹 地狱荆棘 地狱典狱长 盾牌精通','古代之书 水晶剑 魔法盾牌',
        '先开炮击和爆破狂，选提高全队范围技能威力，直接支援羽爆。地狱荆棘给冲过陷阱的前排补伤；古代之书支援弹仓，魔法盾牌护开局。'),
      diablo: target('火焰 地狱火花 末日 支配 恐怖火苗 灵魂屏障','魔力石 符文盾牌 水晶项链',
        '以火焰配地狱火花的命中减火抗特性，末日开启支配。不要把全队暗伤减半，黑羽与陷阱本体仍吃暗伤。魔力石补范围技能周转。'),
    },
    refs: [source('黑色天马 · 陷阱与羽爆','ダークペガサス','#AS3'),
      source('黑色天马 · 友方施法与陷阱专家','ダークペガサス','#PS3'),
      source('耶梦加得 · 掠食聚怪','ヨルムンガンド','#AS3')],
    opening: '黑色天马首发，第一轮黑暗根源优先拿羽毛陷阱，接陷阱专家。暂时只见漆黑之羽强化就选装填或弹跳过渡。第三个主动位留给钢铁之羽。',
    turningPoint: '陷阱能铺满但打不到人，招募先找耶梦加得并强化拉力；能聚怪却打不动，转找迪亚波罗减火抗。队伍先倒下时，猎犬的疮口之舔优先于羽爆大师。',
    picks: [
      {id:'tania-nonammo',hero:'dark-pegasus',skill:'羽毛陷阱',when:'主选 · 已拿到羽毛陷阱，准备转羽爆。',why:'陷阱属于非弹仓技能，附加火伤能用上迪亚波罗的减火抗。'},
      {id:'marielle-nonammo',hero:'dark-pegasus',skill:'羽毛陷阱',when:'同槽备选 · 陷阱已成形，但手动布置和掠食之间常有空档。',why:'周期削减非弹仓技能的剩余冷却，兼顾羽毛陷阱与掠食的主动施放。已有顺畅的火伤循环时保留塔尼亚。'},
      {id:'floria-protection',hero:'hellhound',skill:'猎犬的哭嚎',when:'生存补位 · 已有疮口之舔，能扛过第一击但回不满。',why:'提高全队接受的治疗量，帮助队员回到血石项链的满血加速区间。'},
    ],
    guides:[
      ['dark-pegasus','羽毛陷阱',[1,3,4],'羽爆','以威力和两条范围强化扩大踩中覆盖，羽爆追加火焰范围伤害。'],
      ['dark-pegasus','漆黑之羽',[1,2,5],'深渊之羽','保留装填速度，用弹跳处理逃出陷阱的目标。'],
      ['dark-pegasus','钢铁之羽',[1,2,4],'落雷之羽','用弹速与穿透覆盖漏怪，落雷之羽补短暂停顿。'],
      ['dark-pegasus','陷阱专家',[2],null,'选一次设置三个陷阱。敌人还没有踏中陷阱时，优先改善覆盖。'],
      ['diablo','地狱火花',[1],null,'用火焰连续命中降低火抗，并保留天马的暗伤。'],
      ['cerberus','爆破狂',[1],null,'范围威力同时支援陷阱爆炸和队友炮击。'],
    ],
  });

  add({
    id:'original-statue-breaker', name:'冰锁石像', element:'物理', formation:'巨石阵型',
    summary:'美杜莎在近身敌人前使用石化魔眼，石化期间集中物理火力，结束时由石像狩猎结算追加伤害。克拉肯的冻结也能开启被动的行动受限增伤。',
    members:{
      medusa:target('石化魔眼 石像狩猎 石之诅咒 触手箭 触手根源 诅咒之眼','大剑 剑术教科书 大魔法师项链',
        '用石之诅咒先尝试石化，再用血色眼珠打近身目标：本体和大师的追加物理伤害都吃攻击。优先双长剑；起手缺武器时先用触手箭守住前排。'),
      kraken:target('波涛宝珠 死亡之柱 水箭 海啸 激流 大海之主','锁链剑 魔法理解 古代之书',
        '波涛宝珠开启死亡之柱，使冰伤能触发冻结；水箭铺浸湿帮队伍的冰伤。选冻结目标承伤增加，海啸后期转再生波浪，锁链剑叠通用减抗。'),
      beholder:target('焦土化 歼灭战略 破灭凝视 消亡前兆 粉碎之箭 狂气信奉者','大魔法师戒指 水晶项链 符文盾牌',
        '用焦土化与粉碎之箭在石化窗口倾泻物伤。消亡前兆让施放凝视时全队暂时无视部分物抗，旁观者自身要法强，双戒与美杜莎的双剑不争材料。'),
      baphomet:target('灵魂风暴 凄冷灵魂 五芒星的诅咒 苦痛的诅咒 诅咒之势 早逝','水晶盾牌 黄金项链 魔力石',
        '用诅咒之势和灵魂风暴反复打冰伤，给死亡之柱制造触发机会；凄冷灵魂选冰暗互相附伤。控场不稳时先完成这组技能，再补五芒星。'),
      jormungand:target('酸性地带 腐蚀光环 酸性鳞片 超再生之躯 酸性孢子 过度成长','水晶剑 血石项链 钢铁盾牌',
        '酸性地带削物抗，酸性鳞片带出超再生之躯维持阵线。有了冰冻和石化，由耶梦承担回复与减抗；本路线不额外占一个主动位学掠食。'),
    },
    refs:[source('美杜莎 · 石化魔眼','メドゥーサ','#AS3'),source('美杜莎 · 石像狩猎','メドゥーサ','#PS3'),
      source('克拉肯 · 死亡之柱','クラケン','#PS2'),source('旁观者 · 消亡前兆','ビホルダー','#PS5')],
    opening:'美杜莎先学石化魔眼，见石像狩猎就选，再找石之诅咒。瞄准靠近队伍的精英，让魔眼吃到近距离威力；两把长剑优先合给美杜莎。',
    turningPoint:'能冻结但石化不稳定时，仍可享受石像狩猎的基础行动受限增伤；石化结束的追加伤害只在实际石化时结算。遇到很难控制的首领，改靠酸地削抗、凝视穿抗和巨箭直伤。',
    picks:[
      {id:'elizabeth-nonammo',hero:'medusa',skill:'石化魔眼',when:'主选 · 魔眼已拿到，队伍通常能维持较高生命。',why:'为非弹仓技能补物理伤害，效果与自身生命比例、目标已损生命相关，适合对残血目标用魔眼收尾。'},
      {id:'marielle-nonammo',hero:'medusa',skill:'石化魔眼',when:'同槽备选 · 精英成群，等下一次魔眼时经常被突破。',why:'给非弹仓招式补冰伤并缩短剩余冷却，兼顾魔眼周转与死亡之柱的冰伤触发。'},
      {id:'marielle-protection',when:'生存补位 · 冻结或石化尚未形成，开局会先吃一轮伤害。',why:'开场水泡可吸收攻击，争取首次石之诅咒和魔眼就绪的时间。'},
    ],
    guides:[
      ['medusa','石化魔眼',[1,2,4],'血色眼珠','保留充能速度，延长石化，对已石化目标增加伤害；大师补吃攻击的物伤与自疗。'],
      ['medusa','石之诅咒',[1,2,4],'黑色石像','提高石化概率、持续时间和范围让魔眼有窗口；大师额外暗抗削弱也能帮助巴风特。'],
      ['medusa','触手箭',[1,2,5],'巨箭','以额外投射物、装填和弹仓维持直射，巨箭追加物伤。'],
      ['medusa','石像狩猎',[1],null,'实际石化结束后结算追加固定伤害；仅被冰冻不会触发这一条。'],
      ['kraken','死亡之柱',[2],null,'冻结目标承伤增加，在石化尚未覆盖时也有输出窗口。'],
    ],
  });

  add({
    id:'original-fox-starfall', name:'狐火引星', element:'神圣', formation:'黑白阵型',
    summary:'九尾以狐火维持战场上的神圣命中。勇气使徒的神圣之星与九尾的吸吮精气分别借友方神圣伤害追加开创之星、魂灵法球；两种被动各有触发概率与冷却。',
    members:{
      ninetailed:target('狐火 魂灵法球 神圣之尾 吸吮精气 驱魔符咒 神圣之狐','大魔法师戒指 大魔法师项链 黄金盾牌',
        '先投资狐火的持续时间、球数上限，再拿魂灵法球。神圣符咒削首个目标的神圣抗性，充满精气让回来的法球补盾回血；双戒与黄金盾牌集中到九尾。'),
      brave:target('开创之星 神圣之星 歼灭闪光 闪光引导者 歼灭之势 压倒性的力量','水晶剑 魔力石 剑术教科书',
        '勇气这次担任追击手。开创之星解锁神圣之星，选星落减神圣抗性，再学歼灭闪光支持神圣输出。主动位已满，控场交给美杜莎。'),
      medusa:target('曾神圣的存在 石之诅咒 石像狩猎 触手箭 石化魔眼 诅咒之眼','锁链剑 魔法盾牌 黄金项链',
        '曾神圣的存在让友军物伤附加神圣伤害，触手箭也能加入追击循环。石化控场，锁链剑用投射物补减抗；勇气还没有入队也可以先练。'),
      chimera:target('狮心圣剑 暗黑飞斧 联合之力 湿地之力 电流剑 混沌宝珠','剑术教科书 符文盾牌 魔法理解',
        '狮心圣剑从开场就有神圣命中；暗黑飞斧走灵魂钩锁补治疗。用魔法理解给自己和随机队友积盾，让勇气保留两个输出主动。'),
      'dark-pegasus':target('羽之盾 轻型羽毛 黑之障 钢铁之羽 漆黑之羽 千羽','古代之书 钢铁盾牌 水晶戒指',
        '羽之盾升神圣之盾，旋转命中能多给神圣被动一次触发机会。先用黑之障扛伤，再把重复施放的羽毛技能转为追击来源。'),
    },
    refs:[source('九尾狐 · 狐火与大师','九尾の狐','#AS5'),
      source('九尾狐 · 神圣命中触发魂灵法球','九尾の狐','#PS4'),
      source('勇气使徒 · 神圣命中触发开创之星','堕落した勇気の使徒','#PS5')],
    opening:'有动员令时优先带勇气，从狐火和开创之星开始。若勇气暂时无法招募，先以奇美拉的圣剑、美杜莎的物伤附圣支援九尾，把第三个主动位留给魂灵法球。',
    turningPoint:'面对单个首领先用神圣符咒瞄准同一目标削抗，再让狐火与星落接手。出手多但常倒人时先升充满精气与灵魂钩锁；追击技能尚未解锁时，先给九尾法强，别分散给五人。',
    picks:[
      {id:'floria-nonammo',hero:'ninetailed',skill:'狐火',when:'主选 · 已经拿到狐火或开创之星。',why:'直接提高非弹仓技能威力，狐火和开创之星都吃得到；不要求把神圣转成其他属性。'},
      {id:'marielle-nonammo',hero:'brave',skill:'开创之星',when:'同槽备选 · 没有弗洛尼亚，或主动召火、落星间隔过长。',why:'缩短非弹仓技能剩余冷却，改善主动施放频率。神圣之星自身的触发仍受其被动冷却约束。'},
      {id:'marielle-protection',when:'生存补位 · 魂灵法球还没升充满精气，开场掉血快。',why:'用开场水泡承受攻击，等法球回程；后续由充满精气和钩锁接续恢复。'},
    ],
    guides:[
      ['ninetailed','狐火',[1,4,5],'幻想火花','延长驻场时间并提高数量上限，选择移动时造成范围火伤的大师辅助清杂；狐火本身仍有神圣伤害。'],
      ['ninetailed','驱魔符咒',[1,2,3],'神圣符咒','选装填、弹跳与额外投射物。瞄准首领，让神圣符咒对首个目标的神圣减抗叠起来。'],
      ['ninetailed','魂灵法球',[1,2,5],'充满精气','提高弹量、射速和装填，争取更多回程。法球经过的敌人越多，回程提供的全队护盾与回复越多。'],
      ['ninetailed','吸吮精气',[1],null,'提高触发概率并缩短被动冷却，让队友的神圣命中更易带出法球。'],
      ['ninetailed','神圣之尾',[2],null,'狐火给全队逐步叠法强，同时支援九尾与持有法强技能的队员。'],
      ['brave','神圣之星',[3],null,'开创之星命中后反复削神圣抗性。'],
    ],
  });

  add({
    id:'original-glacial-dynamo', name:'冰河电球', element:'雷电', formation:'元素阵型',
    summary:'泰坦同时拿闪电法球和闪电波。法球接触敌人时，蓄电球触发闪电波；克拉肯的浸湿降低冰、雷双抗，让冰河法球的两种伤害都受益。',
    members:{
      titan:target('闪电法球 闪电波 蓄电球 闪电箭 闪电剑 闪电线','大魔法师戒指 大魔法师项链 水晶项链',
        '蓄电球选生成闪电波后缩短法球冷却。手动把法球送进敌群密集处，群体接触比空放更能接续闪电波；本队不占用主动格学习落雷。'),
      kraken:target('波涛宝珠 死亡之柱 海啸 水箭 激流 大海之主','锁链剑 魔法理解 古代之书',
        '水箭和海啸铺浸湿，波涛宝珠开启死亡之柱以冰冻延缓敌人穿过法球。缺治疗先拿海啸的再生波浪；快射水箭适合持锁链剑。'),
      peace:target('银河斩 破灭星轨 破灭引渡者 虚空之星 破灭之星 黑洞','水晶盾牌 剑术教科书 血石盾牌',
        '银河斩配破灭星轨，队友的雷伤有机会追加银河斩。破灭引渡者选附加冰伤；虚空之星留给高密度波次，避免黑洞拉近敌人时缺少控场。'),
      cerberus:target('炮击 爆破狂 冲击波 盾牌精通 地狱钢弹 三首','水晶剑 魔法盾牌 符文盾牌',
        '炮击升雷霆轰击，与泰坦共用浸湿减抗。用爆破狂的全队范围威力强化电球、波和炮击，冲击波负责推回冲线目标。'),
      'dark-pegasus':target('黑之障 钢铁之羽 轻型羽毛 羽之盾 漆黑之羽 千羽','魔法理解 血石项链 钢铁盾牌',
        '钢铁之羽选落雷之羽，利用雷伤与短暂硬直。黑之障先保命，羽之盾选再生之盾提高自身续航。钢铁盾牌支援克拉肯与天马的护盾装。'),
    },
    refs:[source('泰坦 · 闪电法球与冰河大师','タイタン','#AS4'),
      source('泰坦 · 蓄电球触发闪电波','タイタン','#PS5'),
      source('克拉肯 · 浸湿与冰冻','クラケン','#AS1')],
    opening:'先拿闪电法球或闪电波，给另一项留好主动格；波与球都有后再投蓄电球。克拉肯仅用水箭即可先铺浸湿，早期不用等她补齐三个技能。',
    turningPoint:'守线吃紧时先出冰河法球和再生波浪；能稳定定住敌群后，集中法强与范围给泰坦。若已锁入落雷或连锁闪电而挤占目标主动格，应换看落雷路线。',
    picks:[
      {id:'marielle-nonammo',hero:'titan',skill:'闪电法球',when:'主选 · 已有闪电法球，正等蓄电球成形。',why:'法球使用非弹仓槽。补冰伤并周期缩短其剩余冷却，让更多法球能进入敌群。'},
      {id:'irea-ammo',hero:'titan',skill:'闪电波',when:'第二槽 · 已取得闪电波或仍靠闪电箭输出。',why:'闪电波与初始箭属于弹仓技能，补雷伤并有机会充电；与非弹仓的法球分别受益。'},
      {id:'floria-protection',hero:'kraken',skill:'海啸',when:'生存补位 · 再生波浪已经解锁，战线仍被持续消耗。',why:'提高治疗量，利用再生波浪回复把战线留在电球的覆盖范围内。'},
    ],
    guides:[
      ['titan','闪电法球',[1,2,4],'冰河法球','用两条额外投射与大小、范围提升接触率，大师增加冰伤与暴风雪。'],
      ['titan','闪电波',[1,4,5],'内爆','以范围、僵直和装填覆盖前线，内爆可击退敌人。面对已密集的敌群，瞄准其后侧再送下一批球。'],
      ['titan','闪电箭',[1,2,5],'交叉闪电','先保弹仓和穿透，分裂强化补充尚未取得球、波组合时的基础清场。'],
      ['titan','蓄电球',[3],null,'生成闪电波时回收法球剩余冷却，核心是球能接触敌人。'],
      ['cerberus','爆破狂',[1],null,'范围技能威力适用于泰坦的球、波，以及三头犬的炮击。'],
    ],
  });
  const progression={
    'original-feather-mine':{id:'tania-infernal-heat',hero:'dark-pegasus',skill:'羽毛陷阱',mastery:'羽爆',when:'先拿塔尼亚攻击祝福，陷阱已经转为羽爆。',why:'减火抗会覆盖整个爆炸区，也让同一区域内队友的火伤受益。'},
    'original-statue-breaker':{id:'marielle-reviving-wave',hero:'medusa',skill:'石化魔眼',when:'用穆里尔加护挡第一轮时，水珠消耗后常要等下一次控制。',why:'水珠消耗能推动冷却中的魔眼和队友技能，更容易接上第二轮石化。'},
    'original-fox-starfall':{id:'marielle-wave-shield',hero:'ninetailed',skill:'魂灵法球',when:'已拿到穆里尔加护，水珠破掉后仍常在法球回程前倒下。',why:'用水珠消耗后的短暂无敌撑过下一次攻击，等回程治疗接手。'},
    'original-glacial-dynamo':{id:'irea-lightning-brand',hero:'titan',skill:'闪电波',when:'伊利亚弹仓已就位，电球以外的主要输出也来自雷伤。',why:'降雷抗可同时放大初始箭和闪电波的雷伤，保留非弹仓栏给冰河法球。'}
  };
  for (const [id,pick] of Object.entries(progression)) window.DS_GOD_ROUTES[id].picks.push(pick);
})();
