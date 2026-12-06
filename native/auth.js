'use strict';

const demoEmail = 'vanya@gmail.com';
const demoPassword = 'superVanya1234';
const storageKey = 'tochka-native-email';

function validate(email, password) {
  return {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Введите почту в формате name@example.com.',
    password: password.length >= 8 ? '' : 'В пароле должно быть хотя бы 8 символов.',
  };
}

const checkCredentials = (email, password) => email === demoEmail && password === demoPassword;

function readEmail() {
  return localStorage.getItem(storageKey) ?? '';
}

function saveEmail(email, remember) {
  if (remember) {
    localStorage.setItem(storageKey, email);
  } else {
    localStorage.removeItem(storageKey);
  }
}
