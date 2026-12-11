/* Recommendations use B402 Simplified Chinese names. Each route carries its source version. */
(() => {
  'use strict';
  const targets = window.DS_TARGETS = {};
  const words = text => text ? text.split(' ') : [];
  const target = (skills, gear, reason) => ({skills:words(skills), gear:words(gear), reason});
  const source = (name, url) => ({name, url});
  const book = 'https://docs.google.com/spreadsheets/d/1FOUXYy969Xsy4UCMm_Ft9LHqSeEPonLEi8N81JsEvhw/edit#gid=';
  const sheet = (name, gid) => source('B402 配队表 · ' + name, book + gid);
  const toolPost = source('巴哈 · Matthew_GG 的配队工具', 'https://forum.gamer.com.tw/C.php?bsn=76118&snA=665');
  const foxPost = source('巴哈 · B402 九尾泰坦自动周回', 'https://forum.gamer.com.tw/Co.php?bsn=76118&sn=1409');
  const krPost = source('치킨홀릭 · B402 剧毒酸性队', 'https://gall.dcinside.com/mgallery/board/view/?id=dungeonmaker&no=65310');

  function add(id, name, element, version, formation, summary, members, sources) {
    const team = Object.keys(members);
    const notes = Object.fromEntries(team.map(hero => [hero, members[hero].reason]));
    targets[id] = members;
    window.DS_BUILDS.push({id, name, element, version, formation, summary, team, lead:team[0], notes, sources});
  }

  // Each of these four sheets shows three active skills, three passives and three item icons per member.
  const jormSheet = sheet('耶梦加得 T16 / T20', '1252196860');
  add('jorm-acid-t16', '影蛇与引力星', '酸性', 'B402 配队表 · T16', '元素阵型',
    '先让和平使徒学会引力星聚怪，再给耶梦加得升影蛇与酸性地带。原表以蛇食开局，欢欣未到时可用九尾的酸性符咒和魂灵法球过渡。', {
      jormungand:target('影蛇 酸性地带 酸性孢子 戏蛇人 腐蚀光环 过度成长','引力之星 大魔法师项链 水晶盾牌','影蛇选电性蛟蛇，酸性地带选燃烧苦痛。腐蚀光环用叠层削抗，三件装备优先范围与酸性威力。'),
      peace:target('虚空之星 破灭之枪 破灭之星 行星破坏者 破灭引渡者 黑洞','水晶剑 黄金项链 剑术教科书','虚空之星先走引力星，破灭之枪走冰封光线。破灭引渡者给酸、雷两系补伤害。'),
      hellhound:target('猎犬的哭嚎 地狱火疾跑 地狱火爪 群体狩猎 着火的猎物 地狱猎人','黄金项链 符文盾牌 魔力石','哭嚎选疮口之舔，疾跑选霜花疾跑。群体狩猎选降低敌人所有抗性的特性。'),
      joy:target('快乐共鸣 生气榨取 快乐之手 羞怯弱点 受控高潮 快乐使者','魔法盾牌 魔法理解 钢铁盾牌','快乐共鸣选共鸣屏障，生气榨取选屈服高潮。快乐使者负责把全队物理伤害转为雷电。'),
      kraken:target('波涛宝珠 海啸 水箭 死亡之柱 激流 大海之主','水晶戒指 魔力石 符文盾牌','水箭走水之楔，海啸走死海铺浸湿。波涛宝珠走嗜血宝珠，再拿死亡之柱。'),
    }, [jormSheet, toolPost]);
  add('jorm-spore-t20', '腐败孢子与沼泽', '酸性', 'B402 配队表 · T20', '元素阵型',
    '以弹性孢子配合酸性范围伤害。奇美拉减酸抗，巴风特以诅咒再减抗，三头犬提高全队范围技能威力。', {
      jormungand:target('酸性地带 掠食 酸性孢子 过度成长 腐蚀光环 腐化恶灵','引力之星 水晶盾牌 血之剑','孢子选腐败物质，酸性地带选沼泽地带。掠食走魅惑入口。原表用血之剑保命，站稳后可换大剑。'),
      peace:target('银河斩 虚空之星 破灭之星 破灭引渡者 破灭星轨 黑洞','水晶盾牌 剑术教科书 血之剑','银河斩走银河磁场，虚空之星走虚无长河，破灭引渡者给队伍补酸伤。血之剑也可按生存压力替换。'),
      chimera:target('暗黑飞斧 熔岩飞斧 狮心圣剑 联合之力 湿地之力 融合体','魔法理解 古代之书 锁链剑','暗黑飞斧走灵魂钩锁补恢复，熔岩飞斧选嗜血战斧。湿地之力取酸、暗命中减抗。'),
      baphomet:target('灵魂风暴 死亡之镰 诅咒之势 苦痛的诅咒 凄冷灵魂 消亡的意识','水晶剑 黄金项链 符文盾牌','灵魂风暴走饥饿灵感，死亡之镰走腐败之镰。苦痛的诅咒负责压低所有抗性。'),
      cerberus:target('冲击波 地狱荆棘 地狱钢弹 盾牌精通 爆破狂 地狱典狱长','魔法盾牌 血石项链 钢铁盾牌','冲击波走大地震动，荆棘走冰霜荆棘。爆破狂取范围技能威力，典狱长取全队生命。'),
    }, [jormSheet, toolPost]);
  add('stheno-plague-t20','血之低语与三眼乌鸦','黑暗','B402 配队表 · T16 / T20','包围阵型',
    '围绕暗黑低语的持续伤害配队。迪亚波罗提供暗抗穿透，美杜莎负责石化，奇美拉用灵魂钩锁兼任恢复。原表列出忍耐咒文。', {
      stheno:target('暗黑低语 破灭乌鸦群 黑死病 破灭征兆 慢性死亡 瘟疫术师','大魔法师戒指 恶魔之眼 黄金盾牌','暗黑低语走血之低语，乌鸦群走三眼乌鸦，黑死病走传染病。破灭征兆选低语伤害加速。'),
      diablo:target('黑暗宝珠 恐惧领域 恐怖火苗 黑暗深渊 灵魂屏障 恐怖扩散','水晶盾牌 引力之星 大魔法师戒指','黑暗宝珠走极寒黑暗，领域走噩梦。黑暗深渊取暗伤穿透，火焰伤害会随之降低。'),
      medusa:target('石之诅咒 石化魔眼 触手箭 曾神圣的存在 石像狩猎 诅咒之眼','锁链剑 黄金盾牌 水晶盾牌','石之诅咒选黑色石像，石化魔眼选天罚。石像狩猎取石化结束时追加固定伤害。'),
      beholder:target('穿透视线 破灭凝视 粉碎之箭 狂气信奉者 视觉共同体 消亡前兆','魔法理解 魔法盾牌 古代之书','穿透视线走刺激视线，凝视走溶解烙印。视觉共同体取全队暴击伤害。'),
      chimera:target('暗黑飞斧 酸性荆棘 狮心圣剑 联合之力 混沌宝珠 湿地之力','符文剑 双刃剑 魔法理解','灵魂钩锁补恢复，酸性荆棘走弹性荆棘。湿地之力给带酸、暗技能的队友增加技能加速。'),
    }, [sheet('斯泰诺 T16 / T20','1734350483'), toolPost]);
  add('chimera-chaos-t20','混沌宝珠与丰饶','物理','B402 配队表 · T20','包围阵型',
    '前期先补齐奇美拉的三个主动技能并开启混沌宝珠。原表建议传奇村民开局，后续丰饶铺物理减抗，泰坦与三头犬支援。', {
      chimera:target('暗黑飞斧 熔岩飞斧 狮心圣剑 混沌宝珠 联合之力 融合体','大剑 大魔法师戒指 血石戒指','狮心圣剑选冰霜利刃，暗黑飞斧选灵魂钩锁，熔岩飞斧选电光飞旋。混沌宝珠取四种属性触发、提高威力。'),
      abundance:target('贪婪法球 堕落的丰饶 贪婪之箭 无尽贪婪 丰饶的支配 贪婪之力','血石项链 魔法盾牌 钢铁盾牌','贪婪法球走爆发的贪欲，堕落的丰饶走再起之风。无尽贪婪选择物理命中减物抗。'),
      titan:target('落雷 闪电波 闪电箭 雷霆召唤 闪电剑 闪电线','大魔法师戒指 水晶戒指 剑术教科书','落雷用落雷火花，闪电波用内爆。雷霆召唤走落雷减雷抗，闪电线负责分摊承伤。'),
      cerberus:target('冲击波 地狱荆棘 地狱钢弹 爆破狂 盾牌精通 地狱典狱长','古代之书 魔法理解 锁链剑','大地震动配冰霜荆棘控场。爆破狂取按范围技能数量缩短全队冷却的特性。'),
      baphomet:target('死亡之镰 灵魂驱逐 诅咒之势 苦痛的诅咒 消亡的意识 灵魂法球','水晶剑 黄金项链 符文盾牌','死亡之镰走腐败之镰，灵魂驱逐走黑暗驱逐。苦痛的诅咒削抗，灵魂法球取维持灵魂层数。'),
    }, [sheet('奇美拉 T20','743312186'), toolPost]);

  const medusaT20 = {
    medusa:target('猛毒雾 触手箭 触手根源 堕落之血 石化魔眼 石像狩猎','大魔法师戒指 大魔法师项链 恶魔之眼','早期先把触手箭升成黑色触手，取得触手根源的弹跳。猛毒雾选易燃迷雾，手动瞄准成群目标，石化魔眼走天罚。'),
    brave:target('世界的威压 傲慢姿态 歼灭之势 压倒性的力量 世界主宰 勇气与傲慢','魔法理解 剑术教科书 古代之书','原帖用动员令带勇气开局。歼灭之痕配合弹仓装备，世界压缩负责控场与减抗，傲慢姿态走信心十足。'),
    hellhound:target('猎犬的哭嚎 火花洗礼 地狱火爪 熔岩之爪 地狱猎人 群体狩猎','黄金项链 钢铁盾牌 血石项链','哭嚎升疮口之舔维持恢复，火花洗礼走火花庆典。三件辅助装备分担生存和加速。'),
    chimera:target('暗黑飞斧 熔岩飞斧 狮心圣剑 沙漠之力 湿地之力 融合体','血石盾牌 血石戒指 魔法理解','收集灵魂钩锁、嗜血战斧和冰霜利刃。魔法理解交给弹仓技能多的队友，让每次施放都能累积护盾。'),
    beholder:target('穿透视线 破灭凝视 粉碎之箭 狂气信奉者 视觉共同体 消亡前兆','血石盾牌 生命石 符文盾牌','粉碎之箭选粉碎链锯，穿透视线选刺激视线，破灭凝视选溶解烙印。视觉共同体再补暴击伤害。'),
  };
  add('medusa-venom-t20','黑色触手剧毒','酸性','韩服玩家实战 · B402 T20','包围阵型',
    '开局准备剧毒熟练与勇气动员令。前段把触手箭、触手根源和堕落之血配齐，奇美拉与猎犬接管恢复，旁观者辅助暴击。',medusaT20,[krPost]);
  add('medusa-venom-baphomet','剧毒与诅咒','酸性','B402 原帖替补 · T20','包围阵型',
    '尚未解锁堕落勇气时，作者建议改用巴风特动员令。保留美杜莎的触手与毒雾，改由巴风特叠诅咒、减抗。', {
      medusa:medusaT20.medusa,
      baphomet:target('死亡之镰 灵魂驱逐 诅咒之势 苦痛的诅咒 消亡的意识 灵魂法球','',
        '原帖给出渗透之黑暗、腐败之镰、连锁驱逐三个大师。苦痛的诅咒选减全抗，消亡的意识补攻击与法强。该替补未列专属配装。'),
      hellhound:medusaT20.hellhound, chimera:medusaT20.chimera, beholder:medusaT20.beholder,
    },[krPost]);

  const farm = {
    ninetailed:target('驱魔符咒 雷霆符咒 魂灵法球 鬼怪符咒 神圣之狐 吸吮精气','魔法理解 古代之书 锁链剑','驱魔符咒优先升为暗黑符咒清场。泰坦早到时九尾带魔法理解、古代之书、锁链剑。若奇美拉先到则九尾转输出，换古代之书、大魔法师项链、黄金盾牌。'),
    brave:target('傲慢姿态 世界的威压 歼灭之势 压倒性的力量 勇气与傲慢 世界主宰','魔法盾牌 血石项链 生命石','原帖以勇气动员令开局，傲慢姿态用冷澈心神保人。魔法盾牌、血石项链、生命石和符文盾牌按队伍需求选配。'),
    titan:target('落雷 雷霆召唤 连锁闪电 闪电箭 闪电剑 闪电线','大魔法师项链 黄金盾牌 血石戒指','落雷升天空之怒，雷霆召唤取降低雷抗。项链和黄金盾牌优先，戒指在血石戒指与大魔法师戒指之间择一。'),
    chimera:target('电流剑 熔岩飞斧 狮心圣剑 联合之力 沙漠之力 混沌宝珠','剑术教科书 魔法理解 锁链剑','优先做剑术教科书。需要凑齐七属性时，狮心圣剑走冰霜利刃，泰坦连锁闪电走红色闪电。若九尾已带魔法理解和锁链剑，可补符文盾牌或黄金项链。'),
    kraken:target('触手强击 海啸 水箭 大海之主 触手之种 激流','魔力石 水晶戒指', '水箭走水爆弹，海啸选死海铺浸湿，触手强击升闪电强击。先补魔力石与水晶戒指，最后一个槽承接团队辅助装。'),
  };
  add('titan-fox-farm','九尾接应的落雷队','雷电','巴哈 B402 · 作者备选首发','集体射击阵型',
    '泰坦和勇气开局，第一次召唤优先找九尾，弥补落雷尚未成型的空窗。奇美拉凑属性，克拉肯给敌群上浸湿。', {
      titan:farm.titan, brave:farm.brave, ninetailed:farm.ninetailed, chimera:farm.chimera, kraken:farm.kraken,
    },[foxPost]);

  // Party membership and three ordinary items come from the player's victory screens.
  // The author discusses the main skills. The short support priorities below are our reading of their roles.
  const scoreRoles = {
    brave:['傲慢姿态 世界的威压','用傲慢姿态维持队伍保护，世界的威压留给需要减抗和停顿的敌群。'],
    peace:['虚空之星 破灭引渡者','用虚空之星聚敌，再检查破灭引渡者的属性转换，配合本队主攻伤害。'],
    stheno:['暗黑低语 破灭乌鸦群 破灭征兆 慢性死亡','暗黑低语走血之低语，借破灭乌鸦群开启慢性死亡，辅助主攻的持续伤害。'],
    hellhound:['猎犬的哭嚎 地狱火疾跑 着火的猎物 地狱猎人','猎犬的哭嚎走疮口之舔。配合霜花疾跑与着火的猎物，在恢复之外提供高频支援。'],
    medusa:['猛毒雾 石之诅咒 石像狩猎','以高潮粉末辅助暴击。若需要控制，再拿石之诅咒和石像狩猎。'],
    baphomet:['死亡之镰 消亡的意识 灵魂风暴 苦痛的诅咒','先学死亡之镰，再用消亡的意识为全队积累攻击与法强，诅咒补减抗。'],
    abundance:['渴望迷雾 饥饿狩猎 无尽贪婪','围绕饥饿持续输出，减物抗给物理主攻和丰饶自己创造伤害窗口。'],
    beholder:['分解光线 穿透视线 视觉共同体 狂气信奉者','分解光线走吸血光线，以生命强化输出。穿透视线开启视觉共同体，为团队增加暴击伤害。'],
  };
  function scoreRoute(id, name, element, build, anchor, summary, leadSkills, leadNote, members) {
    const result = {};
    for (const [hero, gear] of members) {
      const [skills, note] = hero === members[0][0] ? [leadSkills,leadNote] : scoreRoles[hero];
      result[hero] = target(skills, gear, note);
    }
    const guide = source('2323 · 总力战结算与构筑（B' + build + '）',
      'https://note.com/hip_otter4881/n/ne46d783dfca1#' + anchor);
    add(id, name, element, '总力战实战 · B' + build, '包围阵型',
      summary + ' 五人和合成装依据结算图，技能为培养建议。', result, [guide]);
  }
  scoreRoute('stheno-blood-assault','血低语转酸','酸性','400','6B0DB40B-6A85-46C4-A8F7-4F7D354910E5',
    '斯泰诺保留血之低语的全场持续伤害，和平转换属性后再用毒蛇祝福放大酸伤。巴风特提高攻击与法强。',
    '暗黑低语 破灭征兆 破灭乌鸦群 慢性死亡','优先取得血之低语，用恶魔之眼强化持续技能。后续优先考虑能强化酸伤或暴击的祝福。',[
      ['stheno','恶魔之眼 大魔法师戒指 黄金盾牌'],['brave','血石项链 古代之书 符文盾牌'],
      ['hellhound','黄金项链 魔法理解 剑术教科书'],['baphomet','钢铁盾牌 魔法理解 魔力石'],['peace','锁链剑 魔法盾牌 魔力石'],
    ]);
  scoreRoute('foxfire-assault','永恒狐火','雷电','400','0AD753F0-2DB0-4BA9-8536-6173297C0D83',
    '以狐火为主要伤害，斯泰诺承担第二输出。作者以永恒狐火搭配额外酸伤，将已有法强和暴击资源集中到狐火。',
    '狐火 神圣之尾 神圣之狐','优先取得狐火并选闪电火焰，再补神圣之尾。永恒狐火是这条总力战路线的专属圣物。',[
      ['ninetailed','黄金盾牌 大魔法师戒指 双刃剑'],['brave','古代之书 血石项链 钢铁盾牌'],
      ['stheno','双刃剑 恶魔之眼 大魔法师戒指'],['hellhound','魔法理解 剑术教科书 黄金项链'],['peace','锁链剑 魔力石 魔法盾牌'],
    ]);
  scoreRoute('titan-orb-assault','穿透法球与血低语','雷电','400','FCFA42D4-6A2E-4523-A4FC-F91DAB43664D',
    '泰坦围绕闪电法球输出，和平与斯泰诺组成酸性副核。作者选用穿透法球圣物，使两名输出都能利用艾玛非弹仓祝福。',
    '闪电法球 闪电波 蓄电球 闪电剑','先取得闪电法球，闪电波到手后再拿蓄电球。戒指和项链归泰坦，持续伤害装备留给斯泰诺。',[
      ['titan','大魔法师项链 剑术教科书 大魔法师戒指'],['brave','血石项链 古代之书 符文盾牌'],
      ['stheno','恶魔之眼 黄金盾牌 大魔法师戒指'],['hellhound','黄金项链 钢铁盾牌 魔法理解'],['peace','锁链剑 魔力石 魔法盾牌'],
    ]);
  scoreRoute('kraken-river-assault','快乐之江辅助输出','寒冰','400','749C1F5D-8BB1-4A0D-A31B-284F091D12E6',
    '把克拉肯放在支援输出位，由斯泰诺处理全场。作者指出实战受稀有圣物和勇者特质影响，建议走快乐之江，主动补暴击条件。',
    '触手之江 水箭 强化触手','先让触手之江走快乐之江。水箭铺浸湿，锁链剑帮助队友持续削抗。',[
      ['kraken','锁链剑 剑术教科书 黄金项链'],['brave','血石项链 古代之书 符文盾牌'],
      ['stheno','大魔法师戒指 黄金盾牌 恶魔之眼'],['hellhound','魔法理解 钢铁盾牌 符文盾牌'],['peace','魔力石 魔法盾牌 锁链剑'],
    ]);
  scoreRoute('hound-frost-assault','霜花疾跑与猛毒雾','寒冰','400','5CEAFAD8-7947-4B37-A159-C1B912087B84',
    '猎犬首发承担治疗，省出的队伍位置用来带美杜莎增强暴击。斯泰诺和和平形成持续伤害组合。',
    '猎犬的哭嚎 地狱火疾跑 着火的猎物 群体狩猎','先取得疮口之舔，再用霜花疾跑与着火的猎物补触发。若进场就缺恢复，优先补哭嚎。',[
      ['hellhound','魔法理解 剑术教科书 黄金项链'],['brave','古代之书 血石项链 符文盾牌'],
      ['stheno','大魔法师戒指 恶魔之眼 大魔法师项链'],['medusa','锁链剑 钢铁盾牌 生命石'],['peace','魔力石 魔法盾牌 锁链剑'],
    ]);
  scoreRoute('baphomet-hunger-assault','饥饿灵感转酸','酸性','400','AF9F7A6A-9227-4A64-8530-44D020FF459C',
    '由巴风特自己打灵魂渗透伤害，和平补上属性转换。消亡的意识也能把总力战中的技能等级投入转为全队面板收益。',
    '灵魂风暴 死亡之镰 消亡的意识 凄冷灵魂 苦痛的诅咒','灵魂风暴走饥饿灵感，死亡之镰开启消亡的意识。优先收集戒指，利用额外法强兼任输出和辅助。',[
      ['baphomet','大魔法师戒指 水晶盾牌 大魔法师项链'],['brave','古代之书 血石项链 符文盾牌'],
      ['stheno','大魔法师戒指 恶魔之眼 大魔法师项链'],['hellhound','钢铁盾牌 黄金项链 魔法理解'],['peace','魔力石 锁链剑 魔法盾牌'],
    ]);
  scoreRoute('pegasus-shield-assault','再生之盾转酸','酸性','400','2AD0515B-3871-458C-9EDB-206A32E38518',
    '黑色天马围绕羽之盾和专属羽毛圣物输出，和平提供转酸，斯泰诺补持续伤害。作者指出总力战的投射物与范围减伤都会影响这招。',
    '羽之盾 千羽 黑之障','羽之盾走再生之盾。主攻保留法强与酸、暗范围装备，斯泰诺独立使用持续技能装备。',[
      ['dark-pegasus','大魔法师戒指 水晶盾牌 大魔法师项链'],['brave','血石项链 古代之书 钢铁盾牌'],
      ['stheno','大魔法师戒指 大魔法师项链 恶魔之眼'],['hellhound','剑术教科书 黄金项链 魔法理解'],['peace','锁链剑 魔法盾牌 魔力石'],
    ]);
  scoreRoute('jorm-abundance-assault','丰饶饥饿与暴击','物理','400','1C6A5073-6606-43E4-934B-308F52523A44',
    '在狂暴化与丰饶的物理队中放弃吮吸之鳞路线，靠勇气的信心十足强化输出。美杜莎补暴击，猎犬负责恢复。',
    '掠食 酸性地带 腐蚀光环','用掠食控制敌群，把大剑与符文石板留给攻击型首发。招募与装备优先围绕丰饶的物理伤害。',[
      ['jormungand','大剑 剑术教科书 符文石板'],['brave','血石项链 古代之书 魔法盾牌'],
      ['abundance','大剑 恶魔之眼 大魔法师项链'],['medusa','锁链剑 钢铁盾牌 水晶剑'],['hellhound','魔法理解 黄金项链 符文盾牌'],
    ]);
  scoreRoute('beholder-critical-assault','吸血光线与致命一击','物理','400','174D298D-B810-4843-9C31-B3DAD40795E7',
    '以致命一击起手，斯泰诺与和平承担持续伤害。旁观者把生命、法强和暴击集中到吸血光线。',
    '分解光线 微粒子分离 穿透视线 视觉共同体 狂气信奉者','用分解光线取得吸血光线，配血石戒指提高生命与法强。后续从威力、暴击或属性伤害中补足第二个增伤方向。',[
      ['beholder','血石戒指 大魔法师戒指 大魔法师项链'],['brave','古代之书 钢铁盾牌 血石项链'],
      ['stheno','大魔法师戒指 恶魔之眼 大魔法师项链'],['hellhound','剑术教科书 魔法理解 黄金项链'],['peace','锁链剑 魔力石 魔法盾牌'],
    ]);
  scoreRoute('chimera-hook-assault','灵魂钩锁单治疗','黑暗','402','C80C03DE-460B-441A-811F-713843089727',
    '奇美拉用灵魂钩锁独立照顾团队恢复，省出的队伍位置交给美杜莎补暴击。斯泰诺与和平提供持续伤害。',
    '暗黑飞斧 湿地之力 融合体','首要目标是暗黑飞斧的灵魂钩锁。三个普通装备槽都用于高频辅助，主攻法强装留给斯泰诺。',[
      ['chimera','魔法理解 古代之书 剑术教科书'],['brave','血石项链 符文盾牌 钢铁盾牌'],
      ['stheno','大魔法师戒指 恶魔之眼 大魔法师项链'],['medusa','水晶项链 魔力石 锁链剑'],['peace','魔法盾牌 锁链剑 魔力石'],
    ]);
  scoreRoute('cerberus-abundance-assault','狂暴化与丰饶物理队','物理','402','526EAB2B-6C85-4D21-ACE4-A23AA8110F9B',
    '三头犬用高攻击力和削抗支援丰饶，旁观者提供暴击收益。这组总力战结算采用狂暴化圣物，丰饶承担主要伤害。',
    '冲击波 爆破狂 地狱钢弹','用冲击波维持控场，主攻装中的大剑和符文石板集中到三头犬；丰饶另留一把大剑。',[
      ['cerberus','大剑 锁链剑 符文石板'],['brave','血石项链 古代之书 魔法盾牌'],
      ['beholder','血石戒指 大魔法师项链 大魔法师戒指'],['abundance','恶魔之眼 剑术教科书 大剑'],['hellhound','钢铁盾牌 水晶剑 魔法理解'],
    ]);
  scoreRoute('diablo-acid-assault','噩梦转酸','酸性','402','2E6C7F00-DE45-4CA4-8D12-C942DF6F3D03',
    '迪亚波罗负责主动输出，用和平转酸，把毒蛇祝福同时用于噩梦和血之低语。',
    '恐惧领域 恐怖扩散 灵魂屏障','先将恐惧领域升为噩梦。把大魔法师戒指、水晶盾牌留给迪亚波罗，再由和平完成属性转换。',[
      ['diablo','大魔法师戒指 水晶盾牌 水晶项链'],['brave','古代之书 血石项链 钢铁盾牌'],
      ['stheno','大魔法师戒指 恶魔之眼 大魔法师项链'],['hellhound','剑术教科书 魔法理解 黄金项链'],['peace','魔法盾牌 锁链剑 魔力石'],
    ]);
  scoreRoute('medusa-hunger-assault','猛毒与饥饿双输出','酸性','402','7A0C915F-F676-4F38-B37C-5F0A58E45AC9',
    '美杜莎的猛毒和丰饶的饥饿都归在起始弹仓技能名下。原队用艾玛弹仓祝福同时强化两人，斯泰诺改为支援。',
    '猛毒雾 触手箭 堕落之血 触手根源','猛毒雾取高潮粉末补暴击。优先强化猛毒，再给丰饶资源；结算配装取原文注明无剧毒熟练的那一例。',[
      ['medusa','大魔法师戒指 恶魔之眼 水晶项链'],['brave','血石项链 钢铁盾牌 魔法盾牌'],
      ['abundance','剑术教科书 大剑 恶魔之眼'],['hellhound','魔法理解 符文盾牌 黄金项链'],['stheno','水晶剑 锁链剑 古代之书'],
    ]);
  add('fox-joy-farm','九尾与欢欣共鸣','雷电','巴哈 B402 · 作者备选队友','集体射击阵型',
    '先拿到欢欣时可以占用奇美拉的位置。九尾用充满色欲，勇气可改服从号令；泰坦继续主攻，克拉肯补浸湿。欢欣自身的技能和装备按共鸣辅助补全。', {
      ninetailed:{...farm.ninetailed,reason:'驱魔符咒升暗黑符咒，魂灵法球走原帖为欢欣搭配列出的充满色欲。'},
      brave:{...farm.brave,reason:'冷澈心神保护队友，世界的威压可改选原帖为欢欣搭配列出的服从号令。'},
      titan:farm.titan,
      joy:target('快乐共鸣 生气榨取 快乐之手 羞怯弱点 受控高潮','魔法理解 血石项链','原帖允许欢欣替奇美拉。这里按辅助分工建议共鸣回复和羞怯弱点，补足队伍的恢复与速度。'),
      kraken:farm.kraken,
    },[foxPost]);

  // Explicit targets for the original articles prevent generic character builds from taking over a run.
  const oldTargets = {
    'inferno-battery': {
      cerberus:['炮击 地狱荆棘 爆破狂 地狱典狱长','水晶剑'],
      hellhound:['猎犬的哭嚎 地狱猎人','血石项链'],
      diablo:['火焰 地狱火花 末日','引力之星'],
      chimera:['熔岩飞斧 沙漠之力','锁链剑'],
      kraken:['触手之江 海啸','古代之书'],
    },
    'storm-tide': {
      titan:['落雷 雷霆召唤 连锁闪电','大魔法师项链'],
      kraken:['触手强击 海啸 水箭','魔法理解'],
      chimera:['电流剑 沙漠之力','锁链剑'],
      medusa:['石之诅咒 石像狩猎','符文盾牌'],
      hellhound:['猎犬的哭嚎 地狱猎人','血石项链'],
    },
    'plague-choir': {
      stheno:['暗黑低语 死亡与腐败 破灭征兆','恶魔之眼'],
      diablo:['黑暗宝珠 黑暗深渊','水晶盾牌'],
      chimera:['暗黑飞斧 湿地之力','剑术教科书'],
      medusa:['石之诅咒 猛毒雾','符文盾牌'],
      hellhound:['猎犬的哭嚎','血石项链'],
    },
    'venom-mist': {
      medusa:['猛毒雾 堕落之血 触手箭','大魔法师戒指'],
      jormungand:['掠食 酸性地带 腐蚀光环','水晶剑'],
      brave:['傲慢姿态 世界的威压','魔法盾牌'],
      chimera:['暗黑飞斧 湿地之力','锁链剑'],
      hellhound:['猎犬的哭嚎 地狱猎人','血石项链'],
    },
    'hound-rush': {
      hellhound:['地狱火疾跑 着火的猎物 地狱猎人','大剑'],
      diablo:['火焰 地狱火花 恐怖火苗','引力之星'],
      brave:['世界的威压 傲慢姿态','魔法盾牌'],
      joy:['快乐共鸣 色欲之息','血石项链'],
      abundance:['贪婪法球 贪婪之力','钢铁盾牌'],
    },
    'world-serpent': {
      jormungand:['掠食 酸性地带 腐蚀光环','大剑 剑术教科书'],
      medusa:['猛毒雾 触手箭 堕落之血','大魔法师戒指'],
      brave:['傲慢姿态 世界的威压','魔法盾牌'],
      joy:['快乐共鸣 羞怯弱点','血石项链'],
      abundance:['渴望迷雾 饥饿狩猎','大剑'],
    },
    'nightmare-domain': {
      diablo:['恐惧领域 恐怖扩散','引力之星 大魔法师戒指'],
      medusa:['猛毒雾 触手箭','水晶盾牌'],
      stheno:['破灭乌鸦群 慢性死亡','恶魔之眼'],
      brave:['世界的威压 傲慢姿态','魔法盾牌'],
      abundance:['堕落的丰饶 丰饶的支配','钢铁盾牌'],
    },
    'black-feathers': {
      'dark-pegasus':['漆黑之羽 水龙卷 钢铁之羽 千羽','剑术教科书'],
      stheno:['黑死病 暗黑低语','恶魔之眼'],
      diablo:['黑暗宝珠 黑暗深渊','引力之星'],
      medusa:['猛毒雾 石化魔眼 石像狩猎','魔法盾牌'],
      joy:['快乐共鸣 羞怯弱点','血石项链'],
    },
    'tidal-relay': {
      kraken:['海啸 水箭 大海之主','血石盾牌'],
      peace:['虚空之星 银河斩 破灭星轨','魔法理解'],
      titan:['落雷 雷霆召唤 连锁闪电','大魔法师项链'],
      jormungand:['酸性地带 酸性鳞片 腐蚀光环 超再生之躯','钢铁盾牌'],
      hellhound:['猎犬的哭嚎 群体狩猎','符文盾牌'],
    },
    'frost-curse': {
      baphomet:['灵魂驱逐 灵魂法球 灵魂风暴 凄冷灵魂','大剑'],
      kraken:['波涛宝珠 死亡之柱 水箭','水晶盾牌'],
      hellhound:['猎犬的哭嚎 地狱猎人','血石项链'],
      medusa:['石化魔眼 石像狩猎','符文盾牌'],
      chimera:['暗黑飞斧 湿地之力','魔法理解'],
    },
    'blood-ray': {
      beholder:['分解光线 微粒子分离 狂气信奉者','血石戒指'],
      abundance:['贪婪法球 贪婪之力 收获之镰','大剑'],
      cerberus:['炮击 地狱钢弹 三首','古代之书'],
      jormungand:['酸性地带 腐蚀光环 酸性鳞片 超再生之躯','符文盾牌'],
      hellhound:['猎犬的哭嚎 地狱猎人','血石项链'],
    },
  };
  for (const [id, members] of Object.entries(oldTargets)) {
    const route = window.DS_BUILDS.find(r => r.id === id);
    targets[id] = {};
    for (const [hero, [skills,gear]] of Object.entries(members)) {
      targets[id][hero] = target(skills, gear, route.notes[hero]);
    }
  }
  targets['fox-thunder'] = farm;
  targets['prismatic-volley'] = farm;
  const mist = window.DS_BUILDS.find(r => r.id === 'venom-mist');
  mist.version = '巴哈实战 · 2026-01 未标版本';
  const miraTitles = {
    baphomet:'Baphomet', beholder:'Beholder', cerberus:'Cerberus', chimera:'Chimera',
    'dark-pegasus':'Dark_Pegasus', diablo:'Diablo', hellhound:'HellHound', jormungand:'Jormungand',
    kraken:'Kraken', medusa:'Medusa', ninetailed:'Gumiho', stheno:'Stheno', titan:'Titan',
  };
  for (const route of window.DS_BUILDS) {
    route.sources.push(source('Miraheze · 首发技能机制', 'https://dungeonsquad.miraheze.org/wiki/' + miraTitles[route.lead]));
  }
})();
