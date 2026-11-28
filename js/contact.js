import { site } from './data.js';
import { t } from './i18n.js';

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

function setError(field, message) {
  const target = document.getElementById(`error-${field}`);
  if (target) target.textContent = message;
}

function validate(values) {
  let valid = true;
  setError('name', '');
  setError('email', '');
  setError('message', '');
  if (!values.name.trim()) {
    setError('name', t('errorName'));
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    setError('email', t('errorEmail'));
    valid = false;
  }
  if (values.message.trim().length < 10) {
    setError('message', t('errorMessage'));
    valid = false;
  }
  return valid;
}

function mailtoFallback(values) {
  const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
  const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} <${values.email}>`);
  window.location.href = `mailto:${site.formEmail}?subject=${subject}&body=${body}`;
}

async function sendMessage(values) {
  const note = document.getElementById('form-note');
  if (!site.web3formsKey) {
    mailtoFallback(values);
    showToast(t('toastFallback'));
    if (note) note.textContent = t('noteFallback');
    return;
  }

  const payload = new FormData();
  payload.append('access_key', site.web3formsKey);
  payload.append('name', values.name);
  payload.append('email', values.email);
  payload.append('message', values.message);
  payload.append('subject', `Portfolio message from ${values.name}`);

  try {
    const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: payload });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Form service unavailable');
    showToast(t('toastSent'));
    if (note) note.textContent = t('noteSent');
  } catch {
    mailtoFallback(values);
    showToast(t('toastDirectFailed'));
    if (note) note.textContent = t('noteDirectUnavailable');
  }
}

async function copyEmail(button) {
  const email = button.dataset.email || site.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(t('toastCopied'));
  } catch {
    const input = document.createElement('textarea');
    input.value = email;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
    showToast(t('toastCopied'));
  }
}

export function initContact() {
  const form = document.getElementById('contact-form');
  const button = document.getElementById('submit-message');
  const copy = document.getElementById('copy-email');

  copy?.addEventListener('click', () => copyEmail(copy));

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      message: form.elements.message.value
    };
    if (!validate(values)) {
      showToast(t('toastValidation'));
      return;
    }
    if (button) {
      button.disabled = true;
      button.textContent = t('sending');
    }
    await sendMessage(values);
    if (button) {
      button.disabled = false;
      button.innerHTML = `<span data-i18n="formSubmit">${t('formSubmit')}</span> <span aria-hidden="true">→</span>`;
    }
    form.reset();
  });
}
