document.addEventListener('DOMContentLoaded', () => {

  /* ===== Mobile menu ===== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  /* ===== Buy modal ===== */
  const buyModal = document.getElementById('buy-modal');
  const buyModalClose = document.getElementById('buy-modal-close');

  document.querySelectorAll('[data-buy]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      if (!buyModal) return;
      buyModal.classList.remove('hidden');
      /* reset form each open */
      const content = buyModal.querySelector('[data-form-content]');
      const success = buyModal.querySelector('[data-form-success]');
      const emailInput = buyModal.querySelector('input[type="email"]');
      if (content) content.classList.remove('hidden');
      if (success) success.classList.add('hidden');
      if (emailInput) emailInput.value = '';
      /* retrigger modal animation */
      const inner = document.getElementById('buy-modal-inner');
      if (inner) {
        inner.classList.remove('modal-animate');
        void inner.offsetWidth;
        inner.classList.add('modal-animate');
      }
    });
  });

  function closeBuyModal() {
    if (buyModal) buyModal.classList.add('hidden');
  }

  if (buyModalClose) buyModalClose.addEventListener('click', closeBuyModal);
  if (buyModal) {
    buyModal.addEventListener('click', e => {
      if (e.target === buyModal) closeBuyModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeBuyModal();
    });
  }

  /* ===== Avísame button ===== */
  const avisameBtns = document.querySelectorAll('[data-avisame]');
  avisameBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = buyModal && buyModal.querySelector('[data-form-content]');
      const success = buyModal && buyModal.querySelector('[data-form-success]');
      if (content) content.classList.add('hidden');
      if (success) success.classList.remove('hidden');
    });
  });

  /* ===== Suggestion form ===== */
  const suggForm = document.getElementById('suggestion-form');
  const suggSuccess = document.getElementById('suggestion-success');
  if (suggForm) {
    suggForm.addEventListener('submit', e => {
      e.preventDefault();
      suggForm.classList.add('hidden');
      if (suggSuccess) suggSuccess.classList.remove('hidden');
    });
  }

  /* ===== Scroll indicator fade ===== */
  const scrollIndicator = document.getElementById('scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      const opacity = Math.max(0, 1 - window.scrollY / 200);
      scrollIndicator.style.opacity = opacity;
    }, { passive: true });
  }

});
