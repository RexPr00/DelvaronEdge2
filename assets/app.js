(function () {
  const body = document.body;
  const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function setupLang(scope) {
    const wrap = scope.querySelector('.lang');
    if (!wrap) return;
    const toggle = wrap.querySelector('.lang-toggle');
    toggle.addEventListener('click', () => wrap.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) wrap.classList.remove('open');
    });
  }

  function trapFocus(container, isActive) {
    function onKey(e) {
      if (!isActive()) return;
      if (e.key !== 'Tab') return;
      const list = [...container.querySelectorAll(focusableSelector)];
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKey);
  }

  const drawer = document.querySelector('.drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const burger = document.querySelector('.burger');
  const closeDrawer = document.querySelector('.close-drawer');

  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    body.style.overflow = open ? 'hidden' : '';
    if (open) drawer.querySelector('a, button')?.focus();
  }

  burger?.addEventListener('click', () => setDrawer(true));
  closeDrawer?.addEventListener('click', () => setDrawer(false));
  backdrop?.addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawer(false);
      document.querySelector('.modal.open') && closeModal();
    }
  });
  trapFocus(drawer || document.body, () => drawer?.classList.contains('open'));

  document.querySelectorAll('.faq-item .faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      document.querySelectorAll('.faq-item').forEach((f) => f !== item && f.classList.remove('open'));
      item.classList.toggle('open');
    });
  });

  const modal = document.querySelector('.modal');
  const openBtn = document.querySelectorAll('[data-open-privacy]');
  const closeBtns = document.querySelectorAll('[data-close-privacy]');

  function openModal() {
    modal?.classList.add('open');
    body.style.overflow = 'hidden';
    modal?.querySelector('.icon-btn')?.focus();
  }
  function closeModal() {
    modal?.classList.remove('open');
    if (!drawer?.classList.contains('open')) body.style.overflow = '';
  }
  openBtn.forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
  closeBtns.forEach((b) => b.addEventListener('click', () => closeModal()));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  trapFocus(modal || document.body, () => modal?.classList.contains('open'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  setupLang(document);
  document.querySelectorAll('.drawer').forEach(setupLang);
})();
