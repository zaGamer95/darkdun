// Page polish shared by index.html and playthrough.html:
// - text-heavy tabs: each "h3.section-h" block becomes a collapsible section, with a contents bar on top
// - open/closed state of every collapsible (details[id]) is remembered per browser
// - wide text tables get cell labels so they can stack as cards on phones
(function () {
  'use strict';
  const KEY = 'dd1-ui-open-v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* private mode */ } };

  // Keep the sticky header height in a CSS variable so scroll targets land below it.
  const top = document.querySelector('.top');
  const setTop = () => top && document.documentElement.style.setProperty('--top-h', top.offsetHeight + 'px');
  setTop();
  window.addEventListener('resize', setTop);

  function remember(d) {
    if (!d.id || d.dataset.remember) return;
    d.dataset.remember = '1';
    if (d.id in saved) d.open = saved[d.id];
    d.addEventListener('toggle', () => { saved[d.id] = d.open; save(); });
  }

  function headText(h) {
    const c = h.cloneNode(true);
    c.querySelectorAll('small').forEach((s) => s.remove());
    return c.textContent.replace(/\s+/g, ' ').trim();
  }

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function goTo(d) {
    d.open = true;
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Build the contents bar for a list of collapsible blocks.
  function tocBar(items, label) {
    const nav = el('nav', 'sec-toc');
    nav.setAttribute('aria-label', label || '목차');
    const list = el('div', 'sec-toc-list');
    items.forEach((d) => {
      const b = el('button', 'toc-item');
      b.type = 'button';
      b.textContent = d.dataset.title;
      b.addEventListener('click', () => goTo(d));
      list.appendChild(b);
    });
    const tools = el('div', 'sec-toc-tools');
    const mk = (txt, open) => {
      const b = el('button', 'toc-tool', txt);
      b.type = 'button';
      b.addEventListener('click', () => items.forEach((d) => { d.open = open; }));
      return b;
    };
    tools.append(mk('모두 펼치기', true), mk('모두 접기', false));
    nav.append(el('span', 'sec-toc-h', '목차 <small>Contents</small>'), list, tools);
    return nav;
  }

  // Static tabs: wrap "h3.section-h + following siblings" into <details class="sec">.
  function sectionize(panel) {
    const items = [];
    let body = null;
    let n = 0;
    let firstBlock = null;
    [...panel.children].forEach((node) => {
      if (node.matches('h3.section-h')) {
        const d = el('details', 'sec');
        d.id = `${panel.id}-s${n++}`;
        d.open = true;
        d.dataset.title = headText(node);
        const sum = el('summary', 'sec-sum');
        panel.insertBefore(d, node);
        sum.appendChild(node);
        d.appendChild(sum);
        body = el('div', 'sec-body');
        d.appendChild(body);
        items.push(d);
        if (!firstBlock) firstBlock = d;
        return;
      }
      if (node.matches('details.primer:not(.cost)')) {
        // A standalone note box: its own entry in the contents bar, ends the current section.
        body = null;
        if (!node.id) node.id = `${panel.id}-s${n++}`;
        const sm = node.querySelector('summary');
        node.dataset.title = sm ? headText(sm) : '메모';
        items.push(node);
        if (!firstBlock) firstBlock = node;
        return;
      }
      if (body) body.appendChild(node);
    });
    // h4.section-h inside a section: nested sub-section, closed by default (long lists).
    panel.querySelectorAll('.sec-body > h4.section-h').forEach((h, i) => {
      const d = el('details', 'sec sub');
      d.id = `${panel.id}-sub${i}`;
      d.dataset.title = headText(h);
      const sum = el('summary', 'sec-sum');
      h.parentNode.insertBefore(d, h);
      sum.appendChild(h);
      d.appendChild(sum);
      const b = el('div', 'sec-body');
      d.appendChild(b);
      let nx = d.nextElementSibling;
      while (nx && !nx.matches('h4.section-h, h3.section-h')) { const k = nx.nextElementSibling; b.appendChild(nx); nx = k; }
    });
    if (items.length >= 2 && firstBlock) panel.insertBefore(tocBar(items), firstBlock);
    panel.querySelectorAll('details[id]').forEach(remember);
  }

  // Tables whose cells hold sentences stack into cards on narrow screens.
  function labelTables(root) {
    root.querySelectorAll('table.unlocks').forEach((t) => {
      if (t.closest('.primer.cost')) return;
      const heads = [...t.querySelectorAll('thead th')].map((th) => th.textContent.replace(/\s+/g, ' ').trim());
      if (heads.length < 3) return;
      // Skip number grids (e.g. 50% / 75% / 100%): stack only when the cells hold words.
      const cells = [...t.querySelectorAll('tbody tr')].flatMap((tr) => [...tr.children].slice(1));
      const avg = cells.reduce((n, td) => n + td.textContent.trim().length, 0) / Math.max(1, cells.length);
      if (avg < 8) return;
      t.classList.add('stack');
      t.querySelectorAll('tbody tr').forEach((tr) => {
        [...tr.children].forEach((td, i) => { if (heads[i]) td.dataset.label = heads[i]; });
      });
    });
  }

  ['tab-hamlet', 'tab-events', 'tab-farmstead', 'tab-arena', 'tab-quests', 'tab-map'].forEach((id) => {
    const p = document.getElementById(id);
    if (p) sectionize(p);
  });
  labelTables(document);

  // Playthrough page: entries are <details class="pt-entry">, rendered by playthrough.js.
  const pt = document.getElementById('pt');
  if (pt) {
    pt.querySelectorAll('details[id]').forEach(remember);
    const openHash = () => {
      const t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t && t.tagName === 'DETAILS') { t.open = true; t.scrollIntoView(); }
    };
    openHash();
    window.addEventListener('hashchange', openHash);
    pt.querySelectorAll('[data-toggle-all]').forEach((b) => b.addEventListener('click', () => {
      const open = b.dataset.toggleAll === 'open';
      pt.querySelectorAll('details.pt-entry').forEach((d) => { d.open = open; });
    }));
  }
  // Re-measure after fonts/layout settle.
  window.addEventListener('load', setTop);
})();
