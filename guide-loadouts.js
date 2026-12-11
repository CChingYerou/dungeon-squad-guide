/* Additional picks for slots left open by a route. Lists contain skill names
   from the B402 catalog; the reasons and branch choices are editorial. */
(() => {
  'use strict';

  // These kits recur when the member has the same job and the same two actives.
  const courage = '世界主宰 勇气与傲慢 压倒性的力量';
  const serpent = '腐化恶灵 过度成长';
  const acidPeace = '群星 太空碎片 黑洞';
  const criticalMedusa = '诅咒之眼 堕落之血';
  const hunger = '贪婪法球 贪婪之力';
  const assaultSupport = {
    brave:courage, stheno:'瘟疫术师', hellhound:'群体狩猎', peace:acidPeace,
  };
  const additions = {
    'inferno-battery':{
      cerberus:'三首', hellhound:'火花洗礼 群体狩猎 火山之心', diablo:'支配 灵魂屏障',
      chimera:'电流剑 联合之力 融合体', kraken:'强化触手 激流 大海之主',
    },
    'storm-tide':{
      titan:'超电流 闪电剑', kraken:'触手之种 激流 大海之主', chimera:'熔岩飞斧 联合之力 混沌宝珠',
      medusa:'石化魔眼 诅咒之眼 曾神圣的存在', hellhound:'地狱火疾跑 群体狩猎 着火的猎物',
    },
    'plague-choir':{
      stheno:'瘟疫术师 死后世界', diablo:'恐惧领域 恐怖扩散 灵魂屏障',
      chimera:'酸性荆棘 混沌宝珠 联合之力', medusa:'石像狩猎 堕落之血 诅咒之眼',
      hellhound:'火花洗礼 群体狩猎 地狱猎人 熔岩之爪',
    },
    'venom-mist':{
      medusa:'石之诅咒 石像狩猎 触手根源', jormungand:serpent, brave:courage,
      chimera:'酸性荆棘 混沌宝珠 融合体', hellhound:'熔岩法球 群体狩猎 熔岩之爪',
    },
    'hound-rush':{
      hellhound:'猎犬的哭嚎 群体狩猎', diablo:'末日 支配 灵魂屏障', brave:courage,
      joy:'欢乐之主 羞怯弱点 快乐使者', abundance:'渴望迷雾 饥饿狩猎 无尽贪婪',
    },
    'world-serpent':{
      jormungand:serpent, medusa:'石之诅咒 石像狩猎 诅咒之眼', brave:courage,
      joy:'高潮波动 欢乐高潮 快乐使者', abundance:'贪婪法球 贪婪之力 无尽贪婪',
    },
    'nightmare-domain':{
      diablo:'黑暗宝珠 黑暗深渊 灵魂屏障', medusa:'石之诅咒 堕落之血 石像狩猎 诅咒之眼',
      stheno:'暗黑低语 破灭征兆 瘟疫术师', brave:courage, abundance:'渴望迷雾 饥饿狩猎 无尽贪婪',
    },
    'black-feathers':{diablo:'灵魂屏障'},
    'frost-curse':{medusa:'触手波浪', chimera:'电流剑 混沌宝珠 联合之力'},
    'blood-ray':{
      beholder:'破灭凝视 消亡前兆', abundance:'无尽贪婪 无情管理员',
      cerberus:'爆破弹 爆破狂 轻型炮', jormungand:'过度成长', hellhound:'火花洗礼 群体狩猎 熔岩之爪',
    },
    'stheno-blood-assault':{...assaultSupport, baphomet:'凄冷灵魂'},
    'foxfire-assault':{...assaultSupport, ninetailed:'雷霆符咒 鬼怪符咒'},
    'titan-orb-assault':{...assaultSupport, titan:'闪电线'},
    'kraken-river-assault':{...assaultSupport, kraken:'海啸 激流 大海之主'},
    'hound-frost-assault':{...assaultSupport, hellhound:'地狱猎人', medusa:criticalMedusa},
    'baphomet-hunger-assault':assaultSupport,
    'pegasus-shield-assault':{...assaultSupport, 'dark-pegasus':'水龙卷 轻型羽毛'},
    'jorm-abundance-assault':{
      ...assaultSupport, jormungand:serpent, abundance:hunger, medusa:criticalMedusa,
    },
    'beholder-critical-assault':assaultSupport,
    'chimera-hook-assault':{...assaultSupport, chimera:'酸性荆棘 联合之力', medusa:criticalMedusa},
    'cerberus-abundance-assault':{
      ...assaultSupport, cerberus:'地狱荆棘 地狱典狱长 轻型炮', beholder:'微粒子分离', abundance:hunger,
    },
    'diablo-acid-assault':{...assaultSupport, diablo:'黑暗宝珠 黑暗深渊'},
    'medusa-hunger-assault':{...assaultSupport, medusa:'石之诅咒 石像狩猎', abundance:hunger},
    'fox-joy-farm':{joy:'快乐使者'},
  };

  // Entries are explanations for the new slot, optional passive trait (one-based
  // B402 sheet order), and optional active mastery. All original picks take precedence.
  const picks = {
    '三首':['让炮手的一次触发延续到后续攻击，手动瞄准同一群敌人时能打出更多炮火。',2],
    '地狱荆棘':['让冲击波打断的敌人留在荆棘区，同时解锁地狱典狱长给丰饶与旁观者增加生命。',0,'冰霜荆棘'],
    '地狱典狱长':['荆棘解锁此被动。提高全队生命上限，也能配合旁观者的吸血光线。',1],
    '轻型炮':['队友也吃到装填加速；三头犬和丰饶的弹仓技能可更快接续，维持物理命中。',3],
    '爆破弹':['配轻型炮持续扫射，让队友的微粒子分离与收获之镰获得更多物理命中机会。',0,'冲击弹'],
    '爆破狂':['炮击已解锁此被动，选全队范围威力，同时照顾炮击和爆破弹。',1],
    '超电流':['闪电箭与连锁闪电命中后都能追加雷伤，适合克拉肯铺好浸湿后的连续攻击。',2],
    '闪电剑':['队友受击时也有机会反击雷伤，为雷霆召唤提供额外触发来源。',3],
    '闪电线':['落雷和连锁闪电都未占本路线主动位，把第三被动用于连线保命，维持泰坦法球输出。',2],
    '腐化恶灵':['掠食解锁此被动。美杜莎与耶梦的酸伤可追发酸性孢子，利用聚怪后的密集命中。',1],
    '过度成长':['击杀积累的成长能增加威力与最大生命，延长持续时间有助于保住上一波的层数。',3],
    '支配':['末日持续命中可叠减全抗，给随后落在同一区域的火焰与队友攻击铺路。',3],
    '灵魂屏障':['灵魂爆炸时给全队屏障，主攻和辅助都能多承受一次集火。',2],
    '恐惧领域':['用恐惧控制病区附近的敌人，搭配恐怖扩散在领域内削暗抗。',0,'噩梦'],
    '恐怖扩散':['敌人在领域内降低暗抗，斯泰诺的疫病与低语都能趁这段时间输出。',2],
    '末日':['猎犬在怪群中疾跑时铺末日，可开启支配并通过持续命中帮全队削抗。',0,'开天辟地'],
    '黑暗宝珠':['用宝珠接上恐惧领域，并解锁黑暗深渊。带左右开弓时先拿领域，再学宝珠开被动。'],
    '黑暗深渊':['黑暗宝珠解锁被动后，直接提高队伍暗伤，配合噩梦与斯泰诺的持续暗伤。',1],
    '海啸':['用海啸扩大浸湿覆盖，把敌人控在快乐之江的攻击范围里。',0,'死海'],
    '触手之种':['触手强击升到闪电强击后，友军物伤可以引出额外的雷击；扩大范围还能补浸湿。',3],
    '激流':['海啸开启激流，选水柱弹跳可让水箭碰到更多敌人、扩大浸湿覆盖。',2],
    '强化触手':['强化触手之江的持续命中，敌人被水箭或海啸浸湿后更容易吃满这段伤害。',2],
    '大海之主':['水箭和海啸已能持续施加浸湿，利用每层浸湿增加此被动的效果。',2],
    '石化魔眼':['石之诅咒之外再留一个可手动对准前排的石化，给落雷争取第二次集火窗口。',0,'天罚'],
    '石之诅咒':['把石化落在猛毒雾覆盖的目标上，同时解锁石像狩猎，让队友利用定身时间集火。'],
    '触手波浪':['走寒冰渗透为巴风特和克拉肯补冰伤。若带左右开弓，保留石化魔眼为第二主动。',0,'寒冰渗透'],
    '诅咒之眼':['美杜莎命中后提高目标受到暴击的概率，其他队友集火相同目标也能受益。',3],
    '曾神圣的存在':['用受击后降低攻击者威力的强化保护后排，减轻两轮落雷之间的治疗压力。',1],
    '石像狩猎':['集中攻击石化中的敌人，石化结束时把这段输出的一部分追加为固定伤害。',1],
    '堕落之血':['猛毒雾已经入选，提高雾与猛毒的威力可持续消耗被控制的敌群。',1],
    '触手根源':['让初始触手箭弹跳，掠食把敌人拉近时，一轮射击就能给更多目标施毒。',1],
    '瘟疫术师':['初始黑死病一直在场，提高它的伤害加速，持续输出能与低语、群体伤害强化并行。',2],
    '死后世界':['死亡与腐败已经入选。让区域内半血以下的敌人额外承伤，加快全队收尾。',2],
    '暗黑低语':['低语为恐惧领域补持续暗伤，也能解锁破灭征兆。带左右开弓时按本路线先拿乌鸦群。'],
    '破灭征兆':['友军的持续伤害也能触发破灭，美杜莎的毒与迪亚波罗的领域都能提供机会。'],
    '酸性荆棘':['用酸性荆棘持续命中，配合湿地之力叠减酸、暗抗。敌人聚在一起时可用弹性荆棘覆盖多个目标。',0,'弹性荆棘'],
    '电流剑':['再补一组弹仓弹跳，让锁链剑和沙漠之力在怪群中持续生效。',0,'麻痹冲击'],
    '熔岩飞斧':['选电光飞旋增加雷属性命中，与已有的电流剑一起触发泰坦的雷霆召唤。',0,'电光飞旋'],
    '联合之力':['按全队主动技能已有的基础属性强化对应威力；五人到齐后也可选择增加奇美拉生命。'],
    '混沌宝珠':['奇美拉与队友用多种属性命中同一目标后触发宝珠，选降低目标全抗可支援主攻。',3],
    '融合体':['奇美拉会穿满三件装备，可把装备件数转为法强，给队伍辅助之外再补飞斧伤害。',2],
    '火花洗礼':['哭嚎之间铺一轮范围火伤，兼顾清杂与火属性队友的触发。',0,'火花庆典'],
    '群体狩猎':['哭嚎开启此被动。队友跟打猎犬命中的目标时可压低全抗，转火精英时优先集火。',1],
    '火山之心':['三名地狱成员让火系技能集中。开战时可给持有至少三项火系伤害技能的成员一次复活。',3],
    '着火的猎物':['地狱火疾跑解锁被动，提高追击触发率，弥补猎犬施放哭嚎时的输出间隔。',1],
    '地狱火疾跑':['选暴风疾跑补雷伤，与泰坦雷霆召唤衔接；额外冲刺还能打到已浸湿的敌群。',0,'暴风疾跑'],
    '猎犬的哭嚎':['让主攻猎犬也能给队友加速与回复，群体狩猎再给疾跑命中的目标削抗。',0,'疮口之舔'],
    '地狱猎人':['猎犬自身提供地狱之力，可把层数转为技能加速以维持哭嚎。',1],
    '熔岩之爪':['把友军已有的物理命中接进猎犬的附加火伤，使火爪之外也有火伤来源。',1],
    '熔岩法球':['选猛毒法球加入酸伤支援，配合奇美拉的湿地之力与耶梦加得削抗。',0,'猛毒法球'],
    '世界主宰':['威压解锁这项被动；加强威压的控制，让持续伤害或集中火力有时间打完。'],
    '勇气与傲慢':['傲慢姿态开启被动。强化勇气层数的屏障收益，同时让傲慢层数提高暴击率。',3],
    '压倒性的力量':['两项保护主动已经占位，保留初始歼灭之势，并延长这项被动的叠层来补勇气自身输出。',2],
    '欢乐之主':['色欲之息接浴火高潮后，用伤害加速缩短持续火伤的结算间隔，为猎犬提供命中。',2],
    '羞怯弱点':['欢欣已能通过快乐共鸣积累快乐，友军高潮时给行动加速，让猎犬缩短出手间隔。',2],
    '快乐使者':['用快乐共鸣解锁转伤，按主攻所需属性调整物理与雷电伤害。'],
    '高潮波动':['让范围内多个敌人累积快乐，再由欢乐高潮的命中帮掠食和丰饶降低物抗。'],
    '欢乐高潮':['高潮波动已经入选，选持续削减物抗与雷抗的强化，给掠食爆发和饥饿让出输出窗口。',3],
    '渴望迷雾':['在贪婪之箭上叠加迷雾的饥饿，消耗精英生命；并为饥饿狩猎提供前置。'],
    '饥饿狩猎':['渴望迷雾解锁被动，选饥饿伤害加速，让箭和迷雾叠起的层数更快结算。',2],
    '无尽贪婪':['贪婪之箭能持续命中同一目标，物理命中减物抗的强化可让丰饶和物理队友共同受益。',3],
    '贪婪法球':['给饥饿之外增加弹仓物伤，同时开启贪婪之力，方便全队一起打物理伤害。',0,'爆发的贪欲'],
    '贪婪之力':['已有贪婪法球，随全队物理技能数量提高物伤，可同时支援首发和饥饿副攻。',3],
    '无情管理员':['收获之镰已选入，选镰刀威力，使友军物理命中触发的镰击也有输出。',3],
    '破灭凝视':['叠加凝视后打开消亡前兆，队友能利用物理穿抗集火，帮助触发分解光线。',0,'溶解烙印'],
    '消亡前兆':['凝视解锁此被动，给整队提供物理穿抗，集中强化丰饶、三头犬与主攻光线。'],
    '微粒子分离':['三头犬和丰饶持续造成物伤，能触发分解光线；选提高概率、缩短冷却来增加追击。',1],
    '凄冷灵魂':['已有灵魂风暴。让冰、暗伤互相追加，再交给和平的转酸强化接上主输出。',2],
    '群星':['用第三主动解锁太空碎片，让斯泰诺的暗伤能跟队友共用酸伤增益。'],
    '太空碎片':['选择群星解锁的转伤强化，把全队暗伤转成酸伤；已有的血之低语仍保留其物理部分。',3],
    '黑洞':['虚空之星解锁黑洞，用牵引留住目标，也可给全队同时阵亡时留一次复起机会。',3],
    '雷霆符咒':['狐火走闪电火焰时用雷符继续补雷伤，解锁鬼怪符咒为反复施放的雷符增伤。'],
    '鬼怪符咒':['已有雷霆符咒，持续投符叠加队伍雷伤，为闪电火焰放大雷伤部分。',2],
    '水龙卷':['在羽之盾和两轮漆黑之羽之间控住靠近的敌人，延长敌人停留在旋转羽盾里的时间。',0,'极寒之雪'],
    '轻型羽毛':['以羽之盾为主攻，选把旋转速度和额外投掷物转成羽盾威力的强化。',2],
  };

  const routePicks = {
    'inferno-battery':{'融合体':['火队把锁链剑等三件装备给奇美拉，按装备数提升攻击，支援频繁使用的物理与火系飞斧。',1]},
    'plague-choir':{
      '瘟疫术师':['按目标疫病层数削暗抗，让斯泰诺和迪亚波罗同时受益。',1],
      '火花洗礼':['选血之洗礼，在毒雾和腐败重叠的区域连续轰击，命中时让承担治疗的猎犬自己回血。',0,'血之洗礼'],
    },
    'world-serpent':{
      '腐化恶灵':['选友军物伤触发掠食，丰饶与欢欣的连续物理命中能帮耶梦反复拉怪。',3],
      '快乐使者':['以掠食和饥饿为主攻，选雷转物并提高物伤，放大队伍的主属性。',2],
    },
    'jorm-abundance-assault':{'腐化恶灵':['丰饶负责持续出箭，选友军物伤追发掠食，耶梦能腾出时间补酸性地带。',3]},
    'hound-rush':{'快乐使者':['疾跑需要保留全队火伤，选雷转物强化。丰饶的物理输出也能得到加成。',2]},
    'fox-joy-farm':{'快乐使者':['九尾与泰坦持续提供雷伤，选物转雷，并让泰坦的落雷吃到全队雷伤增益。',1]},
    'frost-curse':{'电流剑':['暗黑飞斧已负责治疗。第三主动可走黑色闪电，利用湿地之力和凄冷灵魂的暗伤加成。',0,'黑色闪电']},
    'blood-ray':{
      '火花洗礼':['选血之洗礼，让多次轰击附加物伤，给微粒子分离增加触发机会；哭嚎继续负责队伍治疗。',0,'血之洗礼'],
      '熔岩之爪':['此队以物伤为主，选火伤命中削物抗。猎犬自己就能触发，旁观者与丰饶随后集火。',3],
    },
    'nightmare-domain':{
      '破灭征兆':['低语开启破灭征兆后，队友的持续伤害也有机会触发破灭。带左右开弓时仍由领域与疫病负责主要命中。'],
      '石像狩猎':['石之诅咒解锁对行动受限目标的增伤。带左右开弓而第三主动停用时，用猛毒雾配合队友，别指望第三格主动施放石化。'],
      '饥饿狩猎':['第三格迷雾提供前置；即使带左右开弓只能发射初始贪婪之箭，箭造成的饥饿仍可获益。',2],
    },
    'diablo-acid-assault':{
      '黑暗宝珠':['让黑暗宝珠走酸流，领域之外再补一组酸伤弹仓，接入毒蛇祝福。',0,'酸流'],
      '黑暗深渊':['选宝珠牵引并强化连续触碰，让敌人停在噩梦区内；这条路线主要利用和平的转酸。',3],
    },
  };

  const wikiByHero = new Map(window.DS_HEROES.map(hero => [hero.id, hero.sources[0]]));
  function complete(route, id, listedSkills) {
    const selected = [...new Map(listedSkills.map(skill => [skill.name, skill])).values()];
    const names = additions[route.id]?.[id]?.split(' ') || [];
    const catalog = window.DS_RUN.catalog(id);
    for (const name of names) {
      if (selected.some(skill => skill.name === name)) continue;
      const skill = catalog.find(entry => entry.name === name);
      if (!skill || selected.filter(entry => entry.kind === skill.kind).length >= 3) continue;
      if (skill.requires?.length && !skill.requires.some(req => selected.some(entry => entry.name === req))) continue;
      const [supplement, trait, mastery] = routePicks[route.id]?.[name] || picks[name];
      selected.push({...skill, supplement, mechanicSource:wikiByHero.get(id),
        supplementTrait:trait ? skill.traits[trait-1] : undefined, supplementMastery:mastery});
    }
    // Starting skill, first recruited active, then third active: the order also
    // identifies the active which Ambidexterity disables on its two archive routes.
    return [...selected.filter(s => s.initial), ...selected.filter(s => s.kind === 'active' && !s.initial),
      ...selected.filter(s => s.kind === 'passive')];
  }
  window.GuideLoadouts = {complete};
})();
