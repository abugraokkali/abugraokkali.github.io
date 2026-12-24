// English lives in the HTML; Turkish replaces it on demand.
// The choice is remembered in the visitor's browser.
(() => {
  const TURKISH = {
    greeting: 'Merhaba,\nben Ali Buğra.',
    bio: 'HAVELSAN’da yazılım mühendisiyim, Ankara’da yaşıyorum. Kurumların sistemlerini yönetmek için kullandığı web uygulamalarını geliştiriyorum.',
    work: 'İş tecrübesi',
    role: 'Yazılım Mühendisi',
    period: '2021 – Günümüz',
    education: 'Eğitim',
    university: 'TOBB Ekonomi ve Teknoloji Üniversitesi',
    department: 'Bilgisayar Mühendisliği',
    history: 'Tüm geçmişim LinkedIn’de',
    contact: 'İletişim',
    invitation: 'İş, iş birliği ya da bir merhaba için.',
    notFound: 'Sayfa\nbulunamadı.',
    notFoundText: 'Bu adreste bir şey yok.',
    home: 'Ana sayfaya git',
  };

  const STORAGE_KEY = 'lang';
  const elements = [...document.querySelectorAll('[data-i18n]')];
  const button = document.querySelector('.language');
  const english = Object.fromEntries(elements.map((el) => [el.dataset.i18n, el.innerText]));

  let current = 'en';

  const setLanguage = (language) => {
    const turkish = language === 'tr';
    const texts = turkish ? TURKISH : english;
    current = language;
    document.documentElement.lang = language;
    elements.forEach((el) => {
      el.innerText = texts[el.dataset.i18n];
    });
    button.textContent = turkish ? 'EN' : 'TR';
    button.lang = turkish ? 'en' : 'tr';
    button.setAttribute('aria-label', turkish ? 'Switch to English' : 'Türkçeye geç');
  };

  button.hidden = false;
  button.addEventListener('click', () => {
    setLanguage(current === 'tr' ? 'en' : 'tr');
    try {
      localStorage.setItem(STORAGE_KEY, current);
    } catch {
      /* storage unavailable */
    }
  });

  try {
    if (localStorage.getItem(STORAGE_KEY) === 'tr') setLanguage('tr');
  } catch {
    /* storage unavailable */
  }
})();
