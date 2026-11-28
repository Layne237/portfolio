import { site } from './data.js';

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
    setError('name', 'Please enter your name.');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    setError('email', 'Please enter a valid email address.');
    valid = false;
  }
  if (values.message.trim().length < 10) {
    setError('message', 'Please write at least 10 characters.');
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
    showToast('Your email client is opening with the message ready to send.');
    if (note) note.textContent = 'Add a Web3Forms access key in js/data.js to submit directly from this page.';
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
    showToast('Message sent — thank you!');
    if (note) note.textContent = 'Message delivered. I will reply as soon as I can.';
  } catch {
    mailtoFallback(values);
    showToast('Direct sending failed — your email client is opening instead.');
    if (note) note.textContent = 'Using the email fallback while the form service is unavailable.';
  }
}

async function copyEmail(button) {
  const email = button.dataset.email || site.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast('Email copied to clipboard.');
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
    showToast('Email copied to clipboard.');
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
      showToast('Please check the highlighted fields.');
      return;
    }
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
    await sendMessage(values);
    if (button) {
      button.disabled = false;
      button.innerHTML = 'Send message <span aria-hidden="true">→</span>';
    }
    form.reset();
  });
}
