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

  function formation(route, heroes) {
    return '<span class="gc-formation">' + route.team.map(id => {
      const lead = route.lead === id;
      const hero = heroes.get(id);
      return '<span class="gc-member' + (lead ? ' gc-lead' : '') + '">' +
        '<span class="gc-face">' + gameArt(window.DS_ART?.[id], 48) +
        (lead ? '<span class="gc-lead-label">首发</span>' : '') + '</span>' +
        '<span class="gc-name">' + escape(hero?.name || id) + '</span></span>';
    }).join('') + '</span>';
  }

  function cue(label, value, image) {
    if (!value) return '';
    return '<span class="gc-cue"><small>' + label + '</small><span>' +
      gameArt(image, 18) + '<b>' + escape(value) + '</b></span></span>';
  }

  function card(route, heroes, open, detailHTML) {
    const {skills, gear} = window.DS_RUN.goals(route, route.lead);
    const godPick = window.DS_GOD_ROUTES?.[route.id]?.picks[0];
    const blessing = window.DS_GODS?.blessings[godPick?.id];
    const opening = window.DS_GOD_ROUTES?.[route.id]?.opening || route.summary;
    const sentences = opening?.match(/[^。！？]+[。！？]?/g) || [];
    const gamePlan = sentences[0]?.length < 18 ? sentences.slice(0, 2).join('') : sentences[0];
    const id = escape(route.id);
    const origin = route.sources?.[0]?.name;
    const routeCues = cue('首发技能', skills[0], window.DS_SKILL_ART?.[skills[0]]) +
      cue('首发装备', gear[0], window.DS_GEAR_ART?.[gear[0]]) +
      cue('魔神祝福', blessing?.name, window.DS_GODS?.portraits[blessing?.god]);
    const names = route.team.map(hero => heroes.get(hero)?.name || hero);
    return '<article class="gc-card gc-' + (tones[route.element] || 'other') + (open ? ' gc-open' : '') + '">' +
      '<button type="button" class="gc-toggle" data-guide-open="' + id + '" aria-expanded="' + open +
      '" aria-controls="gc-detail-' + id + '" aria-label="' + (open ? '收起' : '展开') + '「' +
      escape(route.name) + '」攻略，阵容为' + escape(names.join('、')) + '">' +
      '<span class="gc-identity"><span class="gc-element">' + escape(route.element) + '</span>' +
      '<strong class="gc-title">' + escape(route.name) + '</strong>' +
      '<span class="gc-source"' + (origin ? ' title="' + escape(origin) + '"' : '') + '>' +
      escape(route.version) + '</span></span>' + formation(route, heroes) +
      '<span class="gc-expand" aria-hidden="true"><span>' + (open ? '收起' : '详情') + '</span><i></i></span>' +
      (gamePlan ? '<span class="gc-plan"><small>起手</small>' + escape(gamePlan) + '</span>' : '') +
      '<span class="gc-cues">' + routeCues + '</span></button>' +
      '<div id="gc-detail-' + id + '" class="gc-detail"' + (open ? '' : ' hidden') + '>' +
      (open ? detailHTML : '') + '</div></article>';
  }

  function render(routes, activeId, detailHTML = '', filters = {}) {
    const heroes = new Map(window.DS_HEROES.map(hero => [hero.id, hero]));
    const leadIds = new Set(routes.map(route => route.lead));
    const visible = routes.filter(route => (!filters.lead || route.lead === filters.lead) &&
      (!filters.original || route.original));
    const options = [...heroes.values()].filter(hero => leadIds.has(hero.id)).map(hero =>
      '<option value="' + escape(hero.id) + '"' + (filters.lead === hero.id ? ' selected' : '') + '>' +
      escape(hero.name) + '</option>').join('');
    return '<section id="route-list-panel" class="panel guide-catalog" aria-labelledby="gc-heading">' +
      '<header class="gc-head"><h2 id="gc-heading">阵容攻略</h2>' +
      '<span class="gc-count" aria-live="polite"><b>' + visible.length + '</b> 条路线</span></header>' +
      '<div class="gc-tools"><label>首发角色<select data-guide-lead><option value="">全部首发</option>' +
      options + '</select></label><button type="button" data-guide-original aria-pressed="' + Boolean(filters.original) +
      '">只看原创</button></div><div class="gc-list">' +
      (visible.length ? visible.map(route => card(route, heroes, route.id === activeId, detailHTML)).join('') :
        '<p class="gc-empty">这个首发还没有原创攻略。关闭「只看原创」可查看社区路线。</p>') +
      '</div></section>';
  }

  window.GuideCatalog = {render};
})();
