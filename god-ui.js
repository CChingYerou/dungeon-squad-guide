(() => {
  'use strict';
  window.DS_godViews = ({state,esc,heading,sourceLinks,heroName,context,render,save,showModal,modalHeader,announce}) => {
    const R=window.DS_RUN, data=window.DS_GODS;
    const catalog=Object.values(data.blessings);
    const gods=[...new Set(catalog.map(b=>b.god))];
    let encounter='';
    const option=(value,label,selected)=>'<option value="'+esc(value)+'"'+(value===selected?' selected':'')+'>'+esc(label)+'</option>';
    const face=god=>data.portraits?.[god] ? '<img class="god-face" src="'+esc(data.portraits[god])+'" alt="" loading="lazy">' : '';
    const category=b=>R.blessingSlots[b.slot] || '进阶';
    const label=b=>b.name.includes(b.god) ? b.name : b.god+' · '+b.name;
    const owned=()=>state.run.blessings.map(id=>data.blessings[id]);

    function saveRecord(ids) {
      state.run=R.normalize({...state.run,blessings:ids},state.team);
      save();
      render();
    }
    function edit() {
      const known=owned();
      const baseFields=Object.entries(R.blessingSlots).map(([slot,name])=>{
        const current=known.find(b=>b.slot===slot)?.id || '';
        const options=catalog.filter(b=>b.slot===slot).map(b=>option(b.id,label(b),current)).join('');
        return '<label class="run-label">'+esc(name)+'栏<select data-god-slot="'+esc(slot)+'">'+option('','空位',current)+options+'</select></label>';
      }).join('');
      const advanced=gods.map(god=>{
        const entries=catalog.filter(b=>b.god===god && !Object.hasOwn(R.blessingSlots,b.slot));
        if (!entries.length) return '';
        const boxes=entries.map(b=>'<label class="god-check"><input type="checkbox" data-god-extra="'+esc(b.id)+'"'+(state.run.blessings.includes(b.id)?' checked':'')+'><span><strong>'+esc(b.name)+'</strong><small>'+esc(b.effect)+'</small></span></label>').join('');
        return '<details class="run-fold"><summary>'+esc(god)+'</summary>'+boxes+'</details>';
      }).join('');
      showModal(modalHeader('本局魔神祝福')+'<p class="run-hint">按游戏内当前持有的祝福填写。同一个基础栏更换魔神后，这里的记录也会随之替换。</p><div class="record-equipment">'+baseFields+'</div>'+
        (advanced?'<h3 class="god-subtitle">已取得的进阶祝福</h3>'+advanced:''),
        '[data-close]');
    }
    function strategy(route) {
      const plan=window.DS_GOD_ROUTES[route?.id];
      if (!plan) return '';
      return '<div class="route-playbook"><p><b>开局</b>'+esc(plan.opening)+'</p><p><b>成型取舍</b>'+esc(plan.turningPoint)+'</p></div>';
    }
    function row(item,first) {
      const {pick,blessing:b,status,group,replaces}=item;
      const beneficiary=[pick.hero && heroName(pick.hero),pick.skill,pick.mastery].filter(Boolean).join(' · ');
      const prerequisites=(b.requires || []).map(id=>data.blessings[id]).filter(Boolean).map(x=>x.name);
      const explanation=status==='先取前置' ? '先取得以下任一祝福即可解锁：'+prerequisites.join('、')+'。' : replaces ? '取用会替换当前的「'+replaces.name+'」。' : '';
      const tag=first && group===0 ? '当前优先' : status;
      const action=group===0 || group===1 || group===2 || group===4;
      return '<article class="blessing-pick'+(first?' featured':'')+'"><div class="blessing-heading">'+face(b.god)+'<div><small>'+esc(b.god)+' · '+esc(category(b))+'</small><h3>'+esc(b.name)+'</h3></div><span class="blessing-status">'+esc(tag)+'</span></div>'+
        (beneficiary?'<p class="blessing-benefit">配合 '+esc(beneficiary)+'</p>':'')+
        '<p>'+esc(pick.why)+'</p><p class="blessing-when">'+esc(pick.when)+'</p>'+
        (explanation?'<p class="blessing-warning">'+esc(explanation)+'</p>':'')+
        '<div class="blessing-foot"><span>'+esc(pick.source?'玩家记录':'机制推演')+'</span>'+
        (action?'<button type="button" class="text-button" data-take-blessing="'+esc(b.id)+'">'+esc(replaces?'替换'+replaces.name:'记为已取')+'</button>':'')+'</div>'+
        '<details class="blessing-source"><summary>祝福效果与依据</summary><p>'+esc(b.effect)+'</p><small>'+esc(b.version)+'</small><div class="source-links">'+sourceLinks([b.source,pick.source].filter(Boolean))+'</div></details></article>';
    }
    function panel() {
      const route=context().route;
      if (!route) return '';
      const recommendations=R.godAdvice(route,state.run);
      if (!recommendations.length) return '';
      const visible=recommendations.filter(r=>!encounter || r.blessing.god===encounter);
      const recorded=owned();
      const filters='<label class="run-label">遇到的魔神<select data-god-encounter>'+option('','全部魔神',encounter)+gods.map(g=>option(g,g,encounter)).join('')+'</select></label>';
      const first=visible[0];
      const rest=visible.slice(1);
      let empty='';
      if (!first && encounter) {
        const options=catalog.filter(b=>b.god===encounter && Object.hasOwn(R.blessingSlots,b.slot)).map(b=>{
          const planned=recommendations.find(x=>x.blessing.slot===b.slot);
          const held=recorded.find(x=>x.slot===b.slot);
          const hint=held?.id===b.id?'本局已取':held?'会替换「'+held.name+'」':planned?'路线预留给「'+planned.blessing.name+'」':'此栏当前空闲';
          return '<li><b>'+esc(b.name)+'</b> · '+esc(category(b))+'<p>'+esc(b.effect)+'</p><small>'+esc(hint)+'</small></li>';
        }).join('');
        empty='<p class="run-hint">这条路线没有为'+esc(encounter)+'列出优先技能。若奖励里只有这位魔神，可按空栏和当前需求取舍。</p><details class="run-fold"><summary>对照本次魔神的基础选项</summary><ul class="god-lookup">'+options+'</ul></details>';
      }
      const recordedLine=recorded.length ? '<div class="god-held"><small>本局已取</small>'+recorded.map(b=>'<span>'+esc(b.name)+'</span>').join('')+'</div>' : '';
      return '<section class="panel god-panel" id="god-advice">'+heading('book','魔神祝福','<button type="button" class="text-button" data-god-edit>记录已取祝福</button>')+
        '<div class="run-inner"><div class="god-toolbar"><div><small class="route-context">'+esc(route.version)+'</small><h3>'+esc(route.name)+'</h3></div>'+filters+'</div>'+
        recordedLine+(first?row(first,true):empty)+
        (rest.length?'<details class="run-fold god-alternatives"><summary>其余 '+rest.length+' 项选择与优先条件</summary><div class="god-other-picks">'+rest.map(x=>row(x,false)).join('')+'</div></details>':'')+
        '<details class="run-fold"><summary>开局、成型与祝福栏规则</summary>'+strategy(route)+'<p class="run-hint">'+esc(data.rules)+'</p><p class="run-hint">「玩家记录」表示作者采用或点名过该栏位。此处的优先顺序根据本局记录推算。</p><div class="source-links">'+sourceLinks(data.sources)+'</div></details></div></section>';
    }
    function routeSummary(route) {
      const plan=window.DS_GOD_ROUTES[route.id];
      if (!plan) return '';
      const names=plan.picks.map(p=>data.blessings[p.id]).filter(Boolean).map(label);
      return strategy(route)+'<p class="route-context"><b>魔神目标</b>　'+esc(names.join('、'))+'</p>';
    }
    function quick(route) {
      const first=R.godAdvice(route,state.run)[0];
      if (!first) return '';
      const tag=first.group===0?'优先':first.status;
      return '<button type="button" class="blessing-quick" data-god-jump>'+face(first.blessing.god)+'<span><small>魔神祝福 · '+esc(tag)+'</small><strong>'+esc(label(first.blessing))+'</strong></span><span class="blessing-quick-link">查看取舍 ↓</span></button>';
    }
    function click(d) {
      if ('godEdit' in d) edit();
      else if ('godJump' in d) {
        const panel=document.getElementById('god-advice');
        panel?.querySelector('[data-god-edit]')?.focus({preventScroll:true});
        panel?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      } else if ('takeBlessing' in d && Object.hasOwn(data.blessings,d.takeBlessing)) {
        const wasOpen=document.querySelector('.god-alternatives')?.open;
        saveRecord([...state.run.blessings,d.takeBlessing]);
        if (wasOpen) document.querySelector('.god-alternatives')?.setAttribute('open','');
        announce('已记录'+data.blessings[d.takeBlessing].name);
      } else return false;
      return true;
    }
    function change(el) {
      const d=el.dataset;
      if ('godEncounter' in d) {encounter=gods.includes(el.value)?el.value:''; render();}
      else if ('godSlot' in d) {
        const keep=owned().filter(b=>b.slot!==d.godSlot).map(b=>b.id);
        if (data.blessings[el.value]?.slot===d.godSlot) keep.push(el.value);
        saveRecord(keep);
      } else if ('godExtra' in d) {
        const keep=state.run.blessings.filter(id=>id!==d.godExtra);
        if (el.checked) keep.push(d.godExtra);
        saveRecord(keep);
      } else return false;
      return true;
    }
    return {panel,quick,routeSummary,click,change};
  };
})();
