// Product carousel: endless, swipe or arrows, with groups. Without JavaScript the whole section is hidden (noscript in index.html).
(() => {
  const box = document.querySelector('.products'), ul = box.querySelector('ul'), all = [...ul.children];
  let li = all, n = li.length, p = 0, raf = 0, near = false;
  box.classList.add('is-car');
  const nav = document.createElement('div'); nav.className = 'car-nav';
  nav.innerHTML = '<button type="button" aria-label="السابق">›</button><div class="dots" aria-live="polite"></div><button type="button" aria-label="التالي">‹</button>';
  ul.after(nav);
  const bar = nav.querySelector('.dots'), [prev, next] = nav.querySelectorAll('button');
  let dots = [];

  const dist = i => { let d = ((i - p) % n + n) % n; return d > n / 2 ? d - n : d; };   // how far card i is from the middle
  const draw = () => {
    const w = li[0].offsetWidth;
    li.forEach((el, i) => {
      const d = dist(i), a = Math.abs(d), im = el.querySelector('img');
      const x = Math.sign(d) * (a <= 1 ? a * .8 : .8 + (a - 1) * .62) * w, s = 1 - .15 * Math.min(a, 3);
      el.style.transform = `translate3d(${-x}px,0,0) scale(${s})`;   // right to left: the next one waits on the left
      if (near && a <= 3 && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; }   // a photo loads only when it comes near
      el.style.zIndex = 100 - Math.round(a * 10);
      el.style.visibility = a > 2.9 ? 'hidden' : '';
      el.style.opacity = a > 2 ? Math.max(0, 1 - (a - 2) / .9) : 1;
      el.style.setProperty('--shade', Math.min(1, a * .72));
      el.style.setProperty('--side', d > 0 ? 'right' : 'left');
      el.style.setProperty('--sign', Math.max(0, 1 - a * 2.2));
    });
    const now = ((Math.round(p) % n) + n) % n;
    if (n > 12) bar.textContent = (now + 1) + ' / ' + n; else dots.forEach((e, i) => e.classList.toggle('on', i === now));
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const go = (to, slow) => {
    cancelAnimationFrame(raf);
    const from = p, t0 = performance.now(), ms = calm.matches ? 1 : slow ? 1200 : 650;
    const step = t => { const k = Math.max(0, Math.min(1, (t - t0) / ms)); p = from + (to - from) * (slow ? k * k * (3 - 2 * k) : 1 - Math.pow(1 - k, 4)); draw(); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };

  // moves by itself, one photo every 4 seconds; stops when the visitor swipes, taps or uses the arrows; choosing a group starts it again
  const EVERY = 4000, saver = navigator.connection && navigator.connection.saveData, mouse = matchMedia('(hover: hover)');
  let auto = !saver, seen = false, due = 0;
  const rest = () => { due = performance.now() + EVERY; };
  const run = on => { auto = on && !saver; bar.setAttribute('aria-live', auto ? 'off' : 'polite'); rest(); };
  const ready = () => { const im = li[(((Math.round(p) + 1) % n) + n) % n].querySelector('img'); return !im.dataset.src && im.complete && im.naturalWidth; };   // on slow internet it waits for the photo
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; rest(); }, { threshold: .6 }).observe(ul);
  setInterval(() => {
    if (!auto || !seen || n < 2 || document.hidden || calm.matches || x0 !== null || (mouse.matches && ul.matches(':hover')) || box.querySelector(':focus-visible')) return rest();
    if (performance.now() >= due && ready()) { go(Math.round(p) + 1, true); rest(); }
  }, 250);

  let x0 = null, p0 = 0, moved = false;
  ul.addEventListener('pointerdown', e => { x0 = e.clientX; p0 = p; moved = false; cancelAnimationFrame(raf); });
  addEventListener('pointermove', e => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 6) moved = true; p = p0 + dx / (li[0].offsetWidth * .8); draw(); });
  const end = () => { if (x0 === null) return; const v = p - p0; x0 = null; go(Math.abs(v) > .12 ? Math.round(p0) + Math.sign(v) * Math.max(1, Math.round(Math.abs(v))) : Math.round(p0)); };
  addEventListener('pointerup', () => { if (x0 !== null) run(false); end(); }); addEventListener('pointercancel', end);   // a finger that only scrolls the page does not stop it
  ul.addEventListener('dragstart', e => e.preventDefault());
  ul.addEventListener('click', e => {   // the middle photo opens WhatsApp; a photo at the side first comes to the middle
    const i = li.indexOf(e.target.closest('li')); if (i < 0) return;
    const d = Math.round(dist(i)); if (moved || d) e.preventDefault(); if (!moved && d) go(Math.round(p) + d);
  }, true);
  next.onclick = () => { run(false); go(Math.round(p) + 1); }; prev.onclick = () => { run(false); go(Math.round(p) - 1); };

  // groups: every photo carries data-g; a group's button exists only while it has a photo
  const tabs = [...box.querySelectorAll('.groups button')];
  const fill = g => {
    li = all.filter(e => g === 'all' || e.dataset.g === g); n = li.length; all.forEach(e => e.hidden = !li.includes(e));
    bar.innerHTML = n > 12 ? '' : '<i></i>'.repeat(n); dots = [...bar.querySelectorAll('i')]; nav.hidden = n < 2; p = 0; draw();
  };
  tabs.forEach(b => {
    const g = b.dataset.g; if (g !== 'all' && !all.some(e => e.dataset.g === g)) b.hidden = true;
    b.onclick = () => { if (b.getAttribute('aria-pressed') === 'true') return; tabs.forEach(o => o.setAttribute('aria-pressed', o === b)); cancelAnimationFrame(raf); ul.classList.add('swap'); setTimeout(() => { fill(g); ul.classList.remove('swap'); run(true); }, 220); };
  });
  addEventListener('resize', draw); fill('all'); run(true);
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { near = true; o.disconnect(); draw(); } }, { rootMargin: '400px' }).observe(ul);
})();
