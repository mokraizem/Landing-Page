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
    const result = await response.json();
    if (!result.success) throw new Error();
    form.reset();
    say('Thank you, your message was sent.', 'شكراً، تم إرسال رسالتك.');
  } catch (e) {
    say('Could not send. Please try again.', 'تعذّر الإرسال. حاول مرة أخرى.');
  } finally {
    button.disabled = false;
  }
});
