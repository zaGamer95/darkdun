/* Playthrough log renderer. Data: playthroughs/<id>/log.js (window.DD_PLAYTHROUGHS). */
(function () {
  'use strict';
  const runs = window.DD_PLAYTHROUGHS || [];
  const root = document.getElementById('pt');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const QUIRKS = Object.fromEntries(((window.DD_DATA && window.DD_DATA.quirks) || []).map((q) => [q.name, q]));
  const RES = [['stun', 'Stun', '기절'], ['blight', 'Blight', '중독'], ['disease', 'Disease', '질병'], ['deathblow', 'Death Blow', '죽음의 일격'],
    ['move', 'Move', '이동'], ['bleed', 'Bleed', '출혈'], ['debuff', 'Debuff', '약화'], ['trap', 'Trap', '함정']];
  const STATS = [['hp', 'HP', '체력'], ['dodge', 'DODGE', '회피'], ['prot', 'PROT', '방어'], ['spd', 'SPD', '속도'],
    ['acc', 'ACC', '명중'], ['crit', 'CRIT', '치명'], ['dmg', 'DMG', '피해']];
  const KIND = { town: ['Town', '마을'], expedition: ['Expedition', '원정'], event: ['Event', '이벤트'], reference: ['Reference', '참고'] };

  const bi = (o, cls = '') => `<p class="bi ${cls}"><span class="en">${esc(o.en)}</span><span class="kor">${esc(o.ko)}</span></p>`;
  const stat = (s) => `<div class="stat"><dt>${esc(s.en)} <small>${esc(s.ko)}</small></dt><dd>${esc(s.value)}</dd></div>`;

  function quirk(name, sign, locked) {
    const q = QUIRKS[name];
    const href = 'index.html#' + new URLSearchParams({ tab: 'quirks', 'q.s': name }).toString();
    const n = (q && q.note_ko) || '';
    const flag = n.includes('우선 치료') ? ' <span class="tag cure">✚ 우선 치료</span>' : n.includes('추천 잠금') ? ' <span class="tag lock">★ 잠금</span>' : '';
    const fixed = locked && locked.includes(name) ? ' <span class="tag fixed" title="Locked quirk">🔒 고정</span>' : '';
    return `<li class="${sign}"><a href="${esc(href)}">${esc(name)}</a>${fixed}${q ? ` <small>${esc(q.ko)}</small>${flag}<span class="qe">${esc(q.effects_ko || q.effects_en)}</span>` : ''}</li>`;
  }
  function hero(run, h) {
    return `<div class="hero">
      <h4>${esc(h.name)} <small>${esc(h.title || h.cls)} · ${esc(h.cls_ko)} · Lv ${esc(h.resolve)}</small>
        <a class="joblink" href="index.html#${esc(new URLSearchParams({ tab: 'jobs', 'j.cls': h.cls.toLowerCase().replace(/ /g, '_') }).toString())}">직업별 기벽 →</a></h4>
      <ul class="hq">${h.quirks.pos.map((n) => quirk(n, 'pos', h.locked)).join('')}${h.quirks.neg.map((n) => quirk(n, 'neg', h.locked)).join('')}</ul>
      <dl class="mini">${STATS.map(([k, en, ko]) => `<div><dt>${en} <small>${ko}</small></dt><dd>${esc(h.stats[k])}</dd></div>`).join('')}</dl>
      <dl class="mini res">${RES.map(([k, en, ko]) => `<div><dt>${en} <small>${ko}</small></dt><dd>${esc(h.res[k])}%</dd></div>`).join('')}</dl>
      ${h.diseases && h.diseases.length ? `<ul class="hq">${h.diseases.map((n) => quirk(n, 'neg')).join('')}</ul>` : ''}
      ${h.skills ? `<p class="skills">${h.skills.map((x) => `<span>${esc(x.en)} <small>${esc(x.ko)}</small></span>`).join('')}</p>` : ''}
      ${h.img ? `<a href="${esc(run.base + h.img)}" target="_blank" rel="noopener"><img src="${esc(run.base + h.img)}" alt="${esc(h.name)} character sheet" loading="lazy"></a>` : ''}
    </div>`;
  }

  function entry(run, e, open) {
    const k = KIND[e.kind] || [e.kind, ''];
    return `<details class="pt-entry kind-${esc(e.kind)}" id="${esc(e.id)}"${open ? ' open' : ''}>
      <summary>
        <span class="pt-when"><b>W${esc(e.week)}</b><small>${esc(k[1])}</small></span>
        <span class="pt-title"><span class="pt-ko">${esc(e.title.ko)}</span><span class="pt-en">${esc(e.title.en)}</span></span>
      </summary>
      <div class="pt-body">
        <div class="meta">
          <span class="tag">Week ${esc(e.week)} · ${esc(e.week)}주차</span>
          <span class="tag">${esc(k[0])} · ${esc(k[1])}</span>
          <span class="tag">${esc(e.date)}</span>
          ${(e.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join('')}
          <a class="permalink" href="#${esc(e.id)}" title="이 기록 링크">#</a>
        </div>
      ${e.party && e.party.length ? `<ul class="party">${e.party.map((h) =>
        `<li><b>${esc(h.name)}</b> ${esc(h.cls)} <small>${esc(h.cls_ko || '')}${h.lvl != null ? ` · Lv ${esc(h.lvl)}` : ''}</small></li>`).join('')}</ul>` : ''}
      ${e.newQuirks && e.newQuirks.length ? `<div class="heroes">${e.newQuirks.map((h) => `<div class="hero"><h4>${esc(h.hero)} <small>${esc(h.note || '')}</small></h4>
        <ul class="hq">${(h.pos || []).map((n) => quirk(n, 'pos')).join('')}${(h.neg || []).map((n) => quirk(n, 'neg')).join('')}</ul></div>`).join('')}</div>` : ''}
      ${e.heroes && e.heroes.length ? `<div class="heroes">${e.heroes.map((h) => hero(run, h)).join('')}</div>` : ''}
      ${e.stats && e.stats.length ? `<dl class="stats">${e.stats.map(stat).join('')}</dl>` : ''}
      ${(e.notes || []).map((n) => bi(n)).join('')}
      ${e.lessons && e.lessons.length ? `<div class="lessons"><h4>Takeaways <small>가이드용 메모</small></h4>${e.lessons.map((n) => bi(n)).join('')}</div>` : ''}
      ${e.sources && e.sources.length ? `<p class="srcs">Sources · 출처: ${e.sources.map((x) => `<a href="${esc(x.url)}" rel="noopener" target="_blank">${esc(x.name)}</a>`).join(', ')}</p>` : ''}
      ${e.images && e.images.length ? `<div class="shots">${e.images.map((im) => {
        const src = run.base + im.src;
        return `<figure><a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(im.en)}" loading="lazy"></a>
          <figcaption>${esc(im.en)} <small>${esc(im.ko)}</small></figcaption></figure>`;
      }).join('')}</div>` : ''}
      </div>
    </details>`;
  }

  function weeks(entries) {
    const m = new Map();
    entries.forEach((e) => { if (!m.has(e.week)) m.set(e.week, []); m.get(e.week).push(e); });
    return [...m.entries()];
  }

  function render(run) {
    const latest = run.entries.filter((e) => e.kind !== 'reference').slice(-3);
    return `<section class="pt-run" id="run-${esc(run.id)}">
      <h2 class="section-h">${esc(run.title.en)} <small>${esc(run.title.ko)} · started ${esc(run.started)}</small></h2>
      <dl class="stats settings">${run.settings.map(stat).join('')}</dl>
      <details class="pt-toc" id="toc-${esc(run.id)}">
        <summary>목차 <small>Contents · ${run.entries.length}개 기록</small></summary>
        <div class="pt-weeks">${weeks(run.entries).map(([w, es]) => `<div class="pt-week"><b>${esc(w)}주차</b><ol>${es.map((e) =>
          `<li><a href="#${esc(e.id)}">${esc(e.title.ko)}</a></li>`).join('')}</ol></div>`).join('')}</div>
      </details>
      <div class="pt-tools"><span>기록 <small>최근 3개만 펼쳐 둠</small></span>
        <button type="button" class="toc-tool" data-toggle-all="open">모두 펼치기</button>
        <button type="button" class="toc-tool" data-toggle-all="close">모두 접기</button></div>
      ${run.entries.map((e) => entry(run, e, latest.includes(e))).join('')}
    </section>`;
  }

  root.innerHTML = runs.length ? runs.slice().reverse().map(render).join('') : '<p class="empty">No playthroughs yet · 아직 기록 없음</p>';
})();
