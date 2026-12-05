import { checkCredentials, readEmail, saveEmail, validate } from './auth';

const form = document.querySelector<HTMLFormElement>('#login-form')!;
const emailInput = document.querySelector<HTMLInputElement>('#email')!;
const passwordInput = document.querySelector<HTMLInputElement>('#password')!;
const rememberInput = document.querySelector<HTMLInputElement>('#remember')!;
const toggle = document.querySelector<HTMLButtonElement>('#toggle-password')!;
const status = document.querySelector<HTMLElement>('#status')!;
const logout = document.querySelector<HTMLButtonElement>('#logout')!;
const card = document.querySelector<HTMLElement>('.card')!;
const loginHeading = document.querySelector<HTMLElement>('#page-title')!;

function showStatus(message: string, kind: '' | 'error' | 'success' = '') {
  status.textContent = message;
  status.dataset.kind = kind;
}

function showError(input: HTMLInputElement, message: string) {
  document.getElementById(input.id + '-error')!.textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
}

function setPasswordVisible(visible: boolean) {
  passwordInput.type = visible ? 'text' : 'password';
  toggle.setAttribute('aria-pressed', String(visible));
  toggle.textContent = visible ? 'Скрыть' : 'Показать';
}

function showSession(email: string, animate = false) {
  form.hidden = Boolean(email);
  logout.hidden = !email;
  loginHeading.textContent = email ? 'Вы вошли' : 'Вход в аккаунт';
  card.classList.toggle('celebrate', animate && Boolean(email));
  showStatus(email ? 'Вы вошли как ' + email : '', email ? 'success' : '');
}

function signIn(email: string) {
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
for (const button of form.querySelectorAll<HTMLButtonElement>('[data-provider]')) {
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
