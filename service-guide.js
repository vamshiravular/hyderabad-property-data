(() => {
  const buttons = [...document.querySelectorAll('[data-guide-language]')];
  const checks = [...document.querySelectorAll('[data-document-check]')];
  const status = document.querySelector('[data-check-count]');
  function updateCount() {
    const selected = checks.filter(input => input.checked).length;
    status.textContent = document.documentElement.lang === 'te'
      ? `${checks.length} అంశాల్లో ${selected} సిద్ధం`
      : `${selected} of ${checks.length} items ready`;
  }
  function setLanguage(lang) {
    document.documentElement.lang = lang;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.guideLanguage === lang)));
    try { localStorage.setItem('hyderabad-everyday-language', lang); } catch {}
    updateCount();
  }
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.guideLanguage)));
  checks.forEach(input => input.addEventListener('change', updateCount));
  document.querySelector('.print-guide').addEventListener('click', () => window.print());
  let language = 'en';
  try { if (localStorage.getItem('hyderabad-everyday-language') === 'te') language = 'te'; } catch {}
  setLanguage(language);
})();
