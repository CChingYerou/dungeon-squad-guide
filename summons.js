/* Summonable prisoners have their own deployment slots. The four acolytes are monsters. */
(() => {
  const jp = (page, section = "") =>
    "https://wikiwiki.jp/dusq/" + encodeURIComponent(page) + section;
  const wikiPage = "堕落した勇者のスキル";
  const english = {
    name: "Miraheze · 堕落勇者的部署与召唤",
    url: "https://dungeonsquad.miraheze.org/wiki/Corrupted_Heroes#Using_Corrupted_Heroes",
  };
  const architect = {
    name: "日文 Wiki · 黑色守护塔升级表",
    url: jp("建築家", "#h4_content_61_0"),
  };
  const assault = {
    name: "日文 Wiki · 总力战推荐勇者与随机技能",
    url: jp("総力戦攻略", "#x69cee6c"),
  };
  const fox = {
    name: "巴哈 · B402 九尾泰坦队前期打法",
    url: "https://forum.gamer.com.tw/Co.php?bsn=76118&sn=1409",
  };
  const stenoRun = {
    name: "B386 斯泰诺总力战实战 · 骑士队长",
    url: "https://www.youtube.com/watch?v=i9Rk2X1fDf8",
  };
  const innate = (stage, build) => ({
    name: "日文 Wiki · 第 " + stage + " 章固有技能（B" + build + "）",
    url: jp(wikiPage, "#fallen" + stage),
  });
  const stage1 = innate(1, 326);
  const stage2 = innate(2, 326);
  const stage3 = innate(3, 326);
  const stage4 = innate(4, 352);
  const randomSkills = {
    name: "日文 Wiki · 随机习得技能与入场效果",
    url: jp(wikiPage, "#fallenR"),
  };

  window.DS_SUMMON_RULES = {
    slots: 3,
    text: "在五人队之外，堕落勇者初始有 1 个出战位。黑色守护塔每级加 1 格，升满可预设 3 位。点战斗右下方的头像可召唤该勇者，登场后会自行施放技能。再召唤要等若干场战斗，看头像上的剩余场数。四位堕落使徒仍占用普通队员位。",
    version: "巴哈 B402 九尾泰坦攻略建议在前两章撑不住时召唤援军，等九尾取得暗黑符咒与魔法理解。作者未点名勇者。下列具名推荐各自标注来源版本。",
    skillTip: "固有技能登场时已经就绪。升级随机学到的普通主动要等装填，带有「召唤时」的效果则在入场瞬间触发一次。总力战可留意带「圣域」的个体补群体治疗，或用「酸性漩涡」拉拢敌人。比较同类个体时，该模式攻略优先看生命力，再看起始等级。",
    catalogTip: "名册收录日文 Wiki 第 1 至 4 章有固有技能记录的 32 种普通堕落勇者。10 种另附攻略点评或按技能效果推演的时机，技能标签为中文简述。",
    sources: [fox, english, architect, randomSkills, assault],
  };

  // Exact per-file GameCoaster image references from the Japanese wiki's skill table.
  const imageBase = "https://cdn.wikiwiki.jp/to/w/dusq/" + encodeURIComponent(wikiPage) + "/::ref/";
  const images = {
    "knight-commander": "Corrupted%20Knight%20Commander.png.webp?rev=f06f66727ee2502ac8604346196c5ac1&t=20231130220348",
    thor: "Corrupted%20Thor.png.webp?rev=b5b28d89ffce1a6b75ed668b816c5aea&t=20230906131041",
    loki: "Corrupted%20Loki.png?rev=f4697728eddc4caa1084da22893454f0&t=20230906131053",
    sphinx: "Corrupted%20Sphinx.png?rev=d35d22c7d21fe850dd0d007f1c9dac72&t=20230906125915",
    "war-maiden": "Corrupted%20War%20Maiden.png.webp?rev=ebba95d1d12fd18a01abc16b700e444e&t=20230906130921",
    "inferno-priest": "Corrupted%20Inferno%20Priest.png?rev=8179a40674af7dc54308ddcc440b0c26&t=20230906131014",
    horus: "Corrupted%20Horus.png.webp?rev=c19891a499586fea611a59703b5aaa7c&t=20230906125909",
    dancer: "Corrupted%20Dancer.png.webp?rev=e5e371e4ffb1d781d6aa7caa641d6694&t=20230906125849",
    warlord: "Corrupted%20Warlord.png?rev=83378af419fc4479d8d60c6b72ce8c09&t=20230906130937",
    assassin: "Corrupted%20Assassin.png.webp?rev=912a4c51ed1c5ca156a68f4de802885e&t=20231130220400",
    swordsman: "Corrupted%20Swordman.png?rev=4844d63a232abb3d8bc188c58cc3d829&t=20230906125028",
    mage: "Corrupted%20Wizard.png?rev=45eed50e2f311a7a314c4ca919ea7b60&t=20230906125036",
    archer: "Corrupted%20Archer.png?rev=e731f8db8db5b79597de1271d6554f26&t=20230906125042",
    priest: "Corrupted%20Priest.png?rev=ce81b4fc457bd800a9a2ce5b1ab60f59&t=20230906125049",
    villager: "Corrupted%20Villager.png?rev=9ed526e3d9b5d32a74fb794c77581726&t=20230906125055",
    adventurer: "Corrupted%20Adventurer.png?rev=b773c46e2b96eca3bcfe537159490cba&t=20230906125104",
    jann: "Corrupted%20Jann.png?rev=7eb5fb751635dcf0cc41ee55fca613e3&t=20230906125111",
    luna: "Corrupted%20Luna.png?rev=821736e0c34f6f1d2efec50330bdd3fd&t=20230906125118",
    mummy: "Corrupted%20Mummy.png.webp?rev=74f8586a1bada90a469a8aba6b5f8723&t=20230906125816",
    "desert-wanderer": "Corrupted%20Desert%20Wanderer.png?rev=aa7b254403ebded83484b78d274b562a&t=20230906125823",
    "sun-knight": "Corrupted%20Sun%20Knight.png?rev=3e62708e2311c758e067db688680f43b&t=20230906125830",
    "sand-assassin": "Corrupted%20Sand%20Assassin.png?rev=f20f8748d5ee10d5a6e8821606797757&t=20230906125841",
    "sun-priest": "Corrupted%20Sun%20Priest.png?rev=864509c1ff43f07be4d87bf521547428&t=20230906125856",
    anubis: "Corrupted%20Anubis.png?rev=77114279c25d88bc4e4f6a9ba1691d96&t=20230906125903",
    berserker: "Corrupted%20Berserker.png?rev=98d0fcd6dff948c6a78a773f8a4a19f5&t=20230906130906",
    viking: "Corrupted%20Viking.png?rev=66c6a6d176746f083d88180051d5be83&t=20230906131000",
    "frost-mage": "Corrupted%20Frost%20Mage.png.webp?rev=fe9f59192c399343489ff1fa3dcfc560&t=20230906131027",
    "chief-inspector": "Corrupted%20Chief%20Inspector.png.webp?rev=d78cf45499c6dc05464ca29999616c8a&t=20231130220330",
    "high-priest": "Corrupted%20High%20Priest.png.webp?rev=4158b9f78a81a2199794e91bdf1674ff&t=20231130220410",
    "high-mage": "Corrupted%20High%20Mage.png.webp?rev=63d5e98b41eb850ecc61874fa030ee05&t=20231130220421",
    enki: "Corrupted%20Enki.png.webp?rev=4c268ec4ed5b2566041bb22f8551d41f&t=20231130220433",
    enlil: "Corrupted%20Enlil.png.webp?rev=82e7eb7d4ca7ac1c2df043bb2233da14&t=20231130220445",
  };
  const oldSkill = build => "据 B" + build + " 技能推演，B402 效果待实测";
  const assault326 = "总力战攻略点名，未标版本。固有技能表 B326";
  const summons = [
    {
      id: "knight-commander", name: "骑士队长", role: "前排承伤、范围破抗",
      desc: "自身物理抗性高。范围打击同时削减目标的全部抗性，命中带盾目标时减抗幅度翻倍。",
      when: "盾兵或带盾精英进入主力的射程时召唤。总力战后段需要前排扛住物理攻击时也可优先选她。",
      skills: ["固有 · 范围破抗"], elements: [], leads: [],
      version: "总力战攻略首选，另有 B386 实战。固有技能表 B352",
      sources: [assault, stenoRun, stage4],
    },
    {
      id: "thor", name: "索尔", role: "全队雷伤、前线支援",
      desc: "落雷打击一小片区域，同时短暂提高全队的雷电伤害。",
      when: "泰坦等雷伤主力已完成装填、下一波精英将进入射程时召唤，让雷伤增益覆盖这轮齐射。",
      skills: ["固有 · 黑色落雷"], elements: ["雷电"], leads: ["titan"],
      version: assault326, sources: [assault, stage3],
    },
    {
      id: "loki", name: "洛基", role: "恐惧、持续伤害增幅",
      desc: "对范围内敌人施加恐惧。成功受到恐惧的目标会承受更多持续伤害。",
      when: "斯泰诺等持续输出已铺好效果、敌兵刚聚集时召唤。总力战后段敌人更能抵抗控制，洛基本身也较脆弱。",
      skills: ["固有 · 深渊低语"], elements: [], leads: ["stheno"],
      version: assault326, sources: [assault, stage3],
    },
    {
      id: "sphinx", name: "斯芬克斯", role: "物理承伤、随机属性增减益",
      desc: "让一位随机友军提高随机属性伤害，同时降低一名随机敌人的一项属性抗性。两项属性不同时双方获得快乐。",
      when: "敌方物理攻势压近、手上缺少骑士队长时可作前排。要精准强化单一属性时先考虑对应的专职勇者。",
      skills: ["固有 · 随机属性问答"], elements: [], leads: [],
      version: assault326, sources: [assault, stage2],
    },
    {
      id: "war-maiden", name: "战争少女", role: "全队投射物增伤",
      desc: "回旋斧每次穿过敌人都会叠加全队投射物威力，命中密集敌群时容易叠高。",
      when: "等一列敌人接近，再配合黑色天马的羽毛等投射物连射召唤。该增益看技能是否属于投射物。",
      skills: ["固有 · 红斧"], elements: [], leads: ["dark-pegasus"],
      version: oldSkill(326), sources: [stage3],
    },
    {
      id: "inferno-priest", name: "火之祭司", role: "全队火伤、持续力",
      desc: "为全队短暂提高火焰伤害与持续力。",
      when: "火焰技能是本局主要伤害时，在大范围火技准备好、精英即将入场前召唤。",
      skills: ["固有 · 火之祭典"], elements: ["火焰"], leads: [],
      version: oldSkill(326), sources: [stage3],
    },
    {
      id: "horus", name: "荷鲁斯", role: "削减火抗与冰抗",
      desc: "直线光束同时造成火焰与冰冷伤害，命中的敌人会短暂降低这两项抗性。",
      when: "敌人排成一列、即将承受火焰或冰冷主力的集中攻击时召唤。火冰混合队也能利用两种破抗。",
      skills: ["固有 · 苍日之枪"], elements: ["火焰", "冰冷"], leads: [],
      version: oldSkill(326), sources: [stage2],
    },
    {
      id: "dancer", name: "舞姬", role: "全队持续治疗",
      desc: "使全队持续回复生命并获得快乐，同时给予短暂的高潮免疫。治疗量的一部分取决于目标已损失的生命。",
      when: "多名队友受伤、下一波仍会持续掉血时召唤。依赖触发高潮的路线应留意免疫持续时间。",
      skills: ["固有 · 高潮之舞"], elements: [], leads: [],
      version: oldSkill(326), sources: [stage2],
    },
    {
      id: "warlord", name: "战争君主", role: "全队护盾、全抗",
      desc: "提高全队全部抗性，并给予护盾。友军已损失的生命越多，能获得的护盾越厚。",
      when: "第一波伤害已经压低队伍血线、第二波重击还没到时召唤。",
      skills: ["固有 · 全队抗性与护盾"], elements: [], leads: [],
      version: oldSkill(326), sources: [stage3],
    },
    {
      id: "assassin", name: "刺客", role: "物理破抗、延迟结算",
      desc: "短暂把数名随机敌人的物理抗性降至零。标记结束时，再按标记期间所受物理伤害的一部分造成固定伤害。",
      when: "剩下少量高血量目标时，等物理主力备好技能再召唤，让接下来的物理爆发落在标记期。",
      skills: ["固有 · 物理标记"], elements: ["物理"], leads: [],
      version: oldSkill(352), sources: [stage4],
    },
  ];
  const withPortrait = summon => ({
    ...summon,
    image: imageBase + images[summon.id],
    imageSource: jp(wikiPage),
  });
  window.DS_SUMMONS = summons.map(withPortrait);

  const stageRefs = [stage1, stage2, stage3, stage4];
  const otherHeroes = [
    [1, "swordsman", "剑士", "破盾斩", "一击削减目标的护盾并造成物理伤害。"],
    [1, "mage", "魔法师", "延时爆炸", "放置延时爆炸的球体，造成范围火伤，降低目标除黑暗以外的属性抗性。"],
    [1, "archer", "射手", "穿透腐箭", "发射三支穿透箭。首个目标承受物理伤害，后续命中可追加酸伤。"],
    [1, "priest", "圣职者", "死亡之鞭", "鞭击造成雷、暗伤害。每击中一名敌人，就为一位随机友军叠加暗伤增益。"],
    [1, "villager", "村民", "黑触手河", "留下造成持续冰伤的地带。每次命中可叠加随机友军的攻击力或法术强度。"],
    [1, "adventurer", "冒险家", "黑血之剑", "掷剑造成物理伤害，并在受击者脚下留下持续造成暗伤的血池。"],
    [1, "jann", "珍妮", "黑色牺牲", "消耗自身当前生命制造伤害地带，造成的神圣伤害与消耗量有关。"],
    [1, "luna", "露娜", "黑色月光", "降低全体敌人的黑暗抗性，同时根据每位友军自身的暗抗为其持续回血。"],
    [2, "mummy", "木乃伊", "欲望地带", "持续对范围内的敌人造成黑暗伤害并施加快乐。"],
    [2, "desert-wanderer", "沙漠流浪者", "穿透沙枪", "以沙枪贯穿多个敌人，造成物理伤害并降低命中目标的物理抗性。"],
    [2, "sun-knight", "太阳骑士", "太阳斩", "斩击造成火焰与神圣伤害，每击中一名敌人，还会赋予随机友军快乐。"],
    [2, "sand-assassin", "尘埃刺客", "猛毒注入", "在目标处引爆毒素造成物理伤害，随后持续造成酸伤，并为受击者叠加快乐。"],
    [2, "sun-priest", "太阳祭司", "不死祝福", "向随机友军赋予不死与快乐，再根据其快乐层数恢复生命。"],
    [2, "anubis", "阿努比斯", "死亡标记", "范围暗伤同时留下标记。友军击杀带标记的敌人时获得快乐与短暂的高潮免疫。"],
    [3, "berserker", "狂战士", "地狱斩", "连续斩击同一区域，造成黑暗伤害并叠加全抗削减。"],
    [3, "viking", "维京人", "狂斧", "对随机目标造成物理伤害，并短暂叠加全队技能加速。"],
    [3, "frost-mage", "织霜法师", "霜爆", "在目标位置连续引发冰冷爆炸，叠加湿透与暴风雪。"],
    [4, "chief-inspector", "巡逻队长", "猎犬之箭", "箭在战场弹跳并引发冰、暗爆炸。命中次数越多，威力和范围越大。"],
    [4, "high-priest", "上阶圣职者", "神圣光波", "向随机敌人降下圣光，有概率引发大范围冲击并削减神圣抗性。"],
    [4, "high-mage", "上阶魔法师", "元素与灵魂", "给全体敌人施加定时标记，在目标死亡或标记到期时引发范围暗伤。"],
    [4, "enki", "恩基", "死亡鼓舞", "短暂提高三名随机友军的威力与全抗，同时降低其最大生命、治疗量和护盾威力。"],
    [4, "enlil", "恩利尔", "黑色秘剑", "秘剑造成黑暗和神圣伤害，反复命中会叠加这两种属性的减抗。"],
  ];
  window.DS_SUMMON_CATALOG = [
    ...window.DS_SUMMONS,
    ...otherHeroes.map(([stage, id, name, skill, desc]) => withPortrait({
      id, name, desc,
      role: "固有技能",
      skills: ["固有 · " + skill],
      version: "日文 Wiki 固有技能表 B" + (stage === 4 ? 352 : 326),
      sources: [stageRefs[stage - 1]],
      catalogOnly: true,
    })),
  ];
})();
