/* Playthrough log renderer. Data: playthroughs/<id>/log.js (window.DD_PLAYTHROUGHS). */
(function () {
  'use strict';
  const runs = window.DD_PLAYTHROUGHS || [];
  const root = document.getElementById('pt');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KIND = { town: ['Town', '마을'], expedition: ['Expedition', '원정'], event: ['Event', '이벤트'] };

  const bi = (o, cls = '') => `<p class="bi ${cls}"><span class="en">${esc(o.en)}</span><span class="kor">${esc(o.ko)}</span></p>`;
  const stat = (s) => `<div class="stat"><dt>${esc(s.en)} <small>${esc(s.ko)}</small></dt><dd>${esc(s.value)}</dd></div>`;

  function entry(run, e) {
    const k = KIND[e.kind] || [e.kind, ''];
    return `<article class="pt-entry" id="${esc(e.id)}">
      <header>
        <div class="meta">
          <span class="tag">Week ${esc(e.week)} · ${esc(e.week)}주차</span>
          <span class="tag">${esc(k[0])} · ${esc(k[1])}</span>
          <span class="tag">${esc(e.date)}</span>
          ${(e.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join('')}
        </div>
        <h3><a href="#${esc(e.id)}">${esc(e.title.en)}</a> <span class="ko">${esc(e.title.ko)}</span></h3>
      </header>
      ${e.party && e.party.length ? `<ul class="party">${e.party.map((h) =>
        `<li><b>${esc(h.name)}</b> ${esc(h.cls)} <small>${esc(h.cls_ko || '')}${h.lvl != null ? ` · Lv ${esc(h.lvl)}` : ''}</small></li>`).join('')}</ul>` : ''}
      ${e.stats && e.stats.length ? `<dl class="stats">${e.stats.map(stat).join('')}</dl>` : ''}
      ${(e.notes || []).map((n) => bi(n)).join('')}
      ${e.lessons && e.lessons.length ? `<div class="lessons"><h4>Takeaways <small>가이드용 메모</small></h4>${e.lessons.map((n) => bi(n)).join('')}</div>` : ''}
      ${e.images && e.images.length ? `<div class="shots">${e.images.map((im) => {
        const src = run.base + im.src;
        return `<figure><a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(im.en)}" loading="lazy"></a>
          <figcaption>${esc(im.en)} <small>${esc(im.ko)}</small></figcaption></figure>`;
      }).join('')}</div>` : ''}
    </article>`;
  }

  function render(run) {
    return `<section class="pt-run" id="run-${esc(run.id)}">
      <h2 class="section-h">${esc(run.title.en)} <small>${esc(run.title.ko)} · started ${esc(run.started)}</small></h2>
      <dl class="stats settings">${run.settings.map(stat).join('')}</dl>
      <nav class="pt-toc">${run.entries.map((e) => `<a href="#${esc(e.id)}">W${esc(e.week)} · ${esc(e.title.ko)}</a>`).join('')}</nav>
      ${run.entries.map((e) => entry(run, e)).join('')}
    </section>`;
  }

  root.innerHTML = runs.length ? runs.slice().reverse().map(render).join('') : '<p class="empty">No playthroughs yet · 아직 기록 없음</p>';
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
