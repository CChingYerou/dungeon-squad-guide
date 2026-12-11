/* The route portraits bring the team guide's recommendations together for one member. */
(() => {
  'use strict';

  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function render(route, id) {
    const hero = window.DS_HEROES.find(member => member.id === id);
    if (!hero || !route.team.includes(id)) return '';
    const role = route.notes?.[id] || window.DS_RUN.goals(route,id).reason || hero.summary;
    const gods = window.GuidePanels.memberGods(route,id);
    const sections = [
      ['skills','技能',window.GuidePanels.memberSkillGroups(route,id)],
      ['gear','装备',window.GuideGear.memberEquipment(route,id)],
    ];
    if (gods) sections.push(['gods','魔神','<h3>配合魔神</h3>' + gods]);
    const shortcuts = sections.map(([key,label]) => '<button type="button" data-member-jump="' + key +
      '" aria-controls="gm-' + key + '">' + label + '</button>').join('');
    const content = sections.map(([key,label,html]) => '<section id="gm-' + key + '" class="gm-section" tabindex="-1" aria-label="' +
      escape(hero.name + '的' + label) + '">' + html + '</section>').join('');
    const art = window.DS_ART[id];
    return '<div class="guide-read gm-guide" data-member-view="' + escape(id) + '">' +
      '<header class="gm-header">' + (art ? '<img src="' + escape(art) + '" alt="" class="gm-portrait">' : '') +
      '<div class="gm-heading"><span>' + escape(route.name) + ' · ' + (route.lead === id ? '首发' : '队友') +
      '</span><h3>' + escape(hero.name) + '</h3></div>' +
      '<button type="button" class="gm-back" data-guide-team><span aria-hidden="true">‹</span> 返回整队攻略</button>' +
      '<p class="gm-role">' + escape(role) + '</p></header>' +
      '<nav class="gm-jumps" aria-label="角色攻略章节">' + shortcuts + '</nav>' +
      '<div class="read-page gm-body">' + content + '</div></div>';
  }

  window.GuideMember = {render};
})();
