// The way to the shop: a tap opens the reel on the page; the video loads only then. Without JavaScript the button opens Instagram.
(() => {
  const link = document.querySelector('.link--video'); if (!link || !window.HTMLDialogElement) return; let box;
  link.addEventListener('click', e => {
    e.preventDefault();
    if (!box) {
      box = document.createElement('dialog'); box.className = 'vid'; box.setAttribute('aria-label', 'الطريق إلى المحل');
      box.innerHTML = '<button class="x" type="button" aria-label="إغلاق · Close">×</button><video controls playsinline preload="none" poster="/assets/video/cover.jpg" src="/assets/video/way.mp4"></video><a class="i"></a>';
      const a = box.querySelector('.i'); a.href = link.href; a.append(document.querySelector('.ico--ig').cloneNode(true), 'شاهدوه على إنستغرام');
      box.addEventListener('close', () => box.querySelector('video').pause());
      box.addEventListener('click', e => { if (e.target === box || e.target.closest('.x')) box.close(); });
      document.body.append(box);
    }
    box.showModal(); box.querySelector('video').play().catch(() => {});
  });
})();
