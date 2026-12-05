'use strict';

const form = document.querySelector('#login-form');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const rememberInput = document.querySelector('#remember');
const toggle = document.querySelector('#toggle-password');
const status = document.querySelector('#status');
const logout = document.querySelector('#logout');
const card = document.querySelector('.card');
const loginHeading = document.querySelector('#page-title');

function showStatus(message, kind = '') {
  status.textContent = message;
  status.dataset.kind = kind;
}

function showError(input, message) {
  document.getElementById(input.id + '-error').textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
}

function setPasswordVisible(visible) {
  passwordInput.type = visible ? 'text' : 'password';
  toggle.setAttribute('aria-pressed', String(visible));
  toggle.textContent = visible ? 'Скрыть' : 'Показать';
}

function showSession(email, animate = false) {
  form.hidden = Boolean(email);
  logout.hidden = !email;
  loginHeading.textContent = email ? 'Вы вошли' : 'Вход в аккаунт';
  card.classList.toggle('celebrate', animate && Boolean(email));
  showStatus(email ? 'Вы вошли как ' + email : '', email ? 'success' : '');
}

function signIn(email) {
  saveEmail(email, rememberInput.checked);
  passwordInput.value = '';
  setPasswordVisible(false);
  showSession(email, true);
  logout.focus();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const errors = validate(email, password);
  showError(emailInput, errors.email);
  showError(passwordInput, errors.password);
  showStatus('');
  if (errors.email || errors.password) {
    (errors.email ? emailInput : passwordInput).focus();
    return;
  }
  if (!checkCredentials(email, password)) {
    showStatus('Неверная почта или пароль.', 'error');
    return;
  }
  signIn(email);
});

for (const input of [emailInput, passwordInput]) {
  input.addEventListener('input', () => {
    showError(input, '');
    showStatus('');
  });
}

toggle.addEventListener('click', () => setPasswordVisible(passwordInput.type === 'password'));
for (const button of form.querySelectorAll('[data-provider]')) {
  button.addEventListener('click', () => signIn(button.dataset.provider + '@example.com'));
}

logout.addEventListener('click', () => {
  saveEmail('', false);
  form.reset();
  showError(emailInput, '');
  showError(passwordInput, '');
  showSession('');
  emailInput.focus();
});

showSession(readEmail());
