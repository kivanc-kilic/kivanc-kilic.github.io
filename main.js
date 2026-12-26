const root = document.documentElement;
const langButton = document.getElementById('lang');

function setLanguage(lang) {
  root.lang = lang;
  langButton.textContent = lang === 'tr' ? 'EN' : 'TR';
  langButton.setAttribute('aria-label', lang === 'tr' ? 'Switch to English' : "Türkçe'ye geç");
  document.title = lang === 'tr' ? 'Kıvanç Kılıç – Portfolyo' : 'Kıvanç Kılıç – Portfolio';
}

// ?lang=en opens the English version directly.
setLanguage(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'tr');
langButton.addEventListener('click', () => setLanguage(root.lang === 'tr' ? 'en' : 'tr'));

const layers = [...document.querySelectorAll('.stage img')];
const layerButtons = [...document.querySelectorAll('.layers button')];
layerButtons.forEach((button, i) => button.addEventListener('click', () => {
  layers.forEach((img, j) => img.classList.toggle('on', i === j));
  layerButtons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
}));
