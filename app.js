/* DD1 Expedition Notes — vanilla JS, no dependencies. Data in data.js (window.DD_DATA). */
(function () {
  'use strict';
  const D = window.DD_DATA;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s || '').toLowerCase().normalize('NFKC');

  // ---------- state (persisted in URL hash) ----------
  const state = {
    tab: 'quirks',
    q: { s: '', type: 'all', group: 'all', flag: 'all' },
    c: { s: '', region: 'all', item: 'all' },
    p: { region: 'ruins', diff: 'a', length: 'short', quest: '', sheet: 'v1' },
    j: { cls: 'crusader' },
    r: { cls: 'vestal', q: '', sk: '', lvl: '0', ctx: '' },
    t: { s: '', own: 'all', sec: 'all' },
    h: {},
    m: {},
    e: {},
    f: { cls: 'duelist', q: '' },
    a: { cls: 'crusader', s: '', who: 'all' },
  };
  const STORE = 'dd1-notes-state-v1';
  function readStored() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (!saved || typeof saved !== 'object') return;
      if (typeof saved.tab === 'string') state.tab = saved.tab;
      for (const g of Object.keys(state)) {
        if (typeof state[g] !== 'object' || typeof saved[g] !== 'object' || !saved[g]) continue;
        for (const f of Object.keys(state[g])) if (typeof saved[g][f] === 'string') state[g][f] = saved[g][f];
      }
    } catch (e) { /* storage blocked or corrupt: use defaults */ }
  }
  function saveState() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function readHash() {
    // A shared link (hash) beats the visitor's last view; without a hash, restore the last view.
    if (location.hash.length <= 1) { readStored(); return; }
    const h = new URLSearchParams(location.hash.slice(1));
    if (h.get('tab')) state.tab = h.get('tab');
    for (const [k, v] of h) {
      const [g, f] = k.split('.');
      if (f && typeof state[g] === 'object' && f in state[g]) state[g][f] = v;
    }
  }
  function writeHash() {
    const h = new URLSearchParams({ tab: state.tab });
    const g = state.tab[0];
    for (const [f, v] of Object.entries(state[g] || {})) {
      if (!v || v === 'all') continue;
      if (g === 'p' && (D.loadouts[state.p.region] ? f === 'quest' : f === 'length' || f === 'sheet')) continue;
      if (g === 'p' && f === 'sheet' && v === 'v1') continue;
      h.set(g + '.' + f, v);
    }
    history.replaceState(null, '', '#' + h.toString());
    saveState();
  }

  function chips(el, options, current, onPick) {
    el.innerHTML = options
      .map(([id, en, ko]) => `<button class="chip${id === current ? ' on' : ''}" data-id="${esc(id)}">${esc(en)}${ko ? `<small>${esc(ko)}</small>` : ''}</button>`)
      .join('');
    const on = el.querySelector('.on');
    if (on && el.classList.contains('rail') && el.scrollWidth > el.clientWidth) {
      const l = on.offsetLeft - el.offsetLeft;
      if (l < el.scrollLeft || l + on.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollLeft = Math.max(0, l - 24);
    }
    el.onclick = (e) => {
      const b = e.target.closest('.chip');
      if (b) onPick(b.dataset.id);
    };
  }

  // ---------- QUIRKS ----------
  const TYPES = [['all', 'All', '전체'], ['positive', 'Positive', '긍정'], ['negative', 'Negative', '부정'], ['disease', 'Disease', '질병']];
  const GROUPS = [
    ['all', 'All groups', '모든 분류'],
    ['pair', 'Paired', '짝 기벽'],
    ['independent', 'Independent', '독립'],
    ['forced', 'Curio compulsion', '강제 상호작용'],
    ['treatment', 'Town activity', '마을 시설 제한'],
    ['corvid', 'Corvid', '까마귀 (슈리커)'],
    ['prismatic', 'Prismatic', '프리즘 (CoM)'],
    ['disease', 'Disease', '일반 질병'],
    ['curse', 'Crimson Curse', '핏빛 저주'],
  ];
  const FLAGS = [['all', 'Any', '전체'], ['must', '★★ Must lock', '필수 잠금'], ['lock', '★ Lock-worthy', '필수+추천 잠금'], ['nolock', '✗ Not worth a lock', '잠금 비추'], ['cure', '✚ Treat ASAP', '최우선 치료'],
    ['soon', '◆ Treat soon', '여유 될 때 치료'], ['minor', '○ Can ignore', '무시 가능'], ['base', 'Base game only', '본편만'], ['dlc', 'DLC only', 'DLC만']];
  const PTIER = { must: ['must', '★★ 필수 잠금 Must lock'], rec: ['lock', '★ 추천 잠금 Lock if it fits'], ok: ['okq', '△ 상황부 Situational'], no: ['nolock', '✗ 잠금 비추 Not worth a lock'], auto: ['okq', '◇ 자동 잠금 Auto-locked'] };
  const TIER = { 1: ['cure', '✚ 최우선 치료 Treat ASAP'], 2: ['soon', '◆ 여유 될 때 치료 Treat soon'], 3: ['minor', '○ 무시 가능 Can ignore'] };
  const CLS = Object.fromEntries((D.classes || []).map((c) => [c.id, c]));
  const QBY = Object.fromEntries(D.quirks.map((q) => [q.name, q]));
  const DLC = { CoM: 'The Color of Madness', CC: 'The Crimson Court' };
  const GROUP_KO = Object.fromEntries(GROUPS.map(([id, en, ko]) => [id, ko]));
  const TYPE_KO = { positive: '긍정', negative: '부정', disease: '질병' };

  const quirkText = (q) => norm([q.name, q.ko, q.effects_en, q.effects_ko, q.pair, q.note_ko, GROUP_KO[q.group], TYPE_KO[q.type], q.dlc && DLC[q.dlc]].join(' '));
  D.quirks.forEach((q) => (q._t = quirkText(q)));

  function renderQuirks() {
    const st = state.q;
    chips($('#q-type'), TYPES, st.type, (v) => { st.type = v; update(); });
    chips($('#q-group'), GROUPS, st.group, (v) => { st.group = v; update(); });
    chips($('#q-flags'), FLAGS, st.flag, (v) => { st.flag = v; update(); });
    const terms = norm(st.s).split(/\s+/).filter(Boolean);
    const list = D.quirks.filter((q) => {
      if (st.type !== 'all' && q.type !== st.type) return false;
      if (st.group !== 'all' && q.group !== st.group) return false;
      if (st.flag === 'lock' && !q.lock_en) return false;
      if (st.flag === 'must' && q.ptier !== 'must') return false;
      if (st.flag === 'nolock' && q.ptier !== 'no') return false;
      if (st.flag === 'cure' && q.tier !== 1) return false;
      if (st.flag === 'soon' && q.tier !== 2) return false;
      if (st.flag === 'minor' && q.tier !== 3) return false;
      if (st.flag === 'base' && q.dlc) return false;
      if (st.flag === 'dlc' && !q.dlc) return false;
      return terms.every((t) => q._t.includes(t));
    });
    $('#q-count').textContent = `${list.length} / ${D.quirks.length}개 표시`;
    $('#q-list').innerHTML = list.length
      ? list.map(quirkCard).join('')
      : '<p class="empty">결과가 없습니다. No matches.</p>';
  }
  function quirkCard(q) {
    const tags = [
      `<span class="tag">${TYPE_KO[q.type]} · ${esc(GROUP_KO[q.group])}</span>`,
      q.dlc ? `<span class="tag dlc">${esc(DLC[q.dlc])}</span>` : '',
      q.ptier ? `<span class="tag ${PTIER[q.ptier][0]}">${PTIER[q.ptier][1]}</span>` : '',
      q.tier ? `<span class="tag ${TIER[q.tier][0]}">${TIER[q.tier][1]}</span>` : '',
    ].join('');
    const extra = q.note_ko || '';
    const why = q.tier ? [q.why_ko, q.why_en] : q.ptier ? [q.pwhy_ko, q.pwhy_en] : null;
    const cls = (q.classes || []).filter((id) => CLS[id]);
    return `<article class="card ${q.type}">
      <h3>${esc(q.name)}<span class="ko">${esc(q.ko)}</span></h3>
      <div class="meta">${tags}</div>
      <p class="eff en">${esc(q.effects_en)}</p>
      <p class="eff kor">${esc(q.effects_ko)}</p>
      ${why ? `<p class="why">${esc(why[0])}<small>${esc(why[1])}</small></p>` : ''}
      ${extra ? `<p class="note-line">${esc(extra)}</p>` : ''}
      ${cls.length || q.pair ? '<div class="card-foot">' : ''}
      ${cls.length ? `<p class="pair">잠그면 좋은 직업 Good on: ${cls.map((id) => `<button data-cls="${id}">${esc(CLS[id].en)} <small>${esc(CLS[id].ko)}</small></button>`).join(', ')}</p>` : ''}
      ${q.pair ? `<p class="pair">반대 기벽 Opposite: <button data-pair="${esc(q.pair)}">${esc(q.pair)}</button></p>` : ''}
      ${cls.length || q.pair ? '</div>' : ''}
    </article>`;
  }
  $('#q-list').addEventListener('click', (e) => {
    const c = e.target.closest('[data-cls]');
    if (c) { state.j.cls = c.dataset.cls; state.tab = 'jobs'; update(); window.scrollTo(0, 0); return; }
    const b = e.target.closest('[data-pair]');
    if (!b) return;
    Object.assign(state.q, { s: b.dataset.pair, type: 'all', group: 'all', flag: 'all' });
    $('#q-search').value = b.dataset.pair;
    update();
  });

  // ---------- CLASS PICKS ----------
  function pickRow(x, kind) {
    const q = QBY[x.q];
    const t = q && q.tier ? ` <span class="tag ${TIER[q.tier][0]}">${TIER[q.tier][1].replace(/ [A-Z].*$/, '')}</span>` : '';
    return `<li class="${kind}"><button class="qlink" data-q="${esc(x.q)}">${esc(x.q)}</button> <span class="ko">${esc(q ? q.ko : '')}</span>${t}
      <span class="eff-inline">${esc(q ? q.effects_en : '')}${q ? ` · ${esc(q.effects_ko)}` : ''}</span>
      ${x.ko || x.en ? `<span class="why-inline">${esc(x.ko)}${x.en ? ` <small>${esc(x.en)}</small>` : ''}</span>` : ''}
      <span class="src">[${esc(x.src)}]</span></li>`;
  }
  function renderJobs() {
    const st = state.j;
    if (!CLS[st.cls]) st.cls = D.classes[0].id;
    chips($('#j-cls'), D.classes.map((c) => [c.id, c.en, c.ko]), st.cls, (v) => { st.cls = v; update(); });
    const c = CLS[st.cls];
    const byT = (t) => D.quirks.filter((q) => q.ptier === t);
    const groups = (t) => { const m = new Map(); for (const q of byT(t)) { const k = q.pwhy_ko; if (!m.has(k)) m.set(k, []); m.get(k).push(q); } return [...m]; };
    const tierGrouped = (t, title, cls) => `<div class="card ${cls}"><h4>${title}</h4><ul class="plist">${groups(t).map(([why, qs]) => `<li class="${t === 'no' ? 'bad' : 'good'}">${qs.map((q) => `<button class="qlink" data-q="${esc(q.name)}">${esc(q.name)}</button> <span class="ko">${esc(q.ko)}</span>`).join(', ')}<span class="why-inline">${esc(why)}<small>${esc(qs[0].pwhy_en)}</small></span></li>`).join('')}</ul></div>`;
    const mustL = c.lock.filter((x) => x.must), recL = c.lock.filter((x) => !x.must);
    const worst = D.quirks.filter((q) => q.tier === 1);
    $('#j-body').innerHTML = `
      <div class="card class-head"><h3>${esc(c.en)}<span class="ko">${esc(c.ko)}</span></h3>
        <p class="eff en">${esc(c.role_en)}</p><p class="eff kor">${esc(c.role_ko)}</p>
        ${c.tip_ko ? `<p class="why">${esc(c.tip_ko)}<small>${esc(c.tip_en)}</small></p>` : ''}
        ${c.recruit && c.recruit.rec ? `<p class="skills-rec"><b>추천 전투 스킬 4개 Recommended skills:</b> ${c.recruit.rec.map(esc).join(' · ')}<small>${esc(c.recruit.rec_ko)} ${esc(c.recruit.rec_en)}</small></p>` : ''}</div>
      <div class="picks">
        <div class="card positive"><h4>★★ 필수 잠금 Must lock</h4><ul class="plist">${mustL.map((x) => pickRow(x, 'good')).join('')}</ul>
          <h4>★ 추천 잠금 Recommended</h4><ul class="plist">${recL.map((x) => pickRow(x, 'good')).join('')}</ul>
          ${(c.skip || []).length ? `<h4>✗ 이 직업엔 잠금 비추 Not worth a lock here</h4><ul class="plist">${c.skip.map((x) => pickRow(x, 'bad')).join('')}</ul>` : ''}</div>
        <div class="card negative"><h4>✚ Avoid / remove 피하거나 지울 기벽</h4>
          <ul class="plist">${c.avoid.map((x) => pickRow(x, 'bad')).join('')}</ul>
          <p class="note-line">+ 모든 직업 공통 최우선 치료 (All classes, treat ASAP): ${worst.map((q) => `<button class="qlink" data-q="${esc(q.name)}">${esc(q.name)}</button>`).join(', ')}</p></div>
      </div>
      <h3 class="section-h">공통 긍정 기벽 잠금 등급 <small>Positive quirk lock tiers, all classes</small></h3>
      <p class="legend">요양원 잠금은 영웅당 3개까지라 "항상 작동하는가"가 기준이에요. 직업별 추천이 위 등급보다 우선해요.</p>
      <div class="picks">
        ${tierGrouped('must', '★★ 필수 잠금 Must lock', 'positive')}
        ${tierGrouped('rec', '★ 추천 잠금: 역할에 맞으면 Lock if it fits the role', 'positive')}
        ${tierGrouped('ok', '△ 상황부: 유지는 좋지만 잠금은 후순위 Situational', '')}
        ${tierGrouped('no', '✗ 잠금 비추천 Not worth a lock', 'negative')}
      </div>`;
  }
  $('#j-body').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]');
    if (!b) return;
    Object.assign(state.q, { s: b.dataset.q, type: 'all', group: 'all', flag: 'all' });
    $('#q-search').value = b.dataset.q;
    state.tab = 'quirks';
    update();
    window.scrollTo(0, 0);
  });

  // ---------- RECRUIT SCORE ----------
  // Raw points per quirk/skill are judgement calls. The shown 0-100 score is a percentile against
  // simulated fresh (level 0) Stage Coach recruits of the same class, so a good fresh recruit can reach the top.
  const RW = { classLock: 10, univLock: 8, pos: 3, minorPos: 1, tier1: -15, tier2: -7, tier3: -2, classAvoid: -5, offRole: -1,
    disease: -8, curse: -15, coreMissing: -2 };
  const RX = { level: 10, newClass: 5, smallRoster: 5 }; // added on the 0-100 scale, kept apart from the percentile
  const RECRUIT_AT = 65, SKIP_BELOW = 35;
  const MELEE_Q = ['Slugger', 'Precise Striker', 'Natural Swing'], RANGED_Q = ['Unerring', 'Eagle Eye', 'Natural Eye'];
  const MELEE_NEG = ['Torn Rotator', 'Weak Grip'], RANGED_NEG = ['Scattering', 'Lazy Eye', 'Flawed Release'];
  const MINOR_POS = /Gambler|Tinker|Scrounger|Explorer|Nymphomania|Meditator|Musical|Gothic|Spiritual|Back Tracker|Twilight Dreamer/;
  const REXAMPLES = [
    ['Arundel', 'vestal', ['Thick Blooded', 'Fear of Beasts', 'Hylomania'], [0, 1, 3, 6], 's'],
    ['Tournebulle', 'vestal', ["Healer's Gift", 'Eldritch Slayer', 'Nervous', 'Shocker'], [2, 3, 4, 6], 's'],
    ['Pont', 'houndmaster', ['Second Wind', 'Robust', 'Bloodthirsty'], [0, 4, 5, 6], 'ns'],
    ['Mont-Canisi', 'highwayman', ['Weald Scrounger', 'Nocturnal', 'Light Sensitive'], [1, 3, 5, 6], 's'],
    ['Tourlaville', 'occultist', ['Balanced', 'God Fearing'], [2, 3, 4, 5], 'ns'],
    ['Mathan', 'occultist', ['Skilled Gambler', 'Fear of Unholy'], [0, 3, 4, 5], 'ns'],
    ['Corbet', 'shieldbreaker', ['Balanced', 'Unyielding', 'Deviant Tastes'], [0, 1, 2, 6], 'ns'],
    ['Sigman', 'arbalest', ['Ruins Adventurer', 'Ascetic', 'Germophobe'], [0, 3, 4, 6], 'ns'],
    ['Chartres', 'duelist', ['Musical', 'Natural Eye', 'Paranormania', 'Thin Blooded'], [0, 1, 2, 3, 4, 5, 6], 'ns'],
    ['Mallory', 'occultist', ['Tough', 'Claustrophobia', 'Winded'], [0, 3, 5, 6], 's'],
    ['Thibault', 'runaway', ['Beast Hater', 'Ruins Explorer', 'Claustrophobia'], [0, 1, 4, 5], 'n'],
    ['Brimou', 'duelist', ['Nymphomania', 'Hard Noggin', 'Automatonophobia', 'Enlightened'], [0, 1, 2, 3, 4, 5, 6], 'n'],
    ['Grimoult', 'hellion', ['Warrens Adventurer', 'Egomania'], [0, 3, 4, 5], 'n'],
    ['Vaubadon', 'flagellant', ['Beast Hater', 'Unholy Hater', 'The Yips'], [0, 2, 5, 6], 'n'],
    ['Pont', 'antiquarian', ['Luminous', 'Curious'], [2, 3, 4, 6], 'n'],
    ['Grancourt', 'runaway', ['Evasive', 'Precise Striker', 'Scientific'], [0, 2, 4, 5], ''],
    ['Mallilie', 'musketeer', ['Ruins Adventurer', 'Gambler'], [0, 1, 3, 4], 'n'],
    ['Faintree', 'bounty_hunter', ['Fated', 'Plutomania', 'Deviant Tastes'], [0, 2, 3, 4], 'n'],
    ['Paumera', 'flagellant', ['Back Tracker', 'Fear of Eldritch'], [0, 1, 2, 6], ''],
    ['Tirel', 'flagellant', ['Hard Noggin', 'Weapon Tinker', 'Mercurial', 'Nocturnal'], [0, 1, 4, 6], ''],
    ['Tourneville', 'abomination', ['Quickdraw', 'Second Wind', 'Satanophobia'], [], 'n'],
    ['Baudry', 'vestal', ['Evasive', 'Quick Reflexes', 'Gambler'], [0, 2, 3, 6], ''],
    ['Dacre', 'antiquarian', ['Evasive', 'Necromania'], [1, 4, 5, 6], 'n'],
    ['Hendry', 'highwayman', ['Gothic', 'Antsy'], [0, 1, 4, 5], ''],
  ];
  function quirkPts(c, n) {
    const q = QBY[n], kind = (c.recruit && c.recruit.kind) || 'hybrid';
    if (q.type === 'disease') return q.group === 'curse' ? [RW.curse, '핏빛 저주'] : [RW.disease, '질병: 요양원 치료비 필요'];
    if (q.type === 'positive') {
      if ((kind === 'ranged' && MELEE_Q.includes(n)) || (kind === 'melee' && RANGED_Q.includes(n))) return [0, '이 직업 공격 방식에 적용 안 됨'];
      if (c.lock.some((x) => x.q === n)) return [RW.classLock, '이 직업 추천 잠금'];
      if (q.lock_en && !(kind === 'hybrid' && (MELEE_Q.includes(n) || RANGED_Q.includes(n)))) return [RW.univLock, '공통 추천 잠금'];
      if (q.ptier === 'no' || MINOR_POS.test(n)) return [RW.minorPos, '잠금 비추 등급: 지역·마을·특정 조건 한정 효과'];
      return [RW.pos, '일반 긍정 기벽'];
    }
    if ((kind === 'ranged' && MELEE_NEG.includes(n)) || (kind === 'melee' && RANGED_NEG.includes(n))) return [RW.offRole, '이 직업엔 거의 영향 없음'];
    let pts = q.tier === 1 ? RW.tier1 : q.tier === 2 ? RW.tier2 : RW.tier3;
    let why = q.tier === 1 ? '✚ 최우선 치료 등급' : q.tier === 2 ? '◆ 여유 될 때 치료 등급' : '○ 무시 가능 등급';
    if (c.avoid.some((x) => x.q === n)) { pts += RW.classAvoid; why += ' + 이 직업이 피할 기벽'; }
    return [pts, why];
  }
  const missingCore = (R, skillIdx) => {
    if (!R.core) return [];
    const have = new Set(skillIdx.map((i) => R.skills[i]));
    return R.core.filter((k) => !have.has(k));
  };
  // Fresh recruit model: level 0, 1-2 positive and 1-2 negative quirks drawn at random from the
  // ordinary pools, 4 of 7 combat skills unlocked. Deterministic RNG so the numbers don't jump.
  const POS_POOL = D.quirks.filter((q) => q.type === 'positive' && ['pair', 'independent'].includes(q.group) && q.name !== 'Twilight Dreamer').map((q) => q.name);
  const NEG_POOL = D.quirks.filter((q) => q.type === 'negative' && ['pair', 'independent', 'forced', 'treatment'].includes(q.group) && q.name !== 'Shard Mercenary').map((q) => q.name);
  const SIM = {};
  function simFor(clsId) {
    if (SIM[clsId]) return SIM[clsId];
    const c = CLS[clsId], R = c.recruit || {};
    let seed = 12345;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    const pick = (arr, k) => { const a = arr.slice(), out = []; while (out.length < k) out.push(a.splice(Math.floor(rnd() * a.length), 1)[0]); return out; };
    const raws = [];
    for (let i = 0; i < 4000; i++) {
      const qs = pick(POS_POOL, 1 + Math.floor(rnd() * 2)).concat(pick(NEG_POOL, 1 + Math.floor(rnd() * 2)));
      const sk = R.skills ? pick([0, 1, 2, 3, 4, 5, 6], 4) : [];
      raws.push(qs.reduce((a, n) => a + quirkPts(c, n)[0], 0) + missingCore(R, sk).length * RW.coreMissing);
    }
    raws.sort((a, b) => a - b);
    const pv = POS_POOL.map((n) => quirkPts(c, n)[0]).sort((a, b) => b - a);
    const nv = NEG_POOL.map((n) => quirkPts(c, n)[0]).sort((a, b) => a - b);
    const max = pv[0] + pv[1] + nv[nv.length - 1];
    const min = nv[0] + nv[1] + (R.core ? R.core.length * RW.coreMissing : 0) + Math.min(pv[pv.length - 1], 0);
    return (SIM[clsId] = { raws, max, min, median: raws[raws.length >> 1] });
  }
  function recruitScore(clsId, names, skillIdx, lvl, ctx) {
    const c = CLS[clsId], R = c.recruit || {};
    const rows = [];
    for (const n of names) if (QBY[n]) { const [p, w] = quirkPts(c, n); rows.push([`${n} ${QBY[n].ko}`, p, w]); }
    const miss = missingCore(R, skillIdx);
    if (miss.length) rows.push([`핵심 스킬 없음 Missing: ${miss.join(', ')}`, miss.length * RW.coreMissing, '길드에서 배울 수 있음 (골드)']);
    const raw = rows.reduce((a, r) => a + r[1], 0);
    const sim = simFor(clsId);
    let below = 0, eq = 0;
    for (const x of sim.raws) { if (x < raw) below++; else if (x === raw) eq++; }
    const pct = Math.round((100 * (below + eq / 2)) / sim.raws.length);
    const extra = [];
    if (lvl > 0) extra.push([`결의 레벨 ${lvl} Resolve level`, lvl * RX.level, '레벨업 비용·시간 절약']);
    if (ctx.includes('n')) extra.push(['로스터에 없는 직업 New class', RX.newClass, '파티 조합 선택지 증가']);
    if (ctx.includes('s')) extra.push(['로스터 8명 미만 Small roster', RX.smallRoster, '교대·요양원 보낼 인원 필요']);
    const total = Math.max(0, Math.min(100, pct + extra.reduce((a, r) => a + r[1], 0)));
    const verdict = total >= RECRUIT_AT ? ['go', '영입 Recruit'] : total >= SKIP_BELOW ? ['hold', '보류: 자리·인원 상황 보고 결정 Hold'] : ['skip', '거르기 Skip'];
    return { rows, raw, pct, extra, total, verdict, sim };
  }
  function renderRecruit() {
    const st = state.r;
    if (!CLS[st.cls]) st.cls = 'vestal';
    const c = CLS[st.cls], R = c.recruit || {};
    chips($('#r-cls'), D.classes.map((x) => [x.id, x.en, x.ko]), st.cls, (v) => { st.cls = v; st.sk = ''; update(); });
    const names = st.q ? st.q.split('|').filter((n) => QBY[n]) : [];
    const sk = st.sk ? st.sk.split('').map(Number).filter((i) => R.skills && i < R.skills.length) : [];
    const lvl = Math.max(0, Math.min(6, parseInt(st.lvl, 10) || 0));
    $('#r-quirks').innerHTML = names.map((n) => `<button class="chip qtok ${QBY[n].type}" data-rm="${esc(n)}">${esc(n)} <small>${esc(QBY[n].ko)}</small> ✕</button>`).join('') || '<span class="count">아직 추가한 기벽 없음</span>';
    $('#r-skills').innerHTML = R.skills
      ? R.skills.map((k, i) => `<button class="chip${sk.includes(i) ? ' on' : ''}${(R.core || []).includes(k) ? ' core' : ''}" data-sk="${i}">${esc(k)}${(R.core || []).includes(k) ? ' <small>핵심</small>' : ''}</button>`).join('')
      : '<span class="count">이 직업은 스킬 데이터가 없어 스킬 점수를 빼고 계산해요.</span>';
    $('#r-lvl').value = String(lvl);
    $('#r-new').checked = st.ctx.includes('n');
    $('#r-small').checked = st.ctx.includes('s');
    const res = recruitScore(st.cls, names, sk, lvl, st.ctx);
    $('#r-result').innerHTML = `<div class="score ${res.verdict[0]}"><b>${res.total}</b><span>${esc(res.verdict[1])}<small>0레벨 ${esc(c.ko)} 신병 100명 중 약 ${res.pct}명보다 나음 (원점수 ${res.raw > 0 ? '+' : ''}${res.raw}, 이 직업 신병 중앙값 ${res.sim.median}, 이론상 ${res.sim.min}~+${res.sim.max})</small></span></div>
      <table class="breakdown"><tbody>
      ${res.rows.map(([l, p, w]) => `<tr><td>${esc(l)}<small>${esc(w)}</small></td><td class="${p > 0 ? 't1' : p < 0 ? 't-1' : 't0'}">${p > 0 ? '+' : ''}${p}</td></tr>`).join('') || '<tr><td>기벽·스킬 감점 없음</td><td class="t0">0</td></tr>'}
      <tr class="sub"><td>신병 대비 백분위 Percentile vs fresh recruits<small>원점수 ${res.raw} → 0레벨 신병 4,000명 시뮬레이션 중 ${res.pct}번째 백분위</small></td><td>${res.pct}</td></tr>
      ${res.extra.map(([l, p, w]) => `<tr><td>${esc(l)}<small>${esc(w)}</small></td><td class="t1">+${p}</td></tr>`).join('')}
      </tbody></table>`;
  }
  (function wireRecruit() {
    const list = $('#r-qlist');
    list.innerHTML = D.quirks.map((q) => `<option value="${esc(q.name)}">${esc(q.ko)}</option>`).join('');
    const byKo = Object.fromEntries(D.quirks.map((q) => [norm(q.ko), q.name]));
    const byEn = Object.fromEntries(D.quirks.map((q) => [norm(q.name), q.name]));
    const add = () => {
      const raw = $('#r-qin').value.split(/[,/]/).map((x) => norm(x.trim())).filter(Boolean);
      const cur = state.r.q ? state.r.q.split('|') : [];
      for (const r of raw) { const n = byEn[r] || byKo[r]; if (n && !cur.includes(n)) cur.push(n); }
      state.r.q = cur.join('|'); $('#r-qin').value = ''; update();
    };
    $('#r-add').addEventListener('click', add);
    $('#r-qin').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    $('#r-qin').addEventListener('change', () => { if (byEn[norm($('#r-qin').value)]) add(); });
    $('#r-quirks').addEventListener('click', (e) => {
      const b = e.target.closest('[data-rm]'); if (!b) return;
      state.r.q = state.r.q.split('|').filter((n) => n !== b.dataset.rm).join('|'); update();
    });
    $('#r-skills').addEventListener('click', (e) => {
      const b = e.target.closest('[data-sk]'); if (!b) return;
      const i = b.dataset.sk, cur = state.r.sk.split('').filter(Boolean);
      state.r.sk = (cur.includes(i) ? cur.filter((x) => x !== i) : cur.concat(i)).sort().join(''); update();
    });
    $('#r-lvl').addEventListener('change', (e) => { state.r.lvl = e.target.value; update(); });
    const ctx = () => { state.r.ctx = ($('#r-new').checked ? 'n' : '') + ($('#r-small').checked ? 's' : ''); update(); };
    $('#r-new').addEventListener('change', ctx); $('#r-small').addEventListener('change', ctx);
    $('#r-clear').addEventListener('click', () => { Object.assign(state.r, { q: '', sk: '', lvl: '0' }); update(); });
    $('#r-examples').innerHTML = REXAMPLES.map(([n, cls], i) => `<button class="chip" data-ex="${i}">${esc(n)} <small>${esc(CLS[cls] ? CLS[cls].ko : cls)}</small></button>`).join('');
    $('#r-examples').addEventListener('click', (e) => {
      const b = e.target.closest('[data-ex]'); if (!b) return;
      const [, cls, qs, sk, ctx] = REXAMPLES[b.dataset.ex];
      // ctx = roster context when each recruit appeared (n: new class, s: roster under 8).
      Object.assign(state.r, { cls, q: qs.join('|'), sk: sk.join(''), lvl: '0', ctx });
      update();
    });
    $('#r-weights').textContent = `원점수 가중치 Raw weights: 직업 추천 잠금 +${RW.classLock} · 공통 추천 잠금 +${RW.univLock} · 일반 긍정 +${RW.pos} · 한정 효과 긍정 +${RW.minorPos} · ✚ ${RW.tier1} · ◆ ${RW.tier2} · ○ ${RW.tier3} · 직업이 피할 기벽 추가 ${RW.classAvoid} · 공격 방식 안 맞는 부정 ${RW.offRole} · 질병 ${RW.disease} · 핏빛 저주 ${RW.curse} · 핵심 스킬 없음 ${RW.coreMissing}/개. 점수 = 같은 직업 0레벨 신병(긍정 1~2개, 부정 1~2개 무작위, 스킬 7개 중 4개) 4,000명 중 백분위, 그 위에 레벨 +${RX.level}/레벨 · 새 직업 +${RX.newClass} · 로스터 8명 미만 +${RX.smallRoster} (최대 100). 기준: ${RECRUIT_AT}점 이상 영입, ${SKIP_BELOW}~${RECRUIT_AT - 1} 보류, ${SKIP_BELOW}점 미만 거르기.`;
  })();

  // ---------- CURIOS ----------
  const REGIONS = ['all', 'ruins', 'warrens', 'weald', 'cove', 'courtyard', 'farmstead', 'shared', 'special'];
  const REGION_EN = { all: 'All', ruins: 'Ruins', warrens: 'Warrens', weald: 'Weald', cove: 'Cove', courtyard: 'Courtyard', farmstead: 'Farmstead', shared: 'Any base region', special: 'Special / Quest' };
  const regionKo = (r) => (r === 'all' ? '전체' : D.regionKo[r]);
  const ACT = D.activators;
  const BASE = ['ruins', 'warrens', 'weald', 'cove'];

  const score = (o) => o.outcomes.reduce((s, x) => s + x.chance * x.tone, 0);
  D.curios.forEach((c) => {
    const bare = c.options.find((o) => o.activator === 'nothing');
    const bareScore = bare ? score(bare) : -Infinity;
    let best = null;
    for (const o of c.options) {
      if (o.activator === 'nothing') continue;
      const s = score(o);
      if (s > 0 && s > bareScore + 20 && (!best || s > score(best))) best = o;
    }
    c._best = best && best.activator;
    c._t = norm([c.name, c.ko, REGION_EN[c.region], D.regionKo[c.region], c.where, c.where_ko].join(' '));
  });
  const inRegion = (c, r) => r === 'all' || c.region === r || (c.region === 'shared' && BASE.includes(r));

  function renderCurios() {
    const st = state.c;
    chips($('#c-region'), REGIONS.map((r) => [r, REGION_EN[r], regionKo(r)]), st.region, (v) => { st.region = v; update(); });
    const items = ['all', ...Object.keys(ACT).filter((a) => a !== 'nothing')];
    chips($('#c-item'), items.map((a) => (a === 'all' ? ['all', 'Any item', '아이템 무관'] : [a, ACT[a].en, ACT[a].ko])), st.item, (v) => { st.item = v; update(); });
    const terms = norm(st.s).split(/\s+/).filter(Boolean);
    const list = D.curios.filter((c) => inRegion(c, st.region)
      && (st.item === 'all' || c.options.some((o) => o.activator === st.item))
      && terms.every((t) => c._t.includes(t)));
    $('#c-count').textContent = `${list.length}개 큐리오`;
    $('#c-list').innerHTML = list.length ? list.map(curioCard).join('') : '<p class="empty">결과가 없습니다. No matches.</p>';
  }
  function curioCard(c) {
    const reg = c.region === 'shared' ? '모든 기본 지역 Any base region' : `${REGION_EN[c.region]} ${D.regionKo[c.region]}`;
    const opts = c.options.map((o) => {
      const a = ACT[o.activator] || { en: o.activator, ko: '' };
      const isBest = c._best === o.activator;
      const hi = state.c.item !== 'all' && state.c.item === o.activator;
      return `<div class="opt${isBest || hi ? ' best' : ''}">
        <div class="opt-h">${isBest ? '<span class="star">★</span>' : ''}${esc(a.en)}<span class="ko">${esc(a.ko)}</span></div>
        <ul class="outs">${o.outcomes.map((x) => `<li><span class="pct">${fmtPct(x.chance)}</span><span class="lbl t${x.tone}">${x.tone > 0 ? '▲' : x.tone < 0 ? '▼' : '●'} ${esc(x.label)}${x.amount ? ` ×${x.amount}` : ''}<small>${esc(x.ko)}</small></span></li>`).join('')}</ul>
      </div>`;
    }).join('');
    return `<article class="card" id="curio-${esc(c.id)}">
      <h3>${esc(c.name)}<span class="ko">${esc(c.ko)}</span></h3>
      <div class="meta"><span class="tag">${esc(reg)}</span>${c.dlc ? `<span class="tag dlc">${esc(DLC[c.dlc === 'crimson-court' ? 'CC' : 'CoM'])}</span>` : ''}</div>
      ${c.where ? `<p class="where">${esc(c.where)}<br>${esc(c.where_ko || '')}</p>` : ''}
      ${opts}
      ${c.seen ? `<p class="where">✔ ${esc(c.seen_ko || c.seen)}</p>` : ''}
      ${c.unsure ? `<p class="warn">⚠ ${esc(c.unsure_ko || c.unsure)}</p>` : ''}
    </article>`;
  }
  const fmtPct = (n) => (Math.round(n * 10) / 10) + '%';

  // ---------- PROVISIONS ----------
  const P_REGIONS = ['ruins', 'warrens', 'weald', 'cove', 'courtyard', 'farmstead'];
  const LENGTHS = [['short', 'Short', '짧은 원정'], ['medium', 'Medium', '중간 원정'], ['long', 'Long', '긴 원정']];
  const ORDER = ['food', 'torches', 'shovels', 'bandages', 'antivenoms', 'herbs', 'holyWaters', 'keys', 'laudanum', 'theBlood', 'firewood'];
  const SHEETS = [['v1', 'Classic sheet', '기존 수량'], ['now', 'Current sheet', '최신 시트 수량']];
  const BASIS = { community: ['Community', '커뮤니티 권장', 'basis-c'], estimate: ['Estimate', '추정치', 'basis-e'] };
  const ITEM_ACT = { food: 'food', torches: 'torch', shovels: 'shovel', bandages: 'bandage', antivenoms: 'antivenom', herbs: 'medicinalHerb', holyWaters: 'holyWater', keys: 'skeletonKey', laudanum: 'laudanum', firewood: null, theBlood: 'theBlood' };

  // Tips: base regions from Darkest Companion v1 (community), DLC from wiki.gg / gamepressure, translated.
  const T = (en, ko) => ({ en, ko });
  const TIPS = {
    ruins: {
      good: [T('Blight: low resist', '중독(Blight) 잘 먹힘'), T('Crusader: extra DMG vs Unholy', '성전사: 불경 상대 추가 피해'), T('Direct damage: few high-PROT enemies', '직접 피해: 방어 높은 적이 적음')],
      bad: [T('Bleeds: high resist', '출혈: 저항 높음')],
      danger: [T('Bone Spearman at low ranks', '뒷열의 해골 창병'), T('Stress dealers: Bone Courtier, Cultist Acolyte, Madman', '스트레스 딜러: 해골 궁정인, 광신도 수습생, 광인'), T('Books and bookshelves: high risk of bad outcome', '책·책장: 나쁜 결과 확률 높음')],
    },
    warrens: {
      good: [T('Bleed: low resist', '출혈 잘 먹힘'), T('Houndmaster: extra DMG vs Beast', '조련사: 야수 상대 추가 피해'), T('Scouting: specific map layouts', '정찰: 독특한 맵 구조')],
      bad: [T('Blight: high resist', '중독: 저항 높음')],
      danger: [T('Swinetaur, especially in the back rows', '돼지타우로스(Swinetaur), 특히 뒷열'), T('Swine Chopper: high bleed, hard to kill', '돼지 도살꾼: 강한 출혈, 잘 안 죽음')],
    },
    weald: {
      good: [T('Bandages: many curios + bleed enemies', '붕대: 큐리오·출혈 적이 많음'), T('Antivenom: many curios + blight enemies', '해독제: 큐리오·중독 적이 많음'), T('Shovels: more obstacles', '삽: 장애물이 많음'), T('Holy water: quirk & stress curios', '성수: 기벽·스트레스 관련 큐리오')],
      bad: [],
      danger: [T('Crone in the front rows', '앞열의 노파(Crone)'), T('Ectoplasm can summon others', '엑토플라즘: 동료 소환'), T('Rabid Gnasher: fast, bleeds and diseases', '광포한 물어뜯개: 빠르고 출혈·질병')],
    },
    cove: {
      good: [T('Medicinal herbs: curios, traps, debuffs', '약초: 큐리오, 함정, 디버프 해제'), T('Shovels: curio interactions', '삽: 큐리오 상호작용'), T('Bandages: many bleed enemies', '붕대: 출혈 적이 많음'), T('Blight: low resist + high PROT', '중독: 저항 낮고 방어 높은 적'), T('PROT debuff vs high-PROT enemies', '방어 감소 디버프'), T('Occultist: mostly Eldritch enemies', '신비학자: 적 대부분이 이계')],
      bad: [T('Bleed: high resist', '출혈: 저항 높음')],
      danger: [T('Pelagic Grouper: big damage', '농어 대양인(Pelagic Grouper): 큰 피해'), T('Thrall: explodes if left alive', '노예(Thrall): 오래 두면 폭발')],
    },
    courtyard: {
      good: [T('The Blood: feeds Crimson Curse heroes; bring stacks', '피(The Blood): 핏빛 저주 영웅 유지용, 넉넉히'), T('Bleed: Bloodsuckers are weak to Bleed, resist Blight', '출혈: 흡혈귀는 출혈에 약하고 중독에 강함'), T("Torches don't change light here: +3 ACC for one battle, burn hives/cocoons. One stack is enough", '횃불은 빛을 바꾸지 않음: 한 전투 명중 +3, 벌집·고치 태우기. 1묶음이면 충분')],
      bad: [T('Skeleton keys on Courtyard chests swap trinkets for random loot', '안뜰 상자에 열쇠를 쓰면 장신구가 무작위 전리품으로 바뀜')],
      danger: [T('Crimson Curse: beating Baron/Viscount/Countess cures it for all', '핏빛 저주: 남작/자작/백작부인 처치 시 전원 치료'), T('Bloodlight: fixed light, +stress, -bleed resist', '혈광: 고정 조명, 스트레스 증가, 출혈 저항 감소'), T('The Fanatic hunts parties with many cursed heroes (in regular dungeons)', '광신자: 저주 영웅이 많은 파티를 일반 던전에서 추격')],
      prov: [T('One stack of torches should be enough.', '횃불은 1묶음이면 충분.'), T('Bring a reserve of The Blood.', '피를 여유 있게.'), T('Holy water, bandages, shovels and herbs are useful; antivenom less so.', '성수·붕대·삽·약초 유용, 해독제는 덜 필요.'), T('No firewood on boss quests. A shovel on a Wine Crate is the only Courtyard firewood.', '보스 퀘스트엔 장작 없음. 포도주 상자에 삽 = 유일한 장작.')],
    },
    farmstead: {
      good: [T('Bleed/Blight and crits: leave no corpses (they become Crystalline Aberrations)', '출혈·중독·치명타로 시체를 남기지 말 것 (결정 이형체가 됨)'), T('Stun, debuff, dodge; e.g. Arbalest/Jester/Houndmaster/Occultist', '기절·디버프·회피 위주. 예: 석궁병/광대/조련사/신비학자'), T("Miller's Hearth is the only camp; keys open the Stockpile", '방앗간 화로가 유일한 캠프, 열쇠로 비축품 개방')],
      bad: [T('Torches & shovels: not needed', '횃불·삽: 필요 없음'), T('Limited-use skills on long runs', '긴 진행에서 사용 횟수 제한 스킬')],
      danger: [],
      prov: [T("No firewood is given: you camp at the Miller's Hearth.", '장작 없음: 방앗간 화로에서 캠핑.'), T('Food (for camping) and skeleton keys (Stockpile) are the most useful.', '음식(캠핑용)과 만능 열쇠(비축품)가 가장 유용.'), T('No need for torches or shovels.', '횃불·삽 불필요.')],
    },
  };

  function loadoutTable(l) {
    let total = 0, slots = 0;
    const rows = ORDER.filter((k) => k in l).map((k) => {
      const p = D.provisions[k], n = l[k];
      total += n * p.cost; slots += Math.ceil(n / p.stack);
      const changed = l._changed && l._changed.includes(k);
      return `<tr class="${n ? '' : 'zero'}${changed ? ' changed' : ''}"><td>${esc(p.en)}<span class="ko">${esc(p.ko)}</span></td><td class="num qty">${n}</td>
        <td class="num">${n ? Math.ceil(n / p.stack) : 0}</td><td class="num">${p.cost ? (n * p.cost).toLocaleString() : (k === 'theBlood' && n ? '획득만' : '—')}</td></tr>`;
    }).join('');
    return `<table><thead><tr><th>Item 아이템</th><th class="num">Qty 수량</th><th class="num">Slots 칸</th><th class="num">Gold 금화</th></tr></thead>
      <tbody>${rows}</tbody><tfoot><tr><td>Total 합계</td><td></td><td class="num${slots > 16 ? ' over' : ''}">${slots} / 16</td><td class="num">${total.toLocaleString()}</td></tr></tfoot></table>
      ${inventoryGrid(l)}`;
  }
  // In-game style inventory: 16 slots (2 rows of 8), each item split into full stacks.
  function inventoryGrid(l) {
    const cells = [];
    for (const k of ORDER) {
      const n = l[k] || 0, p = D.provisions[k];
      if (!n || !p) continue;
      for (let left = n; left > 0; left -= p.stack) cells.push({ k, n: Math.min(left, p.stack), full: left >= p.stack, p });
    }
    const shown = cells.slice(0, Math.max(16, cells.length));
    while (shown.length < 16) shown.push(null);
    return `<div class="inv" aria-label="Inventory 인벤토리">${shown.map((c, i) => c
      ? `<div class="slot it-${c.k}${i >= 16 ? ' extra' : ''}" title="${esc(c.p.en)} ${esc(c.p.ko)} ×${c.n}"><span class="nm">${esc(c.p.ko)}</span><b>${c.n}</b>${c.full ? '' : `<i>/${c.p.stack}</i>`}</div>`
      : '<div class="slot empty"></div>').join('')}</div>
      ${cells.length > 16 ? '<p class="warn">⚠ 16칸을 넘습니다. 실제로는 다 못 들고 가요.</p>' : ''}`;
  }

  // ---------- MONSTERS (tools/monsters.py, wiki.gg ability tabs per level) ----------
  const DIFFS = [['a', 'Apprentice', '견습'], ['v', 'Veteran', '숙련'], ['c', 'Champion', '영웅']];
  const DI = { a: 0, v: 1, c: 2 };
  const FX = [ // key, label, badge class, format
    ['bleed', '출혈', 'fx-bleed', (n) => `출혈 ${n}/턴`],
    ['blight', '중독', 'fx-blight', (n) => `중독 ${n}/턴`],
    ['disease', '질병', 'fx-dis', (n) => `질병 ${n}%`],
    ['curse', '핏빛 저주', 'fx-curse', (n) => `핏빛 저주 ${n}%`],
    ['horror', '공포', 'fx-horror', (n) => `공포 ${n}/턴`],
    ['stun', '기절', 'fx-stun', () => '기절'],
    ['stress', '스트레스', 'fx-stress', (n) => `스트레스 +${n}`],
    ['torch', '횃불', 'fx-torch', () => '빛 -10'],
    ['healcut', '치유 감소', 'fx-heal', () => '받는 치유 감소'],
  ];
  const fxAt = (mo, k, i) => { const v = mo.fx[k]; return v ? v[i] : null; };
  function monsterRow(id, i) {
    const mo = D.monsters.mon[id];
    const badges = FX.map(([k, , cls, f]) => { const v = fxAt(mo, k, i); return v ? `<span class="fx ${cls}">${esc(f(v))}</span>` : ''; }).join('');
    const only = mo.lv[0] ? '' : mo.lv[1] ? '<span class="lvtag">숙련+</span>' : '<span class="lvtag">영웅만</span>';
    return `<li><b>${esc(mo.ko)}</b> <small>${esc(mo.en)}</small> ${only}<div class="fxs">${badges || '<span class="fx fx-none">상태이상 없음 (피해만)</span>'}</div></li>`;
  }
  // Combat-only provision advice from the monsters present. Site rule (estimate), not a community sheet.
  function monsterAdvice(ids, i, length) {
    const L = { short: 0, medium: 1, long: 2 }[length] ?? 1;
    const stat = (k) => { const hit = ids.filter((id) => fxAt(D.monsters.mon[id], k, i)); return { n: hit.length, max: Math.max(0, ...hit.map((id) => fxAt(D.monsters.mon[id], k, i))), who: hit.map((id) => D.monsters.mon[id].ko) }; };
    const dot = (s) => {
      if (!s.n) return 0;
      let q = i === 0 ? (s.n >= 3 && s.max >= 2 ? [1, 1, 1][L] : 0)
        : i === 1 ? (s.n >= 3 ? [1, 2, 3][L] : [0, 1, 1][L])
        : (s.n >= 3 ? [2, 3, 4][L] : [1, 1, 2][L]);
      if (s.max >= 8) q = Math.max(q, [2, 2, 3][L]);
      return q;
    };
    const bl = stat('bleed'), bt = stat('blight'), ho = stat('horror'), hc = stat('healcut'), di = stat('disease'), cu = stat('curse');
    const who = (s) => s.who.slice(0, 4).join('·') + (s.who.length > 4 ? ` 외 ${s.who.length - 4}` : '');
    const rows = [];
    const add = (item, n, why) => rows.push(`<tr class="${n ? '' : 'zero'}"><td>${esc(D.provisions[item].ko)}<span class="ko">${esc(D.provisions[item].en)}</span></td><td class="num qty">${n}</td><td>${why}</td></tr>`);
    add('bandages', dot(bl), bl.n ? `출혈 몬스터 ${bl.n}종 (최대 ${bl.max}/턴): ${esc(who(bl))}` : '이 난이도엔 출혈 거는 몬스터 없음');
    add('antivenoms', dot(bt), bt.n ? `중독 몬스터 ${bt.n}종 (최대 ${bt.max}/턴): ${esc(who(bt))}` : '이 난이도엔 중독 거는 몬스터 없음');
    add('laudanum', ho.n ? (i === 2 ? [1, 2, 2][L] : [1, 1, 2][L]) : 0, ho.n ? `공포(턴마다 스트레스) ${esc(who(ho))}. 아편 = 공포 즉시 해제` : '이 지역 몬스터는 공포 없음 (공통 몬스터 광인만 가끔)');
    add('herbs', 0, hc.n ? `받는 치유 감소 디버프: ${esc(who(hc))}. 약초로 풀 수 있지만 필수는 아님 (큐리오용은 아래 목록)` : '전투용으론 불필요 (큐리오용은 아래 목록 참고)');
    return `<div class="card mon-adv"><h4>몬스터 기준 전투용 보급품 <small>${esc(DIFFS[i][2])} · ${esc(['짧은', '중간', '긴'][L])} 원정</small></h4>
      <table><thead><tr><th>아이템</th><th class="num">수량</th><th>이유</th></tr></thead><tbody>${rows.join('')}</tbody></table>
      <ul class="mon-notes">
        ${di.n ? `<li>질병: ${esc(who(di))}. 보급품으로는 못 고침(약초도 안 됨). 귀환 후 요양원, 또는 역병 의사·도굴꾼 캠핑 스킬.</li>` : ''}
        ${cu.n ? `<li>핏빛 저주: ${esc(who(cu))}. 저주 걸린 영웅이 있으면 <b>피(The Blood)</b>를 꼭 챙길 것.</li>` : ''}
        <li>견습의 출혈·중독은 1~2/턴이라 몇 턴 지나면 풀려서 보통 안 씁니다. 숙련·영웅부터 3~4/턴, 농게는 8~10/턴이라 바로 치료.</li>
        <li>역병 의사는 전투 스킬로 출혈·중독을 치료하고 해독제 1개를 자동으로 받습니다(석궁사수는 붕대 1개). 파티에 있으면 그만큼 줄이세요.</li>
        <li>위 수량은 <b>전투용</b> 최소치(사이트 계산 규칙, 추정)입니다. 큐리오에 쓸 몫은 왼쪽 시트 수량과 아래 큐리오 목록을 보고 더하세요.</li>
      </ul></div>`;
  }
  function monsterSection(region, d, length) {
    const R = D.monsters.regions[region], i = DI[d];
    const here = (id) => D.monsters.mon[id].lv[i];
    const main = R.native.concat(R.common).filter(here);
    const isBase = BASE.includes(region);
    const shared = isBase ? D.monsters.shared.filter((id) => here(id) && !R.common.includes(id)) : [];
    const infest = isBase ? D.monsters.infest.filter(here) : [];
    const hidden = R.native.concat(R.common).filter((id) => !here(id)).map((id) => D.monsters.mon[id]);
    return `${monsterAdvice(main, i, length)}
      <div class="card mon-list"><h4>${esc(D.regionKo[region])} 몬스터 <small>${esc(DIFFS[i][2])} ${esc(DIFFS[i][1])}</small></h4>
        <ul>${main.map((id) => monsterRow(id, i)).join('')}</ul>
        ${hidden.length ? `<p class="note">높은 난이도에서만: ${hidden.map((m) => esc(m.ko) + (m.lv[1] ? ' (숙련+)' : ' (영웅만)')).join(', ')}</p>` : ''}
        ${shared.length ? `<details><summary>모든 지역 공통 몬스터 (가끔 섞여 나옴) ${shared.length}종</summary><ul>${shared.map((id) => monsterRow(id, i)).join('')}</ul></details>` : ''}
        ${infest.length ? `<details><summary>흡혈귀 침입 시 (핏빛 궁정 DLC, 감염도 높을 때) ${infest.length}종</summary><ul>${infest.map((id) => monsterRow(id, i)).join('')}</ul></details>` : ''}
        <p class="src">출처: darkestdungeon.wiki.gg 몬스터별 능력 표(난이도 탭), 2026-12-12 확인. 한국어 이름은 게임 번역 파일. 수치는 그 난이도에서 가장 센 스킬 기준, 보스 제외.${region === 'farmstead' ? ' 농장은 위키의 Endless 단계를 영웅 칸에 표시.' : ''}</p>
      </div>`;
  }

  function renderProvisions() {
    const st = state.p;
    if (!P_REGIONS.includes(st.region)) st.region = 'ruins';
    chips($('#p-region'), P_REGIONS.map((r) => [r, REGION_EN[r], D.regionKo[r]]), st.region, (v) => { st.region = v; update(); });
    const load = D.loadouts[st.region];
    const quests = D.dlcLoadouts.filter((q) => q.region === st.region);
    const tips = TIPS[st.region];
    if (!DIFFS.some(([id]) => id === st.diff)) st.diff = 'a';
    chips($('#p-diff'), DIFFS, st.diff, (v) => { st.diff = v; update(); });
    $('#p-mon').innerHTML = monsterSection(st.region, st.diff, load ? st.length : 'medium');
    $('#p-sheet').closest('.frow').style.display = load ? '' : 'none';

    if (load) {
      if (!LENGTHS.some(([id]) => id === st.length)) st.length = 'short';
      chips($('#p-length'), LENGTHS, st.length, (v) => { st.length = v; update(); });
      chips($('#p-sheet'), SHEETS, st.sheet, (v) => { st.sheet = v; update(); });
      const l = Object.assign({}, load[st.length]);
      const diff = st.sheet === 'now' && D.sheetNow[st.region] && D.sheetNow[st.region][st.length];
      if (diff) { Object.assign(l, diff); l._changed = Object.keys(diff); }
      $('#p-table').innerHTML = loadoutTable(l);
      $('#p-note').innerHTML = (st.sheet === 'now'
        ? '<b>최신 시트 수량</b>: @damp 스프레드시트의 현재 값 (기존 대비 바뀐 칸은 강조). '
        : '수량은 커뮤니티 권장치(@damp 스프레드시트, Darkest Companion 경유)입니다. ')
        + '가격은 기본 상점가이며 마을 이벤트에 따라 달라질 수 있습니다. 장작은 원정 길이에 따라 자동 지급. Class extras: 조련사 개 간식 2, 역병 의사 해독제 +1, 도굴꾼 삽 +1, 석궁병 붕대 +1, 성전사 성수 +1, 문둥이·광대 약초 +1.';
    } else {
      if (!quests.some((q) => q.id === st.quest)) st.quest = quests[0].id;
      chips($('#p-length'), quests.map((q) => [q.id, q.en, q.ko]), st.quest, (v) => { st.quest = v; update(); });
      const q = quests.find((x) => x.id === st.quest);
      const [ben, bko, bcls] = BASIS[q.basis];
      $('#p-table').innerHTML = `<p class="basis ${bcls}">${esc(ben)} · ${esc(bko)}</p>${loadoutTable(Object.assign({}, q.items))}
        <details class="why" open><summary>왜 이 수량? <small>Why these numbers?</small></summary>
          <ul>${q.why.map(li).join('')}</ul>
          <p class="src">출처 Sources: ${q.sources.map((u) => `<a href="${esc(u)}" rel="noopener" target="_blank">${esc(new URL(u).hostname.replace(/^www\./, ''))}</a>`).join(' · ')}</p>
        </details>
        <div class="tips"><h4>Provisions 준비물</h4><ul>${tips.prov.map(li).join('')}</ul></div>`;
      $('#p-note').textContent = (q.basis === 'estimate'
        ? '추정치: 이 퀘스트/모드의 수량을 직접 제시한 가이드가 없어, 위키에 나온 규칙(장작·횃불·열쇠 등)으로 계산한 값입니다. '
        : '커뮤니티 권장: 가이드에 나온 수량을 기준으로, 빈 칸은 위키 규칙으로 채웠습니다. ')
        + '피(The Blood)는 살 수 없고 전리품이나 진홍 양조장(주 2개)에서만 얻습니다. 수량·근거는 Darkest Companion 조사 자료(2026-11)를 번역했습니다.';
    }
    $('#p-tips').innerHTML = `<div class="tips">
      ${tips.good.length ? `<h4 class="t1">▲ Effective 잘 통함</h4><ul>${tips.good.map(li).join('')}</ul>` : ''}
      ${tips.bad.length ? `<h4 class="t-1">▼ Ineffective / avoid 비효율·주의</h4><ul>${tips.bad.map(li).join('')}</ul>` : ''}
      ${tips.danger.length ? `<h4>⚠ Dangers 위험 요소</h4><ul>${tips.danger.map(li).join('')}</ul>` : ''}
    </div>`;

    // Item -> curios in this region where using it is the recommended choice or has a non-bad result
    const curios = D.curios.filter((c) => c.region === st.region || (c.region === 'shared' && BASE.includes(st.region)));
    const byItem = {};
    for (const c of curios) for (const o of c.options) {
      if (o.activator === 'nothing') continue;
      const s = score(o);
      (byItem[o.activator] ||= []).push({ c, o, s, best: c._best === o.activator });
    }
    const acts = Object.keys(ACT).filter((a) => byItem[a]);
    $('#p-uses').innerHTML = acts.map((a) => {
      const list = byItem[a].sort((x, y) => y.s - x.s);
      return `<div class="card"><h4>${esc(ACT[a].en)}<span class="ko">${esc(ACT[a].ko)}</span></h4><ul>${list.map(({ c, o, s, best }) => {
        const main = o.outcomes.slice().sort((x, y) => y.chance - x.chance)[0];
        return `<li><span class="${s > 0 ? 't1' : s < 0 ? 't-1' : 't0'}">${s > 0 ? '▲' : s < 0 ? '▼' : '●'}</span> ${best ? '<span class="star">★</span>' : ''}<button class="curio-link" data-curio="${esc(c.name)}">${esc(c.name)}</button> <span class="ko">${esc(c.ko)}</span> → ${esc(main.ko)}</li>`;
      }).join('')}</ul></div>`;
    }).join('') || '<p class="empty">이 지역엔 아이템을 쓰는 큐리오 데이터가 없습니다.</p>';
  }
  const li = (t) => `<li>${esc(t.en)}<small>${esc(t.ko)}</small></li>`;
  $('#p-uses').addEventListener('click', (e) => {
    const b = e.target.closest('[data-curio]');
    if (!b) return;
    Object.assign(state.c, { s: b.dataset.curio, region: 'all', item: 'all' });
    $('#c-search').value = b.dataset.curio;
    state.tab = 'curios';
    update();
    window.scrollTo(0, 0);
  });


  // ---------- trinkets ----------
  const MY = {};
  for (const i of (D.myTrinkets && D.myTrinkets.items) || []) MY[i.name] = i;
  const T_SEC = ['Generic Trinkets', 'Hero Trinkets', 'Crimson Court Trinkets', 'Trinket Sets', 'Color of Madness Trinkets', "Fire's Edge Trinkets", 'Ancestral', 'Trophies', 'Enemy Trinkets', 'Shrieker Trinkets', 'Special'];
  const T_SEC_KO = { 'Generic Trinkets': '공용', 'Hero Trinkets': '직업 전용', 'Crimson Court Trinkets': '크림슨 코트', 'Trinket Sets': '세트', 'Color of Madness Trinkets': '광기의 색', "Fire's Edge Trinkets": "Fire's Edge", Ancestral: '선조', Trophies: '보스 트로피', 'Enemy Trinkets': '적 드롭', 'Shrieker Trinkets': '슈리커', Special: '특수' };
  for (const t of D.trinkets) t._t = norm([t.name, t.ko, t.class, t.rarity, t.dungeon, t.effect, t.set_effect, t.section].join(' '));
  function renderTrinkets() {
    const st = state.t;
    chips($('#t-own'), [['all', 'All', '전체'], ['mine', 'Owned', '내 장신구']], st.own, (v) => { st.own = v; update(); });
    chips($('#t-sec'), [['all', 'All', '전체'], ...T_SEC.map((x) => [x, x.replace(' Trinkets', ''), T_SEC_KO[x]])], st.sec, (v) => { st.sec = v; update(); });
    const terms = norm(st.s).split(/\s+/).filter(Boolean);
    const list = D.trinkets.filter((t) => (st.own !== 'mine' || MY[t.name]) && (st.sec === 'all' || t.section === st.sec) && terms.every((w) => t._t.includes(w)));
    $('#t-count').textContent = `${list.length}개 장신구` + (st.own === 'mine' && D.myTrinkets ? ` (기록 갱신 ${D.myTrinkets.updated})` : '');
    $('#t-list').innerHTML = list.length ? list.map((t) => {
      const my = MY[t.name];
      const fx = (s) => s.split('; ').map((x) => `<li>${esc(x)}</li>`).join('');
      return `<article class="card">
        <h3>${esc(t.name)}${t.ko ? ` <small>${esc(t.ko)}</small>` : ''}${my ? ` <span class="tag">✔ 보유${my.count > 1 ? ' ×' + my.count : ''}</span>` : ''}</h3>
        <div class="meta">${t.rarity ? `<span class="tag">${esc(t.rarity)}</span>` : ''}${t.class ? `<span class="tag">${esc(t.class)} 전용</span>` : ''}${t.dungeon ? `<span class="tag">${esc(t.dungeon)}</span>` : ''}<span class="tag">${esc(T_SEC_KO[t.section] || t.section)}</span></div>
        <ul>${fx(t.effect || '')}</ul>
        ${t.set_effect ? `<p class="where">세트 효과 Set: ${esc(t.set_effect)}</p>` : ''}
        ${t.shard_cost ? `<p class="where">${esc(t.shard_cost)}</p>` : ''}
        ${my && my.note ? `<p class="where">✔ ${esc(my.note)}</p>` : ''}
        ${t.notes ? `<p class="where">${esc(t.notes)}</p>` : ''}
      </article>`;
    }).join('') : '<p class="empty">결과가 없습니다. No matches.</p>';
  }


  // ---------- Shard mercenary score (Endless Harvest only) ----------
  // Mercenaries are fixed at Resolve 6 with all skills at 5, so only class fit + quirks matter.
  // Quirk base points reuse quirkPts(); Farmstead rules adjust them (sources on the Farmstead tab).
  const MERC_FIT = {
    crusader: [10, 'GP 추천 1열'], highwayman: [10, 'GP 추천 2열'], hellion: [10, 'GP 추천 2열'], jester: [10, 'GP 추천 2열 · 스트레스 회복'],
    vestal: [10, 'GP 추천 3열 단체 회복'], plague_doctor: [10, 'GP 추천 4열'], man_at_arms: [6, 'Steam 끝없는 수확 조합'],
    shieldbreaker: [6, 'Steam 조합 · wiki Miller(Puncture)'], duelist: [6, 'wiki Miller: 낫질에 반격'], houndmaster: [3, 'wiki Sleeper: Target Whistle'],
    grave_robber: [3, 'wiki: Pick to the Face로 고보호 적'], leper: [0, 'GP 의견 엇갈림(명중 낮음)'], occultist: [0, '근거 없음'], abomination: [0, '근거 없음'],
    antiquarian: [0, '근거 없음'], runaway: [0, '근거 없음'], musketeer: [0, '근거 없음'],
    flagellant: [-6, 'GP 비추: 농장 적 출혈 저항'], arbalest: [-6, 'GP 비추: 표식 낭비'], bounty_hunter: [-6, 'GP 비추: 표식 낭비'],
  };
  function mercQuirk(c, n) {
    const q = QBY[n], fx = q.effects_en || '';
    if (n === 'Shard Mercenary') return [0, '모든 용병 공통 (제외)'];
    if (n === 'Twilight Dreamer') return [RW.classLock, '은신 무시: 허수아비·밭 가는 말 은신 대응'];
    if (/Torch below/i.test(fx)) return [0, '농장은 빛 100 고정 → 발동 안 함'];
    if (/Food Consumed|Hunger/i.test(fx)) return [0, '농장엔 허기 없음'];
    if (/Forced interaction/i.test(fx)) return [0, '농장 큐리오는 대부분 손해 없음'];
    if (/in (Ruins|Weald|Cove|Warrens|Courtyard)|Scouting/i.test(fx)) return [0, '다른 지역 전용'];
    let [p, w] = quirkPts(c, n);
    if (/Torch above/i.test(fx)) w += ' · 농장 빛 100: 항상 발동';
    if (/vs (Unholy|Beast|Eldritch)/i.test(fx)) { p = Math.round(p / 2); w += ' · 다른 지역 웨이브에서만'; }
    else if (/Stress/i.test(fx) && !/In town|Brothel|Gambl|Drink|Pray|Flagellat|Meditat/i.test(fx)) { p = Math.round(p * 1.5); w += ' · 스트레스 가중 ×1.5 (fandom: 스트레스가 더 큰 위협)'; }
    return [p, w];
  }
  function mercScore(clsId, names) {
    const c = CLS[clsId], [fit, fw] = MERC_FIT[clsId] || [0, '근거 없음'];
    const rows = [[`직업 궁합 ${c.en} ${c.ko}`, fit, fw]];
    for (const n of names) if (QBY[n]) { const [p, w] = mercQuirk(c, n); rows.push([`${n} ${QBY[n].ko}`, p, w]); }
    const total = rows.reduce((a, r) => a + r[1], 0);
    const verdict = total >= 10 ? ['go', '데려가기 (자리 쓸 가치 있음)'] : total >= 0 ? ['hold', '보통: 자리 남을 때만'] : ['skip', '거르기'];
    return { rows, total, verdict };
  }
  function renderMerc() {
    const st = state.f;
    if (!CLS[st.cls]) st.cls = 'duelist';
    chips($('#m-cls'), D.classes.map((x) => [x.id, x.en, x.ko]), st.cls, (v) => { st.cls = v; update(); });
    const names = st.q ? st.q.split('|').filter((n) => QBY[n]) : [];
    $('#m-quirks').innerHTML = names.map((n) => `<button class="chip qtok ${QBY[n].type}" data-rm="${esc(n)}">${esc(n)} <small>${esc(QBY[n].ko)}</small> ✕</button>`).join('') || '<span class="count">아직 추가한 기벽 없음</span>';
    const res = mercScore(st.cls, names);
    $('#m-result').innerHTML = `<div class="score ${res.verdict[0]}"><b>${res.total > 0 ? '+' : ''}${res.total}</b><span>${esc(res.verdict[1])}<small>+10 이상 데려가기 · 0~9 보통 · 0 미만 거르기</small></span></div>
      <table class="breakdown"><tbody>${res.rows.map(([l, p, w]) => `<tr><td>${esc(l)}<small>${esc(w)}</small></td><td class="${p > 0 ? 't1' : p < 0 ? 't-1' : 't0'}">${p > 0 ? '+' : ''}${p}</td></tr>`).join('')}</tbody></table>`;
  }
  (function wireMerc() {
    if (!$('#m-qin')) return;
    $('#m-qlist').innerHTML = D.quirks.map((q) => `<option value="${esc(q.name)}">${esc(q.ko)}</option>`).join('');
    const byKo = Object.fromEntries(D.quirks.map((q) => [norm(q.ko), q.name]));
    const byEn = Object.fromEntries(D.quirks.map((q) => [norm(q.name), q.name]));
    const add = () => {
      const raw = $('#m-qin').value.split(/[,/]/).map((x) => norm(x.trim())).filter(Boolean);
      const cur = state.f.q ? state.f.q.split('|') : [];
      for (const r of raw) { const n = byEn[r] || byKo[r]; if (n && !cur.includes(n)) cur.push(n); }
      state.f.q = cur.join('|'); $('#m-qin').value = ''; update();
    };
    $('#m-add').addEventListener('click', add);
    $('#m-qin').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    $('#m-clear').addEventListener('click', () => { state.f.q = ''; update(); });
    $('#m-quirks').addEventListener('click', (e) => {
      const b = e.target.closest('[data-rm]'); if (!b) return;
      state.f.q = state.f.q.split('|').filter((n) => n !== b.dataset.rm).join('|'); update();
    });
  })();
  // ---------- Butcher's Circus (PvP) ----------
  const AH = Object.fromEntries(D.circus.heroes.map((h) => [h.id, h]));
  D.circus.trinkets.forEach((t) => { const h = AH[t.hero]; t._t = norm([t.name, t.ko, t.fx, h ? h.en + ' ' + h.ko : '공용 any hero'].join(' ')); });
  const A_RES = ['기절 Stun', '이동 Move', '중독 Blight', '출혈 Bleed', '약화 Debuff', '죽음의 일격 Death Blow'];
  function renderArena() {
    const st = state.a;
    if (!AH[st.cls]) st.cls = 'crusader';
    if (!['all', 'shared'].includes(st.who) && !AH[st.who]) st.who = 'all';
    const heroChips = D.circus.heroes.map((x) => [x.id, x.en, x.ko]);
    chips($('#a-cls'), heroChips, st.cls, (v) => { st.cls = v; update(); });
    const h = AH[st.cls];
    const mod = (v) => (v === '-' ? '–' : (Number(v) > 0 ? '+' : '') + v + '%');
    $('#a-hero').innerHTML = `<h4 class="a-name">${esc(h.ko)} <small>${esc(h.en)}</small></h4>
      <p>${esc(h.role)}</p>
      <div class="meta"><span class="tag">체력 HP ${h.hp}</span><span class="tag">회피 Dodge ${h.dodge}</span><span class="tag">방어 PROT ${h.prot}%</span><span class="tag">치명타 Crit ${h.crit}%</span><span class="tag">피해 DMG ${esc(h.dmg)}</span></div>
      <div class="meta">${h.res.map((v, i) => `<span class="tag">${A_RES[i]} ${v}%</span>`).join('')}</div>
      <div class="table-wrap"><table class="unlocks a-skills"><thead><tr><th>기술 Skill</th><th class="num">피해</th><th class="num">명중</th><th class="num">치명타</th><th>효과 Effect</th></tr></thead><tbody>
      ${h.skills.map((k) => `<tr${k.dmg === '-' ? ' class="noatk"' : ''}><td><b>${esc(k.name)}</b><br><small>${k.base ? '본편: ' : ''}${esc(k.ko)}</small></td><td class="num" data-l="피해">${mod(k.dmg)}</td><td class="num" data-l="명중">${k.acc === '-' ? '–' : k.acc}</td><td class="num" data-l="치명타">${mod(k.crit)}</td><td>${esc(k.fx) || '추가 효과 없음'}</td></tr>`).join('')}
      </tbody></table></div>`;
    chips($('#a-who'), [['all', 'All', '전체'], ['shared', 'Any hero', '공용'], ...heroChips], st.who, (v) => { st.who = v; update(); });
    const terms = norm(st.s).split(/\s+/).filter(Boolean);
    const list = D.circus.trinkets.filter((t) => (st.who === 'all' || (st.who === 'shared' ? !t.hero : t.hero === st.who)) && terms.every((w) => t._t.includes(w)));
    $('#a-count').textContent = `${list.length}개 장신구 (위신 단계 순)`;
    $('#a-list').innerHTML = list.length ? list.map((t) => `<article class="card">
        <h3>${esc(t.name)} <small>${esc(t.ko)}</small></h3>
        <div class="meta"><span class="tag">위신 ${t.lv}단계</span><span class="tag">${t.hero ? esc(AH[t.hero].ko) + ' 전용' : '공용'}</span></div>
        <ul>${t.fx.split('; ').map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </article>`).join('') : '<p class="empty">결과가 없습니다. No matches.</p>';
  }
  // ---------- wiring ----------
  function update() {
    document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === state.tab)));
    document.querySelectorAll('.panel').forEach((p) => (p.hidden = p.id !== 'tab-' + state.tab));
    if (state.tab === 'quirks') renderQuirks();
    else if (state.tab === 'curios') renderCurios();
    else if (state.tab === 'jobs') renderJobs();
    else if (state.tab === 'recruit') renderRecruit();
    else if (state.tab === 'provisions') renderProvisions();
    else if (state.tab === 'trinkets') renderTrinkets();
    else if (state.tab === 'farmstead') renderMerc();
    else if (state.tab === 'arena') renderArena();
    writeHash();
  }
  document.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) { state.tab = b.dataset.tab; update(); }
  });
  const copyBtn = $('#copy-link');
  copyBtn.addEventListener('click', async () => {
    const label = copyBtn.innerHTML;
    try { await navigator.clipboard.writeText(location.href); copyBtn.textContent = '복사됨 ✓'; }
    catch (e) { window.prompt('이 링크를 복사하세요 Copy this link:', location.href); }
    setTimeout(() => { copyBtn.innerHTML = label; }, 1500);
  });
  $('#q-search').addEventListener('input', (e) => { state.q.s = e.target.value; update(); });
  $('#c-search').addEventListener('input', (e) => { state.c.s = e.target.value; update(); });
  $('#t-search').addEventListener('input', (e) => { state.t.s = e.target.value; update(); });
  $('#a-search').addEventListener('input', (e) => { state.a.s = e.target.value; update(); });

  function load() {
    readHash();
    if (!['quirks', 'jobs', 'recruit', 'curios', 'trinkets', 'provisions', 'hamlet', 'events', 'farmstead', 'arena', 'quests', 'map'].includes(state.tab)) state.tab = 'quirks';
    $('#q-search').value = state.q.s;
    $('#c-search').value = state.c.s;
    $('#t-search').value = state.t.s;
    $('#a-search').value = state.a.s;
    update();
  }
  // A tab link opened on an already-open page (address bar, bookmark) only changes the hash.
  window.addEventListener('hashchange', load);
  load();
})();
