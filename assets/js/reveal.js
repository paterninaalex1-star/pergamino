(function () {
  'use strict';

  function initReveal() {
    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -10% 0px'
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initMapPins() {
    var mapsWrap = document.querySelectorAll('.map-pins-wrap');
    if (!mapsWrap.length) return;

    var mapObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('pins-visible');
          mapObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    mapsWrap.forEach(function (wrap) {
      mapObserver.observe(wrap);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initReveal();
      initMapPins();
    });
  } else {
    initReveal();
    initMapPins();
  }
})();
