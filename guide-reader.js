(() => {
  'use strict';
  const tabs = [
    ['overview', '总览'], ['skills', '角色技能'], ['gear', '装备与神器'], ['gods', '魔神'],
  ];
  window.DS_guideReader = ({esc, heading, portrait, byId, showModal, modalHeader, modal, render, announce}) => {
    const routes = [...window.DS_BUILDS].sort((a, b) => Number(/B402/.test(b.version)) - Number(/B402/.test(a.version)));
    const selectionKey = 'dungeon-squad-selected-guide.v1';
    let selectedId = '';
    let activeId = '', tab = 'overview', heroId = '', memberView = false, lead = '', original = false;
    const visible = route => (!lead || route.lead === lead) && (!original || route.original);
    const inCatalog = route => route.id === selectedId || visible(route);
    const active = () => routes.find(r => r.id === activeId && inCatalog(r));
    const selected = () => routes.find(r => r.id === selectedId);
    const profileRoute = () => active() || selected() || routes.find(visible);
    const guideURL = (route, page = 'overview', member = '') => '#planner?' + new URLSearchParams({
      guide: route.id, ...(page !== 'overview' && {tab:page}), ...(route.team.includes(member) && {hero:member})
    }).toString();

    function readSelection() {
      try {
        const saved = localStorage.getItem(selectionKey);
        selectedId = routes.some(r=>r.id===saved) ? saved : '';
      } catch { /* The current tab can still keep its selection. */ }
    }
    readSelection();
    window.addEventListener('storage', event => {
      if (event.key !== selectionKey && event.key !== null) return;
      const previous = selectedId;
      readSelection();
      if (previous === selectedId || !document.getElementById('route-list-panel')) return;
      if (activeId && !active()) { clearPreview(); write(false); }
      render();
    });
    function clearPreview() {
      activeId=''; tab='overview'; heroId=''; memberView=false;
    }
    function setSelection(id) {
      const previous = selectedId;
      selectedId = id;
      let saved = true;
      try {
        if (id) localStorage.setItem(selectionKey,id);
        else localStorage.removeItem(selectionKey);
      } catch { saved = false; }
      if (!id && activeId===previous) { clearPreview(); write(false); }
      render();
      if (id) {
        const panel = document.getElementById('selected-route-panel');
        panel.querySelector('[data-guide-open]')?.focus({preventScroll:true});
        panel.scrollIntoView({block:'start',behavior:'instant'});
      } else {
        const list = document.getElementById('route-list-panel');
        list.querySelector('[data-guide-lead]')?.focus({preventScroll:true});
        list.scrollIntoView({block:'start',behavior:'instant'});
      }
      const name = routes.find(r=>r.id===(id || previous))?.name;
      announce((id?'已选定「':'已取消「')+name+'」'+(saved?'':'，本次更改仅在此标签页有效'));
    }
    function read(params) {
      const first = byId.get(params.get('lead'));
      lead = first && first.starter !== false ? first.id : '';
      original = params.get('original') === '1';
      const next = routes.find(r => r.id === (params.get('guide') || params.get('route')));
      // A shared guide may have been pinned above a different filter in the sender's browser.
      if (next && !inCatalog(next)) {
        if (lead !== next.lead) lead='';
        if (!next.original) original=false;
      }
      activeId = next?.id || '';
      tab = tabs.some(([key]) => key === params.get('tab')) ? params.get('tab') : 'overview';
      heroId = next?.team.includes(params.get('hero')) ? params.get('hero') : '';
      memberView = !!next?.team.includes(params.get('member'));
      if (memberView) heroId = params.get('member');
    }
    function write(push) {
      const params = new URLSearchParams();
      if (activeId) params.set('guide', activeId);
      if (activeId && tab !== 'overview') params.set('tab', tab);
      if (activeId && memberView) params.set('member',heroId);
      else if (activeId && heroId && heroId !== active()?.lead) params.set('hero', heroId);
      if (lead) params.set('lead', lead);
      if (original) params.set('original', '1');
      const hash = '#planner' + (params.size ? '?' + params : '');
      if (hash !== location.hash) history[push ? 'pushState' : 'replaceState'](null, '', hash);
    }
    function coreItems(route, id) {
      const skills = window.GuidePanels.memberSkills(route,id);
      const image = file => file ? '<img src="'+esc(file)+'" alt="">' : '';
      const skillGroup = (kind, title) => {
        const rows = skills.filter(skill => skill.kind === kind).map(skill => {
          const tag = skill.initial ? '初始' : skill.supplement ? '机制补选' : skill.referenceVersion ? '原表 '+skill.referenceVersion : '';
          const priority = window.GuidePriority.skillPriority(route,id,skill.name);
          return '<li'+(skill.supplement?' title="'+esc(skill.supplement)+'"':'')+'>'+image(window.GuidePanels.skillIcon(skill.name))+
            '<span>'+esc(skill.name)+'</span>'+(tag ? '<small>'+tag+'</small>' : '')+window.GuidePriority.skillTag(priority)+'</li>';
        });
        return '<h4>'+title+'</h4><ul class="profile-skills" data-profile-skills="'+kind+'">'+rows.join('')+'</ul>';
      };
      const gear = window.GuidePriority.equipment(route,id).map(({name,reason,label,rank}) =>
        '<li title="'+esc([label,reason].filter(Boolean).join(' · '))+'">'+image(window.DS_GEAR_ART[name])+
        '<span>'+esc(name)+'</span>'+window.GuidePriority.gearTag(rank)+'</li>');
      const versionNote=window.GuidePanels.archiveNote(route,id);
      return '<section class="guide-core">'+skillGroup('active','推荐主动技能')+skillGroup('passive','推荐被动技能')+
        (versionNote ? '<p class="profile-version-note">'+esc(versionNote)+'</p>' : '')+
        '<h4>推荐装备</h4><ol class="profile-gear">'+gear.join('')+'</ol></section>';
    }
    function profile(route, selected = heroId, interactive = true) {
      if (!route) return '<p class="run-empty">选择有攻略的首发即可查看队员。</p>';
      const id = route.team.includes(selected) ? selected : route.lead;
      const hero = byId.get(id);
      const members = route.team.map(member => '<button type="button" '+(interactive?'data-guide-hero':'data-inspect')+'="'+esc(member)+'" aria-label="查看'+esc(byId.get(member).name)+'的路线档案" aria-pressed="'+(member===id)+'" title="'+esc(byId.get(member).name)+'">'+portrait(member)+'</button>').join('');
      const note = route.notes?.[id] || window.DS_RUN.goals(route,id).reason || hero.summary;
      return '<div class="read-profile"><p class="profile-route">'+esc(route.name)+' <span>· '+esc(id===route.lead?'首发':'队友')+'</span></p><div class="profile-switch" role="group" aria-label="选择路线中的角色">'+members+'</div><div class="hero-portrait">'+portrait(id,false,true)+'<div class="portrait-caption"><span class="portrait-en">'+esc(hero.en)+'</span><h3>'+esc(hero.name)+'</h3></div></div><section class="profile-job"><h4>队内作用</h4><p>'+esc(note)+'</p></section>'+coreItems(route,id)+'</div>';
    }
    function detail(route) {
      if (memberView) return window.GuideMember.render(route,heroId);
      const content = {overview:window.GuidePanels.overview, skills:window.GuidePanels.skills, gear:window.GuideGear.render, gods:window.GuidePanels.gods}[tab](route);
      const nav = tabs.map(([key,label]) => '<button type="button" role="tab" id="read-tab-'+key+'" data-read-tab="'+key+'" aria-controls="read-page" aria-selected="'+(key===tab)+'" tabindex="'+(key===tab?'0':'-1')+'">'+label+'</button>').join('');
      return '<div class="guide-read"><div class="read-nav"><div class="read-tabs" role="tablist" aria-label="'+esc(route.name)+'攻略分页">'+nav+'</div><button class="read-mobile-profile" type="button" data-read-profile>角色档案</button></div><div id="read-page" class="read-page" role="tabpanel" tabindex="0" aria-labelledby="read-tab-'+tab+'">'+content+'</div></div>';
    }
    function focusMemberSection() {
      if (memberView || !heroId || tab!=='skills') return;
      const sections = document.querySelectorAll('#read-page [data-skill-hero]');
      if (sections.length) sections.forEach(el=>{el.open=el.dataset.skillHero===heroId;});
    }
    function layout() {
      const route = active();
      return '<div class="workspace guide-workspace">' + window.GuideCatalog.render(routes, activeId, route ? detail(route) : '', {lead,original}, selectedId, memberView ? heroId : '') +
        '<aside class="panel guide-dossier" aria-label="路线角色档案">'+heading('profile','角色档案')+profile(profileRoute())+'</aside></div>';
    }
    function scrollToCard() {
      if (!activeId) return;
      const trigger = document.querySelector('[data-guide-open="'+CSS.escape(activeId)+'"]');
      if (!trigger) return;
      const box = trigger.getBoundingClientRect();
      if (box.top < 0 || box.bottom > window.innerHeight) trigger.scrollIntoView({block:'start',behavior:'instant'});
    }
    function showProfile() {
      showModal(modalHeader('角色档案')+'<div class="mobile-dossier">'+profile(profileRoute())+'</div>', '[data-close]');
    }
    function selectHero(id) {
      if (!profileRoute()?.team.includes(id)) return;
      if (memberView && active()) {
        openMember(activeId,id);
        return;
      }
      heroId = id;
      if (active()) write(false);
      const area = document.querySelector('.guide-dossier .read-profile');
      if (area) area.outerHTML = profile(profileRoute());
      if (modal.open && modal.querySelector('.mobile-dossier')) {
        modal.querySelector('.mobile-dossier').innerHTML = profile(profileRoute());
        modal.querySelector('[data-guide-hero="'+CSS.escape(id)+'"]')?.focus({preventScroll:true});
      }
    }
    function selectTab(key) {
      const route=active();
      if (!route || !tabs.some(([id])=>id===key) || tab===key) return;
      tab=key;
      write(true);
      const section = document.querySelector('.guide-read');
      section.outerHTML = detail(route);
      focusMemberSection();
      document.getElementById('read-tab-'+key)?.focus({preventScroll:true});
    }
    function filter(nextLead, nextOriginal) {
      lead = nextLead; original = nextOriginal;
      if (!active()) clearPreview();
      write(true); render();
    }
    function openMember(routeId, id) {
      const route = routes.find(r=>r.id===routeId && inCatalog(r));
      if (!route?.team.includes(id) || (memberView && activeId===routeId && heroId===id)) return;
      if (activeId!==routeId) tab='overview';
      activeId=routeId; heroId=id; memberView=true;
      write(true); render();
      const portraitButton = document.querySelector('.gc-open [data-guide-member="'+CSS.escape(id)+'"]');
      portraitButton?.focus({preventScroll:true});
      scrollToCard();
    }
    function showPriority(kind,index) {
      const route = active();
      if (!route) return;
      const gear = kind==='gear';
      const order = gear ? window.GuideGearOrder : window.GuideSkillOrder;
      const item = order.forRoute(route)[index];
      if (!item) return;
      selectHero(item.id);
      selectTab(kind);
      const selector = gear ? '.gg-recipe[data-gear-rank="'+(index+1)+'"]' :
        '[data-skill-hero="'+CSS.escape(item.id)+'"] [data-skill-name="'+CSS.escape(item.name)+'"]';
      const target = document.querySelector(selector);
      if (!target) return;
      const group = target.closest('details');
      if (group) group.open=true;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center',behavior:'instant'});
    }
    function click(button) {
      const d = button.dataset;
      if ('guidePin' in d) {
        if (d.guidePin===active()?.id) setSelection(d.guidePin);
      } else if ('guideUnpin' in d) {
        if (d.guideUnpin===selectedId) setSelection('');
      } else if ('priority' in d) showPriority(d.priority,Number(d.priorityIndex));
      else if ('guideMember' in d) openMember(d.guideRoute,d.guideMember);
      else if ('guideTeam' in d) {
        memberView=false; write(true); render();
        document.getElementById('read-tab-'+tab)?.focus();
      } else if ('memberJump' in d) {
        const target=document.getElementById('gm-'+d.memberJump);
        target?.focus({preventScroll:true});
        target?.scrollIntoView({block:'start',behavior:'instant'});
      } else if ('guideOpen' in d) {
        const route=routes.find(r=>r.id===d.guideOpen && inCatalog(r));
        if (!route) return false;
        activeId = activeId===route.id ? '' : route.id;
        tab='overview'; heroId=''; memberView=false; write(true); render();
        const trigger=document.querySelector('[data-guide-open="'+CSS.escape(route.id)+'"]');
        trigger?.focus({preventScroll:true});
        if (activeId) scrollToCard();
      } else if ('readTab' in d) selectTab(d.readTab);
      else if ('guideHero' in d) {
        selectHero(d.guideHero);
        if (!modal.open && button.closest('.read-page') && window.matchMedia('(max-width: 820px)').matches) showProfile();
        else if (!modal.open && !button.isConnected) document.querySelector('.guide-dossier [data-guide-hero="'+CSS.escape(d.guideHero)+'"]')?.focus({preventScroll:true});
      } else if ('guideOriginal' in d) filter(lead,!original);
      else if ('readProfile' in d) showProfile();
      else return false;
      return true;
    }
    function keydown(event) {
      const key=event.target.dataset.readTab;
      if (!key || !['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const i=tabs.findIndex(([id])=>id===key);
      const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      selectTab(tabs[next][0]);
    }
    return {layout, read, active, selected, profile, guideURL, scrollToCard, focusMemberSection, click, keydown, selectHero, filterLead:value=>filter(value,original)};
  };
})();
