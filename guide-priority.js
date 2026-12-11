/* The overview, individual recommendations and run planner share the same team order. */
(() => {
  'use strict';
  const names = new Map(window.DS_HEROES.map(hero => [hero.id,hero.name]));
  const escape = value => String(value).replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const icon = src => src ? '<img src="'+escape(src)+'" alt="" loading="lazy">' : '';
  const skillLabels = {core:'成型必拿',next:'中期补齐',late:'后期再补'};
  const initialLabels = {core:'优先强化',next:'中期强化',late:'后期强化'};

  function skillPriority(route,id,name) {
    return window.GuideSkillOrder.forRoute(route).find(item => item.id===id && item.name===name);
  }
  function equipment(route,id) {
    const order = window.GuideGearOrder.forRoute(route);
    return window.GuideGear.loadout(route,id).map(item => ({
      ...item, rank:order.findIndex(pick => pick.id===id && pick.name===item.name)+1,
    })).sort((a,b)=>a.rank-b.rank);
  }
  function skillTag({tier,initial}) {
    const label = initial ? initialLabels[tier] : skillLabels[tier];
    return '<span class="priority-tag" data-tier="'+tier+'">'+label+'</span>';
  }
  function gearTag(rank) {
    return '<span class="priority-tag" data-gear-rank="'+rank+'" data-tier="'+(rank<=3?'core':'next')+'">全队第 '+rank+' 件</span>';
  }

  function order(route,kind,compact = false) {
    const gear = kind==='gear';
    const advice = gear ? window.GuideGearOrder : window.GuideSkillOrder;
    const entries = advice.forRoute(route);
    const top = gear ? entries.slice(0,3) : entries.filter(item => item.tier==='core');
    function steps(items) {
      return '<ol class="priority-steps">'+items.map(item => {
        const rank = entries.indexOf(item)+1;
        const owner = names.get(item.id);
        const art = gear ? window.DS_GEAR_ART[item.name] : window.GuidePanels.skillIcon(item.name);
        const symbol = art ? icon(art) : '<small class="priority-kind">'+(item.kind==='active'?'主动':'被动')+'</small>';
        const title = item.initial ? '强化'+item.name : item.name;
        const ingredients = gear && !compact ? '<small>'+escape(window.DS_RUN.recipes[item.name].join(' ＋ '))+'</small>' : '';
        const number = item.tier==='late' ? '' : '<b class="priority-index">'+rank+'</b>';
        return '<li><button type="button" data-priority="'+kind+'" data-priority-index="'+(rank-1)+'">'+
          number+'<span class="priority-owner">'+icon(window.DS_ART[item.id])+escape(owner)+'</span>'+
          '<span class="priority-pick">'+symbol+'<span>'+escape(title)+ingredients+'</span></span></button></li>';
      }).join('')+'</ol>';
    }
    let more = '';
    if (!compact) {
      const rest = gear ? steps(entries.slice(3)) :
        ['next','late'].map(tier => '<h5>'+skillLabels[tier]+'</h5>'+steps(entries.filter(item => item.tier===tier))).join('');
      more = '<details class="priority-rest"><summary>'+(gear?'查看第 4 至 15 件':'查看中期和后期技能')+'</summary>'+rest+'</details>';
    }
    return '<section class="priority-order" data-order="'+kind+'"><header><h4>'+(gear?'优先合成':'成型技能')+
      '</h4><small>'+(gear?'全队前三件':'全队培养顺序')+' · 机制建议</small></header>'+steps(top)+
      '<p class="priority-reason">'+escape(advice.reason(route))+'</p>'+more+'</section>';
  }
  window.GuidePriority = {skillPriority,equipment,skillTag,gearTag,order};
})();
