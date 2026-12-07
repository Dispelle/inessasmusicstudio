// Gallery page: mobile menu toggle + lightbox. The grid is plain links to the full images,
// so everything still works if this file never loads.
(function () {
  var d = document, root = d.documentElement;

  var nav = d.querySelector('.gp-nav'), burger = d.querySelector('.gp-burger');
  burger.addEventListener('click', function () {
    burger.setAttribute('aria-expanded', nav.classList.toggle('open'));
  });

  var lb = d.getElementById('lightbox');
  if (!lb.showModal) return; // no <dialog> support: thumbnails stay plain links

  var items = [].slice.call(d.querySelectorAll('.gp-grid a'));
  var img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), num = d.getElementById('lb-n');
  var i = 0, startX = null, startY = 0;

  function at(n) { return items[(n + items.length) % items.length]; }

  function show(n) {
    i = (n + items.length) % items.length;
    var a = items[i], alt = a.firstElementChild.alt;
    img.src = a.href;
    img.alt = alt;
    img.width = a.dataset.w;
    img.height = a.dataset.h;
    cap.textContent = alt;
    num.textContent = i + 1;
    new Image().src = at(i + 1).href; // preload neighbours
    new Image().src = at(i - 1).href;
  }

  items.forEach(function (a, n) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // let "open in new tab" through
      e.preventDefault();
      show(n);
      lb.showModal(); // native modal: traps focus, makes the page inert, Escape closes
      root.style.overflow = 'hidden';
    });
  });

  lb.addEventListener('close', function () {
    root.style.overflow = '';
    items[i].focus(); // back to the thumbnail of the photo that was showing
  });

  lb.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) {
      if (b.classList.contains('gp-lb-close')) lb.close();
      else show(i + (b.classList.contains('gp-lb-next') ? 1 : -1));
    } else if (e.target === lb || e.target.tagName === 'FIGURE') {
      lb.close(); // click on the backdrop
    }
  });

  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(i + 1);
    else if (e.key === 'ArrowLeft') show(i - 1);
  });

  lb.addEventListener('touchstart', function (e) {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null; // ignore pinch
    startY = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
