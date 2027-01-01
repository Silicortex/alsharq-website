// The way to the shop: a tap opens the reel on the page; the video loads only then. Without JavaScript the button opens Instagram.
(() => {
  const link = document.querySelector('.link--video'); if (!link || !window.HTMLDialogElement) return; let box;
  link.addEventListener('click', e => {
    e.preventDefault();
    if (!box) {
      box = document.createElement('dialog'); box.className = 'vid'; box.setAttribute('aria-label', 'الطريق إلى المحل');
      box.innerHTML = '<button class="x" type="button" aria-label="إغلاق · Close">×</button><video controls playsinline preload="none" poster="/assets/video/cover.jpg" src="/assets/video/way.mp4"></video><div class="see"></div>';
      for (const [ico, href, on] of [['.ico--ig', link.href, 'على إنستغرام'], ['.ico--fb', link.dataset.fb, 'على فيسبوك']]) {
        const a = document.createElement('a'), t = document.createElement('span'); a.href = href;
        t.innerHTML = `شاهدوه<small>${on}</small>`; a.append(document.querySelector(ico).cloneNode(true), t); box.querySelector('.see').append(a);
      }
      box.addEventListener('close', () => box.querySelector('video').pause());
      box.addEventListener('click', e => { if (e.target === box || e.target.closest('.x')) box.close(); });
      document.body.append(box);
    }
    box.showModal(); box.querySelector('video').play().catch(() => {});
  });
})();
