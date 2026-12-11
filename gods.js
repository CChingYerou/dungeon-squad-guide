// God names and the five base slots follow the dropdowns in the B402 Chinese workbook.
(() => {
  "use strict";

  const jp = "https://wikiwiki.jp/dusq/" + encodeURIComponent("魔神の祝福");
  const poolSource = { name: "日文 Wiki · 祝福池、禁用与输出分支", url: "https://wikiwiki.jp/dusq/" + encodeURIComponent("総力戦攻略") + "#c38078eb" };
  const wiki = "https://dungeonsquad.miraheze.org/wiki/";
  const slots = ["ammo", "nonammo", "protection", "talent", "descent"];
  const blessings = {};
  const portraits = {};
  const sources = [
    { name: "B402 中文配队表 · 魔神与五个栏位", url: "https://docs.google.com/spreadsheets/d/1FOUXYy969Xsy4UCMm_Ft9LHqSeEPonLEi8N81JsEvhw/edit#gid=354552320&range=CS14:DB23" },
    { name: "Miraheze · 九位魔神与祝福类型", url: wiki + "Dark_Gods%27_Blessings" },
    { name: "日文 Wiki · 祝福效果、前置与游戏内徽记", url: jp }, poolSource,
    { name: "GameCoaster · B402 官方更新记录", url: "https://gamecoaster.notion.site/v1-08-13-Build-402-24e4966ac9c3804cac9edc11a658c21c" }
  ];

  function register(id, god, anchor, base, advanced = []) {
    const source = { name: god + " · 日文 Wiki", url: jp + "#" + anchor };
    const english = { name: god + " · Miraheze", url: wiki + id[0].toUpperCase() + id.slice(1) };
    portraits[god] = "god-" + id + ".png";
    for (const [index, [name, effect]] of base.entries()) {
      const slot = slots[index];
      const key = id + "-" + slot;
      blessings[key] = {
        id: key, god, slot, name, effect, version: "B402 配队表栏位 · Wiki 机制",
        source, references: [english]
      };
    }
    for (const [suffix, name, effect, options] of advanced) {
      const key = id + "-" + suffix;
      blessings[key] = {
        id: key, god, slot: "advanced", name, effect,
        version: "Wiki 机制 · 上位前置", source, references: [poolSource],
        // Any one of the listed base blessings opens this branch.
        requires: options.map(slot => id + "-" + slot)
      };
    }
  }

  register("marielle", "穆里尔", "dbcfe748", [
    ["穆里尔之枪", "弹仓技能追加寒冰伤害，并定时补回弹药。"],
    ["穆里尔的宝珠", "非弹仓技能追加寒冰伤害，并定时缩短剩余冷却。"],
    ["穆里尔的加护", "开战时为全队附上水珠，水珠可以抵挡伤害。"],
    ["穆里尔的才能", "队员复活时获得水珠，抵挡下一次来袭。"],
    ["穆里尔降临", "手动发动后，持续向全队补充水珠，并击退敌人。"]
  ], [
    ["icicle", "冰柱", "提高基础伤害含寒冰的技能威力。", ["ammo", "nonammo"]],
    ["flowing-wave", "流动之波", "持有水珠期间提高技能加速。", ["protection", "talent", "descent"]],
    ["reviving-wave", "复苏之波", "每消耗一颗水珠，缩短所有冷却中技能的剩余等待时间。", ["protection", "talent", "descent"]],
    ["wave-shield", "波浪之盾", "水珠消耗时获得短暂无敌。", ["protection", "talent", "descent"]]
  ]);

  register("rebecca", "丽贝卡", "dbcfe749", [
    ["丽贝卡之镰", "弹仓技能追加黑暗伤害，弹仓越空，威力越高。"],
    ["丽贝卡的骷髅", "非弹仓技能追加黑暗伤害，目标损失生命越多，追加暗伤越高。"],
    ["丽贝卡的加护", "开战时给全队不死层数，可在致死伤害后继续行动一段时间。"],
    ["丽贝卡的才能", "队员复活时获得不死层数。"],
    ["丽贝卡降临", "手动为全队施加并立刻触发不死。效果结束后复活，并再次获得不死层数。"]
  ], [
    ["cold-fog", "冷雾", "降低敌人的黑暗抗性，队友的暗伤也能利用。", ["ammo", "nonammo"]],
    ["sharp-bone", "锐骨", "提高基础伤害含黑暗的技能威力。", ["ammo", "nonammo"]]
  ]);

  register("lilith", "莉莉丝", "dbcfe750", [
    ["莉莉丝之鞭", "提升弹仓技能威力，投掷物命中有概率给敌人施加快乐。"],
    ["莉莉丝之翼", "提升非弹仓技能威力，发动时有概率获得快乐，并给予全队高潮免疫。"],
    ["莉莉丝的加护", "开战时全队获得快乐、肾上腺素、内啡肽及高潮免疫。"],
    ["莉莉丝的才能", "队员复活时获得快乐、肾上腺素和内啡肽。"],
    ["莉莉丝降临", "手动发动后，全队暂时获得高潮免疫，场上所有角色每秒触发高潮。"]
  ]);

  register("tania", "塔尼亚", "dbcfe751", [
    ["塔尼亚之剑", "弹仓技能追加火焰伤害，同时提升发射速度。"],
    ["塔尼亚之楔", "非弹仓技能追加火焰伤害，同时提高伤害加速。"],
    ["塔尼亚的加护", "提升全队火焰抗性，将一部分所受伤害转为火焰伤害。"],
    ["塔尼亚的才能", "队员复活时获得过热。过热提升火伤与行动速度，也会让持有者持续承受火伤。"],
    ["塔尼亚降临", "手动发动后，持续给全队叠加过热。两份 Wiki 对火抗下降作用于哪一方有分歧，此项以游戏内提示为准。"]
  ], [
    ["infernal-heat", "地狱热气", "降低所有敌人的火焰抗性。", ["ammo", "nonammo"]],
    ["lava-eruption", "熔岩喷发", "提高火焰技能的威力。", ["ammo", "nonammo"]],
    ["intense-heat", "强烈热气", "持有过热时提高威力。", ["talent", "descent"]],
    ["circulating-fire", "循环之火", "延长过热层数的衰减间隔。", ["talent", "descent"]],
    ["flame-shield", "火焰之盾", "减轻过热给持有者造成的火焰伤害。", ["protection"]]
  ]);

  register("irea", "伊利亚", "dbcfe752", [
    ["伊利亚之枪", "弹仓技能追加雷电伤害，发动时有概率获得充电，积累后对敌人放电。"],
    ["伊利亚的宝珠", "非弹仓技能追加雷电伤害，发动时有概率获得过充电。过充电增加威力，也会拖慢装填和充能。"],
    ["伊利亚的加护", "提升全队雷电抗性，受击时有概率同时获得充电与过充电。"],
    ["伊利亚的才能", "队员复活时获得过充电。"],
    ["伊利亚降临", "手动发动后，持续给全队补充充电，并立即触发放电。"]
  ], [
    ["lightning-brand", "雷之烙印", "降低全体敌人的雷电抗性。", ["ammo", "nonammo"]],
    ["piercing-lightning", "贯穿闪电", "提高含雷电伤害的技能威力。", ["ammo", "nonammo"]]
  ]);

  register("elizabeth", "伊丽莎白", "dbcfe753", [
    ["伊丽莎白之牙", "弹仓技能按自身剩余和目标损失的生命比例追加物伤。投掷物命中有概率治疗自己并获得鲜血渴望。"],
    ["伊丽莎白的圣杯", "非弹仓技能按双方生命比例追加物伤。发动时有概率治疗自己并获得鲜血渴望。"],
    ["伊丽莎白的加护", "每名队员每场首次受到致死伤害时获得短暂无敌，消耗自己全部鲜血渴望来恢复生命。"],
    ["伊丽莎白的才能", "队员复活时获得鲜血渴望。"],
    ["伊丽莎白降临", "手动给予全队血色支配者状态，并在接下来数秒持续给予鲜血渴望。"]
  ]);

  register("emma", "艾玛", "dbcfe754", [
    ["艾玛之斧", "弹仓技能追加物理伤害，每次装填完成获得激怒，代价是发射和装填速度下降。"],
    ["艾玛的呐喊", "非弹仓技能追加物理伤害，发动时获得激怒，代价是再次施放前需要更长时间。"],
    ["艾玛的加护", "提升全队物理抗性，遭敌人攻击时有概率获得激怒。"],
    ["艾玛的才能", "队员复活时获得巨大化与激怒。"],
    ["艾玛降临", "手动使全体敌人眩晕，并给全队施加巨大化与激怒。"]
  ], [
    ["battle-heat", "战斗热气", "降低全体敌人的物理抗性。", ["ammo", "nonammo"]],
    ["pure-strength", "纯粹力量", "提高含物理伤害的技能威力。", ["ammo", "nonammo"]]
  ]);

  register("floria", "弗洛尼亚", "dbcfe755", [
    ["弗洛尼亚之杖", "提升弹仓技能威力，装填完成时获得种子。种子结算时转为盛开与屏障。"],
    ["弗洛尼亚的宝珠", "提升非弹仓技能威力，每次发动获得种子。适合频繁施放技能的队伍积累屏障。"],
    ["弗洛尼亚的加护", "提高全队生命恢复量，获得治疗时有概率取得种子，每秒最多触发一次。"],
    ["弗洛尼亚的才能", "队员复活时获得种子。"],
    ["弗洛尼亚降临", "手动发动后，每隔半秒按队员各自的最大生命值治疗，并给予种子。"]
  ]);

  register("viper", "毒蛇", "dbcfe756", [
    ["毒蛇之爪", "弹仓技能追加酸性伤害，投掷物命中有概率施加感染。感染削弱敌人的抗性，并提高其受到的持续伤害。"],
    ["毒蛇的魔眼", "非弹仓技能追加酸性伤害，发动时有概率让施放者获得毒气，提高酸性输出。"],
    ["毒蛇的加护", "提升全队酸性抗性，受到敌人伤害时有概率获得毒气。"],
    ["毒蛇的才能", "队员复活时获得毒气。"],
    ["毒蛇降临", "手动使全体敌人感染并短暂僵直，同时给予全队毒气。"]
  ], [
    ["thick-miasma", "浓郁毒气", "降低全体敌人的酸性抗性。", ["ammo", "nonammo"]],
    ["pure-toxicity", "纯粹毒性", "提高含酸性伤害的技能威力。", ["ammo", "nonammo"]]
  ]);

  window.DS_GODS = {
    blessings, portraits, sources,
    rules: "全队共用弹仓、非弹仓、加护、才能和降临五个基础栏位。同栏换神会覆盖原效果。才能在复活时触发，降临可手动发动。通常取得三位魔神后，后续奖励从这三位中抽取，禁用其中一位可以重新开放抽取。上位祝福列有多项前置时，满足一项即可。"
  };
})();
