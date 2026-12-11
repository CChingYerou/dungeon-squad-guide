(() => {
  'use strict';
  window.DS_runViews = ({state,esc,heading,sourceLinks,heroName,portrait,orderedRoutes,showModal,modalHeader,save,render,modal,announce}) => {
    const R = window.DS_RUN;
    const option = (value,label,current) => '<option value="'+esc(value)+'"'+(value===current?' selected':'')+'>'+esc(label)+'</option>';
    const btn = (attr,label) => '<button type="button" class="text-button" '+attr+'>'+esc(label)+'</button>';
    const context = () => {
      const hits = orderedRoutes().filter(h=>h.route.lead===state.team[0]);
      return {hits,route:(hits.find(h=>h.route.id===state.run.plan) || hits[0])?.route};
    };
    const gods=window.DS_godViews({state,esc,heading,sourceLinks,heroName,context,render,save,showModal,modalHeader,announce});
    let editing = null;
    function panel() {
      const {hits,route} = context();
      if (!route) return '<section class="panel">'+heading('route','本局下一步')+'<p class="run-empty">选择首发后即可比较路线。</p></section>';
      const n = R.next(route,state.team,state.run);
      const action = (id,label) => id ? btn('data-record="'+esc(id)+'"',label) : '';
      const card = (label,title,detail,button) => '<article class="decision"><small>'+label+'</small><h3>'+esc(title)+'</h3><p>'+esc(detail)+'</p>'+button+'</article>';
      const skills = n.skill, gear = n.gear;
      return '<section class="panel run-panel">'+heading('route','本局下一步',btn('data-bag','记录材料'))+'<div class="run-inner"><label class="run-label">首发路线<select data-plan>'+option('','自动匹配 · '+hits[0].route.name,state.run.plan)+hits.map(h=>option(h.route.id,h.route.name+' · '+h.route.version+' · '+h.kept.length+'/5',state.run.plan)).join('')+'</select></label>'+
        '<div class="run-origin"><span>'+esc(route.version)+'</span><div class="source-links">'+sourceLinks(route.sources)+'</div></div>'+
        '<div class="decisions">'+card('招募',n.recruit ? heroName(n.recruit) : '五个位置已满',n.recruit ? (n.recruitGear?'现有材料可为这位队友合成'+n.recruitGear+'。':'')+(route.notes?.[n.recruit] || '当前路线尚缺这位队友。') : '继续培养已在场的队员。',n.recruit ? btn('data-add="'+esc(n.recruit)+'"','已招募，加入队伍') : '')+
        card('技能',skills ? heroName(skills.id)+' · '+skills.title : '路线目标已记录或受技能位限制',skills ? skills.detail : '可在队员记录里核对已选技能和强化。',action(skills?.id || state.team[0],'记录技能'))+
        card('合成',gear ? heroName(gear.id)+' · '+gear.name : '暂无可合成的路线目标',gear ? gear.recipe.join(' ＋ ')+'。'+(gear.worn ? '沿用已装备的'+gear.worn+'。' : '')+(gear.missing.length ? '还缺 '+gear.missing.join('、')+'。' : '材料已齐。') : '可核对装备槽，或切换备选路线。',action(gear?.id || state.team[0],'记录装备'))+
        '</div>'+gods.quick(route)+'<div class="member-records"><strong>队员记录</strong>'+state.team.filter(Boolean).map(id=>'<button type="button" class="route-member" data-record="'+esc(id)+'">'+portrait(id,true)+esc(heroName(id))+'</button>').join('')+'</div></div></section>';
    }
    function summonPanel() {
      const all = window.DS_SUMMONS || [], rules = window.DS_SUMMON_RULES;
      if (!rules || !all.length) return '';
      const catalog=window.DS_SUMMON_CATALOG || all;
      const route = context().route;
      const relevant = s => (s.leads || []).includes(state.team[0]) || (s.elements || []).some(e=>route?.element?.includes(e));
      const sorted = [...all].sort((a,b)=>Number(relevant(b))-Number(relevant(a)));
      const item = s => {
        const full=state.run.summons.length>=rules.slots;
        return '<article class="summon-entry"><div>'+face(s)+'<h3>'+esc(s.name)+'</h3><small>'+esc(s.role)+'</small></div><p>'+esc(s.desc)+'</p><p>'+esc(s.when)+'</p><small>'+esc(s.version)+'</small><div class="source-links">'+sourceLinks(s.sources)+'</div><button type="button" class="text-button" data-summon="'+esc(s.id)+'"'+(full?' disabled':'')+'>加入召唤栏</button></article>';
      };
      const face=s=>s.image ? '<img class="summon-face" loading="lazy" referrerpolicy="no-referrer" src="'+esc(s.image)+'" alt="">' : '';
      const slotList=Array.from({length:rules.slots},(_,i)=>{
        const id=state.run.summons[i],s=catalog.find(x=>x.id===id);
        return '<label class="summon-slot run-label"><span>'+(s?face(s):'')+'召唤位 '+(i+1)+'</span><select data-summon-slot="'+i+'"'+(i>state.run.summons.length?' disabled':'')+'>'+option('','空位',id || '')+catalog.map(x=>option(x.id,x.name,id)).join('')+'</select></label>';
      }).join('');
      const selectedInfo=[...new Set(state.run.summons)].map(id=>{
        const s=catalog.find(x=>x.id===id);
        return s?'<details class="run-fold"><summary>'+esc(s.name)+' · '+esc((s.skills || []).join('、'))+'</summary><p class="run-hint">'+esc(s.desc)+'</p><small>'+esc(s.version)+'</small><div class="source-links">'+sourceLinks(s.sources)+'</div></details>':'';
      }).join('');
      return '<section class="panel">'+heading('squad','堕落勇者召唤栏','已选 '+state.run.summons.length+(rules.slots?' / '+esc(rules.slots):''))+'<div class="run-inner"><p class="run-hint">'+esc(rules.text)+'</p><div class="source-links">'+sourceLinks(rules.sources)+'</div>'+
        '<div class="summon-slots">'+slotList+'</div>'+selectedInfo+'<details class="run-fold"><summary>查看 '+sorted.length+' 位人选的推荐场景</summary><div class="summon-list"><p class="run-hint">'+esc(rules.version)+'</p><p class="run-hint">'+esc(rules.skillTip)+'</p>'+sorted.map(item).join('')+'</div></details></div></section>';
    }
    function guideText(g,current) {
      const name=window.DS_BUILDS.find(r=>r.id===g.routeId)?.name || g.context;
      const title = (current?'本路线 · ':'')+name+' · '+(g.guideVersion || '');
      return '<div class="guide-example"><strong>'+esc(title)+'</strong><p>'+esc(g.recommended.join(' / '))+'</p>'+(g.optional?.length?'<p>攻略备选 · '+esc(g.optional.join(' / '))+'</p>':'')+(g.mastery?'<small>大师 · '+esc(g.mastery)+'</small>':'')+(g.note?'<p>'+esc(g.note)+'</p>':'')+'<div class="source-links">'+sourceLinks([g.source])+'</div></div>';
    }
    function routeTargets(id,route,tab) {
      const entry=window.DS_TARGETS?.[route?.id]?.[id];
      if (!entry || tab==='traits') return '';
      const targets=tab==='gear' ? entry.gear : R.goals(route,id).skills;
      if (!targets?.length) return '';
      return '<div class="guide-example target-summary"><strong>'+esc(route.name)+' · '+(tab==='gear'?'目标装备':'目标技能')+'</strong><p>'+esc(targets.join('、'))+'</p><small>'+esc(route.version)+'</small><div class="source-links">'+sourceLinks(route.sources)+'</div></div>';
    }
    function traitMark(trait,advice) {
      const preferred=advice?.recommended.includes(trait), optional=advice?.optional?.includes(trait);
      if (!preferred && !optional) return '';
      return '<span class="trait-badge '+(preferred?'preferred':'optional')+'"><span aria-hidden="true">'+(preferred?'★':'☆')+'</span> '+esc(preferred?advice.basis:'备选')+'</span>';
    }
    function traits(id,route) {
      return '<p class="run-hint">主动技从五条强化中选三条，再选大师。被动技从三条中选一条。实战示例记录最终选择。</p>'+R.catalog(id).map(s=>{
        const own=state.run.members[id]?.skills[s.name], guide=R.guideFor(s,route);
        const guides=[...(s.guides || [])].sort((a,b)=>Number(b===guide)-Number(a===guide));
        const advice=R.traitAdvice(route,id,s,state.run);
        return '<details class="run-fold trait-card"><summary>'+esc(s.name)+' <small>'+ (s.kind==='active'?'主动':'被动')+' · '+(own ? own.traits.length+'/'+R.limit(s) : s.traits.length+' 个候选')+'</small></summary><ul>'+s.traits.map(t=>'<li>'+traitMark(t,advice)+esc(t)+(own?.traits.includes(t)?' ✓ 已选':'')+'</li>').join('')+'</ul>'+
          (advice?.basis==='机制推荐' && advice.reason?'<p class="run-hint">'+esc(advice.reason)+'</p>':'')+
          (s.masteries?.length?'<p class="run-hint">大师 · '+esc(s.masteries.join(' / '))+'</p>':'')+
          (guides.length?guides.map(g=>guideText(g,g===guide)).join(''):'<p class="run-hint">尚无已核实的路线强化组合。</p>')+'<div class="source-links">'+sourceLinks([s.source])+'</div></details>';
      }).join('');
    }
    function record(id) {
      if (!state.run.members[id]) return;
      editing=id;
      const data=state.run.members[id], list=R.catalog(id), route=context().route;
      const perSkill = s=>{
        const own=data.skills[s.name], guide=R.guideFor(s,route), max=R.limit(s);
        const canLearn=R.availableSkill(s,data,list), required=s.requires?.length ? ' · 前置任一：'+s.requires.join(' / ') : '';
        let fields='';
        if (own) {
          const advice=R.traitAdvice(route,id,s,state.run);
          const rows=s.traits.map(t=>{
            const chosen=own.traits.includes(t), mark=traitMark(t,advice);
            return '<label class="trait-row'+(advice?.recommended.includes(t)?' suggested':'')+'"><input type="checkbox" data-trait="'+esc(t)+'" data-skill="'+esc(s.name)+'"'+(chosen?' checked':own.traits.length>=max?' disabled':'')+'><span class="trait-text">'+esc(t)+'</span>'+mark+(chosen?'<small class="trait-owned">已选</small>':'')+'</label>';
          });
          fields='<div class="trait-choices">'+rows.join('')+'</div>'+
            (advice?.reason && (!guide || guide.note!==advice.reason)?'<p class="trait-reason">'+esc(advice.reason)+'</p>':'')+
            (guide?guideText(guide):'')+(s.masteries?.length ? '<label class="run-label">大师<select data-mastery="'+esc(s.name)+'"'+(own.traits.length<3?' disabled':'')+'>'+option('','尚未选择',own.mastery)+s.masteries.map(x=>option(x,x+(guide?.mastery===x?'　★ 路线推荐':''),own.mastery)).join('')+'</select></label>':'');
        }
        return '<div class="skill-record"><label class="learn-skill"><input type="checkbox" data-learn="'+esc(s.name)+'"'+(own?' checked':'')+(s.initial || (!own && !canLearn)?' disabled':'')+'><b>'+esc(s.name)+'</b><small>'+(s.initial?'初始 · ':'')+(s.kind==='active'?'主动':'被动')+esc(required)+'</small>'+(own?'<small class="trait-tally">'+own.traits.length+' / '+max+(own.traits.length===max?' 已选满':' 已选')+'</small>':'')+'</label>'+fields+'</div>';
      };
      const aliases={'生命石':'生命之石','自然之理':'自然的规律','魔力石':'魔力之石','血之剑':'血剑','剑术教科书':'剑术教本','魔法理解':'魔法的理解','引力之星':'引力子之星','符文盾牌':'符文纹路盾牌','黄金盾牌':'黄金盾'};
      const gearOptions = (items,current)=>items.map(x=>option(x,aliases[x]?x+' / '+aliases[x]:x,current)).join('');
      const gearFields=data.gear.map((value,i)=>'<label class="run-label">装备 '+(i+1)+'<select data-gear="'+i+'">'+option('','空位',value)+'<optgroup label="基础材料">'+gearOptions(R.materials,value)+'</optgroup><optgroup label="合成装备">'+gearOptions(Object.keys(R.recipes),value)+'</optgroup></select></label>').join('');
      const body=modalHeader(esc(heroName(id))+' · 本局记录')+'<p class="run-hint">'+(route?'当前路线「'+esc(route.name)+'」。':'')+'★ 表示推荐，☆ 表示备选。勾选本局实际获得的强化即可保存。</p><div class="record-equipment">'+gearFields+'<label class="run-label">特殊装备<input data-special maxlength="60" value="'+esc(data.special)+'" placeholder="填写装备名"></label></div><div class="skill-records">'+list.map(perSkill).join('')+'</div>';
      showModal(body,'[data-close]');
    }
    function bag() {
      editing=null;
      showModal(modalHeader('本局剩余材料')+'<p class="run-hint">填写尚可分配的材料数量。队员身上的基础装备请填在该队员的装备槽。</p><div class="bag-grid">'+R.materials.map(m=>'<label class="run-label">'+esc(m)+'<input type="number" min="0" max="99" data-material="'+esc(m)+'" value="'+state.run.bag[m]+'"></label>').join('')+'</div>','[data-close]');
    }
    function change(el) {
      if (gods.change(el)) return;
      const d=el.dataset, member=state.run.members[editing];
      if ('plan' in d) {state.run.plan=el.value;state.route=el.value || null;state.detailRoute=null;}
      else if ('summonSlot' in d) {
        if (el.value) state.run.summons[Number(d.summonSlot)]=el.value;
        else state.run.summons.splice(Number(d.summonSlot),1);
      }
      else if ('material' in d) {state.run.bag[d.material]=el.value;}
      else if (!member) return;
      else if ('special' in d) member.special=el.value;
      else if ('gear' in d) member.gear[Number(d.gear)]=el.value;
      else if ('learn' in d) {
        if (el.checked) member.skills[d.learn]={traits:[],mastery:''};
        else {
          delete member.skills[d.learn];
          for (const s of R.catalog(editing)) if (s.requires?.length && !s.requires.some(x=>member.skills[x])) delete member.skills[s.name];
        }
      }
      else if ('trait' in d) {
        const own=member.skills[d.skill];
        if (el.checked) own.traits.push(d.trait);
        else {own.traits=own.traits.filter(t=>t!==d.trait);own.mastery='';}
      }
      else if ('mastery' in d) member.skills[d.mastery].mastery=el.value;
      else return;
      state.run=R.normalize(state.run,state.team);
      save(); render();
      if ('material' in d) el.value=state.run.bag[d.material];
      if (modal.open && ('learn' in d || 'trait' in d || 'gear' in d || 'mastery' in d)) {
        const scroll=modal.scrollTop;
        const key=['learn','trait','gear','mastery'].find(k=>k in d);
        record(editing);
        const focus=[...modal.querySelectorAll('input,select')].find(x=>key && x.dataset[key]===d[key] && (key!=='trait' || x.dataset.skill===d.skill));
        focus?.focus({preventScroll:true});modal.scrollTop=scroll;
      }
    }
    function click(d) {
      if (gods.click(d)) return true;
      if ('record' in d) record(d.record);
      else if ('bag' in d) bag();
      else if ('summon' in d) {
        state.run.summons.push(d.summon);
        state.run=R.normalize(state.run,state.team);
        const open=document.querySelector('.summon-list')?.parentElement.open;
        save();render();
        if (open) document.querySelector('.summon-list').parentElement.open=true;
        announce('召唤栏已更新');
      } else return false;
      return true;
    }
    return {panel,summonPanel,gods,traits,routeTargets,record,context,change,click};
  };
})();
