const form = document.querySelector('form[data-whatsapp]');
const submit = form.querySelector('button[type="submit"]');
const fallback = form.querySelector('#whatsapp-alternativo');
const fallbackLink = fallback.querySelector('a');
const fields = [...form.querySelectorAll('[data-message-label]')];

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const message = [
    'Hola, Cathi. Quiero postular a tu equipo FWP.',
    '',
    ...fields
      .filter((field) => field.value.trim())
      .map((field) => `${field.dataset.messageLabel}: ${field.value.trim()}`),
  ].join('\n');

  const url = new URL(form.dataset.whatsapp);
  url.searchParams.set('text', message);
  fallbackLink.href = url.href;
  fallback.hidden = false;
  window.open(url.href, '_blank', 'noopener,noreferrer');
});

form.addEventListener('input', () => {
  fallback.hidden = true;
  fallbackLink.removeAttribute('href');
});

submit.disabled = false;
