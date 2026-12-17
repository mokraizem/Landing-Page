const button = document.getElementById('lang');
const items = document.querySelectorAll('[data-ar]');
items.forEach(el => el.dataset.en = el.textContent);

button.addEventListener('click', () => {
  const lang = document.documentElement.lang === 'en' ? 'ar' : 'en';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  items.forEach(el => el.textContent = el.dataset[lang]);
  button.textContent = lang === 'ar' ? 'English' : 'العربية';
});
