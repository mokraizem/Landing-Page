const root = document.documentElement;
const langButton = document.getElementById('lang');
const items = document.querySelectorAll('[data-ar]');
items.forEach(el => el.dataset.en = el.textContent);

langButton.addEventListener('click', () => {
  const lang = root.lang === 'en' ? 'ar' : 'en';
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  items.forEach(el => el.textContent = el.dataset[lang]);
  langButton.querySelector('small').textContent = lang === 'ar' ? 'EN' : 'AR';
  status.textContent = '';
});

document.getElementById('theme').addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  try { localStorage.theme = theme; } catch (e) {}
});

// Contact form: Web3Forms delivers to the email linked to the access key,
// so the address never appears in the website's code.
const form = document.getElementById('form');
const status = document.getElementById('status');
const say = (en, ar) => status.textContent = root.lang === 'ar' ? ar : en;

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (form.access_key.value === 'YOUR_ACCESS_KEY') {
    return say('The form is not set up yet.', 'النموذج غير مفعّل بعد.');
  }
  const button = form.querySelector('[type=submit]');
  button.disabled = true;
  say('Sending…', 'جارٍ الإرسال…');
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) {
      // Show the real reason from Web3Forms so problems can be diagnosed
      const reason = result.message || `HTTP ${response.status}`;
      console.error('Web3Forms error:', response.status, result);
      return say(`Could not send: ${reason}`, `تعذّر الإرسال: ${reason}`);
    }
    form.reset();
    say('Thank you, your message was sent.', 'شكراً، تم إرسال رسالتك.');
  } catch (e) {
    console.error('Network error:', e);
    say(`Could not send (network problem: ${e.message}). Please try again.`, `تعذّر الإرسال (مشكلة في الاتصال). حاول مرة أخرى.`);
  } finally {
    button.disabled = false;
  }
});

// Menu filter
const cards = document.querySelectorAll('article');
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  cards.forEach(card => card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter);
}));

// Dish details sheet
const sheet = document.getElementById('sheet');
const open = card => {
  document.getElementById('sheet-body').replaceChildren(...[...card.children].map(el => el.cloneNode(true)));
  sheet.showModal();
};
cards.forEach(card => {
  card.addEventListener('click', () => open(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); }
  });
});
sheet.addEventListener('click', e => {
  if (e.target === sheet || e.target.closest('.close')) sheet.close();
});

// Fade sections in while scrolling
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('shown'); reveal.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('section:not(.hero)').forEach(s => { s.classList.add('reveal'); reveal.observe(s); });

  // Highlight the current section in the navbar
  const spy = new IntersectionObserver(entries => entries.forEach(entry => {
    const link = document.querySelector(`.nav nav a[href="#${entry.target.id}"]`);
    link?.classList.toggle('active', entry.isIntersecting);
  }), { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('section[id]').forEach(s => spy.observe(s));
}
