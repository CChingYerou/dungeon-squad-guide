/* B402 run records and route matching. All UI decisions read the same normalized state. */
(() => {
  'use strict';
  const materials = ['长剑', '戒指', '项链', '红宝石', '水晶', '魔法书', '盾牌'];
  const rows = [
    ['大剑','符文剑','双刃剑','血之剑','水晶剑','剑术教科书','锁链剑'],
    ['大魔法师戒指','大魔法师项链','血石戒指','水晶戒指','魔法理解','魔法盾牌'],
    ['黄金项链','血石项链','水晶项链','恶魔之眼','钢铁盾牌'],
    ['生命石','符文石板','自然之理','血石盾牌'],
    ['引力之星','魔力石','水晶盾牌'],
    ['古代之书','符文盾牌'], ['黄金盾牌']
  ];
  const recipes = Object.fromEntries(rows.flatMap((row, i) => row.map((name, j) => [name, [materials[i], materials[i+j]]])));
  const catalog = id => window.DS_SKILLS?.[id] || [];
  const limit = skill => skill.kind === 'passive' ? 1 : 3;
  const choices = (value, allowed, max) => Array.isArray(value) ? [...new Set(value.filter(x => allowed.includes(x)))].slice(0, max) : [];
  const blessingSlots = {ammo:'弹仓',nonammo:'非弹仓',protection:'加护',talent:'才能',descent:'降临'};
  function cleanBlessings(values) {
    const catalog=window.DS_GODS?.blessings || {};
    const slots=new Map(), extras=new Set();
    if (Array.isArray(values)) for (const id of values) {
      if (typeof id!=='string' || !Object.hasOwn(catalog,id)) continue;
      const slot=catalog[id].slot;
      if (Object.hasOwn(blessingSlots,slot)) slots.set(slot,id);
      else extras.add(id);
    }
    return [...slots.values(),...extras];
  }
  function godAdvice(route,run) {
    const picks=window.DS_GOD_ROUTES?.[route?.id]?.picks || [];
    const blessings=window.DS_GODS?.blessings || {};
    const owned=cleanBlessings(run.blessings);
    const activeSlots=new Map(owned.map(id=>[blessings[id].slot,id]));
    return picks.filter(p=>Object.hasOwn(blessings,p.id)).map((pick,rank)=>{
      const blessing=blessings[pick.id], have=owned.includes(pick.id);
      const incumbent=Object.hasOwn(blessingSlots,blessing.slot) && activeSlots.get(blessing.slot);
      const replaces=incumbent && incumbent!==pick.id ? blessings[incumbent] : null;
      const member=run.members[pick.hero], learned=member?.skills[pick.skill];
      const prerequisite=blessing.requires?.length && !blessing.requires.some(id=>owned.includes(id));
      const skills=catalog(pick.hero);
      const plannedSkill=pick.skill && skills.find(s=>s.name===pick.skill);
      const blockedSkill=member && plannedSkill && !learned &&
        learnedCount(skills,plannedSkill.kind,member)>=3;
      const need=pick.hero && !member ? '等待队员入队' :
        pick.skill && !learned ? '等待关键技能' :
        pick.mastery && learned?.mastery!==pick.mastery ? '等待目标大师' : '';
      let status='可选', group=0;
      if (have) {status='已持有'; group=3;}
      else if (prerequisite) {status='先取前置'; group=5;}
      else if (replaces && picks.slice(0,rank).some(p=>p.id===replaces.id)) {status='同栏备选'; group=4;}
      else if (pick.mastery && learned?.mastery && learned.mastery!==pick.mastery) {status='大师分支不同'; group=5;}
      else if (blockedSkill) {status='技能位已满'; group=5;}
      else if (pick.hero && !member && Object.keys(run.members).length===5) {status='需要调整编队'; group=5;}
      else if (need) {status=need; group=2;}
      else if (replaces) {status='换栏候选'; group=1;}
      return {pick,blessing,rank,status,group,replaces};
    }).sort((a,b)=>a.group-b.group || a.rank-b.rank);
  }
  function learnedCount(skills,kind,member) { return skills.filter(s=>s.kind===kind && member.skills[s.name]).length; }
  function normalize(raw, team) {
    const data = {members:{}, bag:{}, summons:[], blessings:cleanBlessings(raw?.blessings), plan:''};
    for (const id of team.filter(Boolean)) {
      const input = raw?.members?.[id];
      const member = data.members[id] = {skills:{}, gear:['','',''], special:''};
      const counts = {active:0, passive:0};
      for (const s of catalog(id)) {
        const record = input?.skills?.[s.name];
        if ((!s.initial && !record) || counts[s.kind] >= 3) continue;
        counts[s.kind]++;
        const traits = choices(record?.traits, s.traits || [], limit(s));
        member.skills[s.name] = {traits, mastery: traits.length === 3 && s.masteries?.includes(record?.mastery) ? record.mastery : ''};
      }
      for (let i=0; i<3; i++) {
        const item = input?.gear?.[i];
        if (materials.includes(item) || Object.hasOwn(recipes,item)) member.gear[i] = item;
      }
      if (typeof input?.special === 'string') member.special = input.special.trim().slice(0,60);
    }
    for (const m of materials) data.bag[m] = Math.max(0, Math.min(99, Math.trunc(Number(raw?.bag?.[m])) || 0));
    const summons = window.DS_SUMMON_CATALOG || window.DS_SUMMONS || [];
    if (Array.isArray(raw?.summons)) data.summons=raw.summons.filter(id=>summons.some(s=>s.id===id)).slice(0,window.DS_SUMMON_RULES?.slots || 3);
    if (window.DS_BUILDS.some(r => r.id === raw?.plan && r.lead === team[0])) data.plan = raw.plan;
    return data;
  }
  function goals(route,id) {
    if (!route?.team.includes(id)) return {skills:[],gear:[]};
    const hero = window.DS_HEROES.find(h=>h.id===id);
    const specific = window.DS_TARGETS?.[route.id]?.[id];
    const listed=specific?.skills || (hero?.skills || []).flatMap(s=>s.name.split(/\s*→\s*/));
    const documented=catalog(id).filter(s=>guideFor(s,route)).map(s=>s.name);
    return {skills:[...new Set([...listed,...documented])],
      gear:specific?.gear || (hero?.gear || []).map(g=>g.name), reason:specific?.reason || ''};
  }
  function match(route,run) {
    let score = 0;
    for (const [id,m] of Object.entries(run.members)) {
      const target = goals(route,id);
      for (const s of catalog(id)) {
        const owned = m.skills[s.name];
        if (!owned || !target.skills.includes(s.name)) continue;
        if (!s.initial) score += 2;
        const guide = guideFor(s,route);
        if (guide) {
          score += owned.traits.filter(t=>guide.recommended.includes(t)).length;
          score += owned.traits.filter(t=>guide.optional?.includes(t)).length * 0.5;
          if (owned.mastery && owned.mastery===guide.mastery) score+=2;
        }
      }
      score += [...m.gear,m.special].filter(x=>x && target.gear.includes(x)).length * 3;
    }
    for (const [i,pick] of (window.DS_GOD_ROUTES?.[route.id]?.picks || []).entries()) {
      if (run.blessings?.includes(pick.id)) score+=i===0 ? 2 : 1;
    }
    return score;
  }
  const guideFor = (skill,route) => skill?.guides?.find(g=>g.routeId===route?.id);
  function traitAdvice(route,id,skill,run) {
    if (!route) return null;
    const guide=guideFor(skill,route);
    if (guide && (guide.recommended.length || guide.optional?.length || /任意副属性/.test(guide.note))) {
      const inferred=route.original || /推演/.test(guide.guideVersion);
      return {recommended:guide.recommended,optional:guide.optional || [],basis:inferred?'机制推荐':'攻略推荐',reason:guide.note || '',mastery:guide.mastery};
    }
    const planned = skill.supplementTrait ? skill : window.GuidePanels?.memberSkills(route,id).find(s=>s.name===skill.name);
    if (planned?.supplementTrait) {
      return {recommended:[planned.supplementTrait], optional:[], basis:'机制推荐', reason:planned.supplement, mastery:planned.supplementMastery};
    }
    const advice=window.DS_inferTraits?.({route,heroId:id,skill,run});
    if (!advice) return null;
    return {recommended:choices(advice.recommended,skill.traits,limit(skill)),optional:choices(advice.optional,skill.traits,skill.traits.length),basis:'机制推荐',reason:advice.reason,mastery:guide?.mastery};
  }
  function availableSkill(s,member,all) {
    return learnedCount(all,s.kind,member) < 3 &&
      (!s.requires?.length || s.requires.some(name=>member.skills[name]));
  }
  function craft(name,member,bag) {
    const recipe = recipes[name];
    if (!recipe || member.gear.includes(name)) return;
    // One worn base can receive one ingredient. Two occupied slots cannot be merged.
    const worn = recipe.find(part=>member.gear.includes(part));
    if (!worn && member.gear.every(Boolean)) return;
    const held = {...bag};
    const needed = [...recipe];
    if (worn) needed.splice(needed.indexOf(worn),1);
    const missing = needed.filter(m=>{ if ((held[m] || 0) < 1) return true; held[m]--; return false; });
    return {recipe,missing,worn};
  }
  function next(route,team,run,plan={}) {
    const itemsFor = id => plan.gear ? plan.gear(route,id) : goals(route,id).gear.map(name=>({name}));
    const skillOrder = plan.skillOrder || [];
    const gearOrder = plan.gearOrder || [];
    const orderIndex = (order,id,name) => order.findIndex(item => item.id===id && item.name===name);
    // Unlock each phase's essentials before spending all upgrades on one skill.
    function skillWeight(id,skill,own,fallback) {
      const rank = orderIndex(skillOrder,id,skill.name);
      if (rank<0) return fallback;
      const phase = {core:0,next:1,late:2}[skillOrder[rank].tier];
      const upgrade = own && !(skill.initial && !own.traits.length) && own.traits.length < limit(skill);
      return (2*phase + Number(Boolean(upgrade))) * skillOrder.length + rank;
    }
    const candidates=route.team.filter(id=>!team.includes(id)).map(id=>{
      const ready=itemsFor(id).filter(item=>craft(item.name,{gear:['','','']},run.bag)?.missing.length===0)
        .sort((a,b)=>orderIndex(gearOrder,id,a.name)-orderIndex(gearOrder,id,b.name))[0];
      return {id,ready:ready?.name};
    });
    const proposed=team.filter(Boolean).length < 5 ? candidates.find(c=>c.ready) || candidates[0] : null;
    const recruit=proposed?.id;
    const skills = [], gear = [];
    for (const [index,id] of route.team.entries()) {
      const member = run.members[id];
      if (!member) continue;
      const list = catalog(id);
      const chosen = plan.skills ? plan.skills(route,id) : goals(route,id).skills.map(name=>list.find(s=>s.name===name)).filter(Boolean);
      for (const [rank,s] of chosen.entries()) {
        const name = s.name;
        const own = member.skills[name], guide = guideFor(s,route);
        const weight = skillWeight(id,s,own,rank+index);
        if (!own && availableSkill(s,member,list)) skills.push({id,name,title:'学习'+name,detail:s.supplement || (s.kind==='active'?'主动技能位有空位。':'被动技能位有空位。'),weight});
        else if (own) {
          const advice=traitAdvice(route,id,s,run);
          let available=(advice?.recommended || []).filter(t=>!own.traits.includes(t));
          if (!available.length) available=(advice?.optional || []).filter(t=>!own.traits.includes(t));
          if (own.traits.length < limit(s) && available.length) skills.push({id,name,title:'强化'+name,detail:advice.basis+' · '+available.join(' 或 ')+'。'+(advice.reason || ''),weight:guide || skillOrder.length ? weight : weight+4});
          else if (s.kind==='active' && own.traits.length<3 && guide?.mastery) skills.push({id,name,title:'强化'+name,detail:'再选 '+(3-own.traits.length)+' 条强化，即可留意大师「'+guide.mastery+'」。攻略没有给出剩余强化的固定选法。',weight:skillOrder.length ? weight : weight+10});
          else if (s.kind==='active' && own.traits.length===3 && !own.mastery && guide?.mastery) skills.push({id,name,title:'选择'+guide.mastery,detail:name+' 已完成三次强化，可留意这个大师选项。',weight});
        }
      }
      for (const [rank,item] of itemsFor(id).entries()) {
        const c = craft(item.name,member,run.bag);
        const priority = orderIndex(gearOrder,id,item.name);
        if (c) gear.push({...c,id,name:item.name,added:!!item.added,weight:priority<0 ? index+rank : priority});
      }
    }
    skills.sort((a,b)=>a.weight-b.weight);
    gear.sort((a,b)=>a.missing.length-b.missing.length || a.weight-b.weight);
    return {recruit,recruitGear:proposed?.ready,skill:skills[0],gear:gear[0]};
  }
  // B402 compact shares keep skill indices in the original workbook's fixed order.
  function pack(run,team) {
    const members = team.map(id=>{
      if (!id) return null;
      const m=run.members[id], skills=[];
      catalog(id).forEach((s,i)=>{
        const o=m.skills[s.name];
        if (o && (!s.initial || o.traits.length)) skills.push([i,o.traits.map(t=>s.traits.indexOf(t)),s.masteries?.indexOf(o.mastery) ?? -1]);
      });
      const items=[...materials,...Object.keys(recipes)];
      return [skills,m.gear.map(x=>items.indexOf(x)),m.special];
    });
    return {v:402,m:members,b:materials.map(x=>run.bag[x]),s:run.summons,p:run.plan,g:run.blessings};
  }
  function unpack(raw,team) {
    if (raw?.v!==402) return normalize(raw,team);
    const data={members:{},summons:raw.s,blessings:raw.g,plan:raw.p,bag:{}};
    const items=[...materials,...Object.keys(recipes)];
    team.forEach((id,i)=>{
      const input=raw.m?.[i];
      if (!id || !Array.isArray(input)) return;
      const member=data.members[id]={skills:{},gear:[],special:input[2]};
      if (Array.isArray(input[1])) member.gear=input[1].slice(0,3).map(j=>items[j]);
      if (Array.isArray(input[0])) for (const row of input[0].slice(0,10)) {
        if (!Array.isArray(row) || !Number.isInteger(row[0])) continue;
        const s=catalog(id)[row[0]];
        if (s && Array.isArray(row[1])) member.skills[s.name]={traits:row[1].slice(0,3).map(j=>s.traits[j]),mastery:s.masteries?.[row[2]]};
      }
    });
    materials.forEach((m,i)=>{data.bag[m]=raw.b?.[i];});
    return normalize(data,team);
  }
  window.DS_RUN = {materials,recipes,catalog,limit,normalize,goals,guideFor,match,next,availableSkill,pack,unpack,blessingSlots,godAdvice,traitAdvice};
})();
