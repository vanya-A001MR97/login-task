export type ValidationErrors = { email: string; password: string };

const demoEmail = 'vanya@gmail.com';
const demoPassword = 'superVanya1234';
const storageKey = 'tochka-infrastructure-email';

export function validate(email: string, password: string): ValidationErrors {
  return {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Введите почту в формате name@example.com.',
    password: password.length >= 8 ? '' : 'В пароле должно быть хотя бы 8 символов.',
  };
}

export const checkCredentials = (email: string, password: string) => email === demoEmail && password === demoPassword;

export function readEmail(): string {
  return localStorage.getItem(storageKey) ?? '';
}

export function saveEmail(email: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem(storageKey, email);
  } else {
    localStorage.removeItem(storageKey);
  }
}
