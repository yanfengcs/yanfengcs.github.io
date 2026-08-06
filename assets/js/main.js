(function () {
  const toggle = document.getElementById('language-toggle');
  const english = Array.from(document.querySelectorAll('.lang-en'));
  const chinese = Array.from(document.querySelectorAll('.lang-zh'));
  let language = localStorage.getItem('feng-yan-language') === 'zh' ? 'zh' : 'en';

  function applyLanguage() {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    english.forEach((element) => { element.hidden = language !== 'en'; });
    chinese.forEach((element) => { element.hidden = language !== 'zh'; });
    toggle.textContent = language === 'en' ? '中文' : 'EN';
    toggle.setAttribute('aria-label', language === 'en' ? '切换为中文' : 'Switch to English');
  }

  toggle.addEventListener('click', function () {
    language = language === 'en' ? 'zh' : 'en';
    localStorage.setItem('feng-yan-language', language);
    applyLanguage();
  });

  applyLanguage();
})();
