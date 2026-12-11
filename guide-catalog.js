/* Illustrated summaries for the route library. Each card opens a read-only guide. */
(() => {
  'use strict';

  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const tones = {
    '火焰': 'ember', '雷电': 'storm', '酸性': 'venom', '黑暗': 'shade',
    '神圣': 'holy', '物理': 'iron', '寒冰': 'frost', '冰冷': 'frost'
  };
  const gameArt = (src, size) => src
    ? '<img src="' + escape(src) + '" width="' + size + '" height="' + size + '" loading="lazy" decoding="async" alt="">'
    : '';

  function formation(route, heroes, memberViewId) {
    return '<div class="gc-formation" role="group" aria-label="查看队员攻略">' + route.team.map(id => {
      const lead = route.lead === id;
      const hero = heroes.get(id);
      const label = '查看' + (hero?.name || id) + '在「' + route.name + '」的角色攻略';
      return '<button type="button" class="gc-member' + (lead ? ' gc-lead' : '') + '"' +
        ' data-guide-member="' + escape(id) + '" data-guide-route="' + escape(route.id) +
        '" aria-label="' + escape(label) + '" title="' + escape(label) + '" aria-controls="gc-detail-' +
        escape(route.id) + '" aria-pressed="' + (memberViewId === id) + '">' +
        '<span class="gc-face">' + gameArt(window.DS_ART?.[id], 48) +
        (lead ? '<span class="gc-lead-label">首发</span>' : '') + '</span>' +
        '<span class="gc-name">' + escape(hero?.name || id) + '</span></button>';
    }).join('') + '</div>';
  }

  function cue(label, value, image) {
    if (!value) return '';
    return '<span class="gc-cue"><small>' + label + '</small><span>' +
      gameArt(image, 18) + '<b>' + escape(value) + '</b></span></span>';
  }

  function card(route, heroes, open, detailHTML, memberViewId) {
    const firstSkill = window.GuideSkillOrder.forRoute(route)[0];
    const firstGear = window.GuideGearOrder.forRoute(route)[0];
    const godPick = window.DS_GOD_ROUTES?.[route.id]?.picks[0];
    const blessing = window.DS_GODS?.blessings[godPick?.id];
    const opening = window.DS_GOD_ROUTES?.[route.id]?.opening || route.summary;
    const sentences = opening?.match(/[^。！？]+[。！？]?/g) || [];
    const gamePlan = sentences[0]?.length < 18 ? sentences.slice(0, 2).join('') : sentences[0];
    const id = escape(route.id);
    const origin = route.sources?.[0]?.name;
    const shortName = member => heroes.get(member).name.replace(/^堕落的/,'');
    const routeCues = cue(shortName(firstSkill.id)+(firstSkill.initial?'先强化':'先学'), firstSkill.name, window.GuidePanels.skillIcon(firstSkill.name)) +
      cue('先给'+shortName(firstGear.id), firstGear.name, window.DS_GEAR_ART?.[firstGear.name]) +
      cue('魔神祝福', blessing?.name, window.DS_GODS?.portraits[blessing?.god]);
    const names = route.team.map(hero => heroes.get(hero)?.name || hero);
    return '<article class="gc-card gc-' + (tones[route.element] || 'other') + (open ? ' gc-open' : '') + '">' +
      '<div class="gc-summary"><button type="button" class="gc-toggle gc-identity" data-guide-open="' + id + '" aria-expanded="' + open +
      '" aria-controls="gc-detail-' + id + '" aria-label="' + (open ? '收起' : '展开') + '「' +
      escape(route.name) + '」攻略，阵容为' + escape(names.join('、')) + '">' +
      '<span class="gc-element">' + escape(route.element) + '</span>' +
      '<strong class="gc-title">' + escape(route.name) + '</strong>' +
      '<span class="gc-source"' + (origin ? ' title="' + escape(origin) + '"' : '') + '>' +
      escape(route.version) + '</span></button>' + formation(route, heroes, open ? memberViewId : '') +
      '<span class="gc-expand" aria-hidden="true"><span>' + (open ? '收起' : '详情') + '</span><i></i></span>' +
      (gamePlan ? '<span class="gc-plan"><small>起手</small>' + escape(gamePlan) + '</span>' : '') +
      '<span class="gc-cues">' + routeCues + '</span></div>' +
      '<div id="gc-detail-' + id + '" class="gc-detail"' + (open ? '' : ' hidden') + '>' +
      (open ? detailHTML : '') + '</div></article>';
  }

  function render(routes, activeId, detailHTML = '', filters = {}, selectedId = '', memberViewId = '') {
    const heroes = new Map(window.DS_HEROES.map(hero => [hero.id, hero]));
    const leadIds = new Set(routes.map(route => route.lead));
    const selected = routes.find(route => route.id === selectedId);
    const matches = route => (!filters.lead || route.lead === filters.lead) && (!filters.original || route.original);
    const visible = routes.filter(route => route !== selected && matches(route));
    const options = [...heroes.values()].filter(hero => leadIds.has(hero.id)).map(hero =>
      '<option value="' + escape(hero.id) + '"' + (filters.lead === hero.id ? ' selected' : '') + '>' +
      escape(hero.name) + '</option>').join('');
    const selectedPanel = selected ? '<section id="selected-route-panel" class="panel guide-catalog gc-selected-panel" aria-labelledby="gc-selected-heading">' +
      '<header class="gc-head"><h2 id="gc-selected-heading">已选路线</h2><button type="button" class="gc-unpin" data-guide-unpin="' +
      escape(selected.id) + '">取消选择</button></header><div class="gc-list">' +
      card(selected, heroes, selected.id === activeId, detailHTML, memberViewId) + '</div></section>' : '';
    const cards = visible.map(route => {
      const open = route.id === activeId;
      const selectButton = open ? '<div class="gc-pick-bar"><button type="button" class="gc-pin" data-guide-pin="' +
        escape(route.id) + '">' + (selected ? '改选此路线' : '选定此路线') + '</button></div>' : '';
      return card(route, heroes, open, selectButton + (open ? detailHTML : ''), memberViewId);
    }).join('');
    const empty = selected && matches(selected) ? '符合当前筛选的路线已在上方。' :
      '当前筛选没有匹配的路线。可更换首发或调整原创筛选。';
    return '<div class="gc-sections">' + selectedPanel +
      '<section id="route-list-panel" class="panel guide-catalog" aria-labelledby="gc-heading">' +
      '<header class="gc-head"><h2 id="gc-heading">' + (selected ? '其他路线' : '阵容攻略') + '</h2>' +
      '<span class="gc-count" aria-live="polite"><b>' + visible.length + '</b> 条路线</span></header>' +
      '<div class="gc-tools"><label>首发角色<select data-guide-lead><option value="">全部首发</option>' +
      options + '</select></label><button type="button" data-guide-original aria-pressed="' + Boolean(filters.original) +
      '">只看原创</button></div><div class="gc-list">' +
      (cards || '<p class="gc-empty">' + empty + '</p>') + '</div></section></div>';
  }

  window.GuideCatalog = {render};
})();
