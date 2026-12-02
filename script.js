(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  var lightbox = document.querySelector('.lightbox');
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile-btn'));
  if (!lightbox || !tiles.length || typeof lightbox.showModal !== 'function') return;

  var img = lightbox.querySelector('.lightbox-img');
  var caption = lightbox.querySelector('.lightbox-caption');
  var current = 0;

  var photos = tiles.map(function (btn) {
    var tileImg = btn.querySelector('img');
    return {
      src: tileImg.getAttribute('src'),
      alt: tileImg.getAttribute('alt'),
      label: btn.querySelector('.tile-label').textContent
    };
  });

  function show(index) {
    current = (index + photos.length) % photos.length;
    img.src = photos[current].src;
    img.alt = photos[current].alt;
    caption.textContent = photos[current].label + ' — ' + (current + 1) + ' of ' + photos.length;
  }

  tiles.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      show(i);
      lightbox.showModal();
    });
  });

  lightbox.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  lightbox.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  lightbox.querySelector('.lb-close').addEventListener('click', function () { lightbox.close(); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  var touchStartX = null;
  img.addEventListener('touchstart', function (e) { touchStartX = e.touches[0].clientX; }, { passive: true });
  img.addEventListener('touchend', function (e) {
    if (touchStartX === null) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    touchStartX = null;
  });
  lightbox.addEventListener('close', function () {
    if (tiles[current]) tiles[current].focus();
  });
})();
