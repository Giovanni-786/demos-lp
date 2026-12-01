/* Comportamentos: menu fixo, busca, gaveta mobile, redes, voltar ao topo */
(function () {
  var header = document.querySelector('.site-header');
  var totop = document.querySelector('[data-totop]');

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-stuck', y > 160);
    if (totop) totop.classList.toggle('is-visible', y > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Busca (abre o campo; o site original também só mostra o campo)
  var search = document.querySelector('[data-search]');
  var searchBtn = document.querySelector('[data-search-toggle]');
  if (search && searchBtn) {
    searchBtn.addEventListener('click', function () {
      search.classList.toggle('is-open');
      if (search.classList.contains('is-open')) search.querySelector('input').focus();
    });
  }

  // Gaveta mobile
  var drawer = document.querySelector('[data-drawer]');
  var openBtn = document.querySelector('[data-drawer-open]');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || e.target.closest('[data-drawer-close]')) setDrawer(false);
    });
    drawer.querySelectorAll('[data-acc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.closest('.drawer__group');
        var open = !group.classList.contains('is-open');
        group.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });

  // Barra de redes sociais recolhível
  var social = document.querySelector('[data-social]');
  var socialBtn = document.querySelector('[data-social-toggle]');
  if (social && socialBtn) {
    socialBtn.addEventListener('click', function () { social.classList.toggle('is-hidden'); });
  }
})();
