// Top tab bar: one scrollable row. Fades the edge that has more tabs and keeps the active tab in view.
(function () {
  const nav = document.querySelector('.tabs');
  if (!nav) return;
  function edges() {
    const max = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle('more-left', nav.scrollLeft > 2);
    nav.classList.toggle('more-right', nav.scrollLeft < max - 2);
  }
  function reveal(smooth) {
    const cur = nav.querySelector('[aria-selected="true"], [aria-current="page"]');
    if (!cur) return;
    const l = cur.offsetLeft - nav.offsetLeft, r = l + cur.offsetWidth;
    const pad = 40;
    let to = null;
    if (l - pad < nav.scrollLeft) to = l - pad;
    else if (r + pad > nav.scrollLeft + nav.clientWidth) to = r + pad - nav.clientWidth;
    if (to !== null) nav.scrollTo({ left: Math.max(0, to), behavior: smooth ? 'smooth' : 'auto' });
  }
  nav.addEventListener('scroll', edges, { passive: true });
  window.addEventListener('resize', () => { reveal(false); edges(); });
  new MutationObserver(() => { reveal(true); edges(); }).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
  // Vertical mouse wheel scrolls the row sideways on desktop.
  nav.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && nav.scrollWidth > nav.clientWidth) { nav.scrollLeft += e.deltaY; e.preventDefault(); }
  }, { passive: false });
  reveal(false); edges();
})();
