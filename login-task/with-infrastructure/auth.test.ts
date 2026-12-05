import { describe, expect, it } from 'vitest';
import { checkCredentials, validate } from './auth';

describe('Проверка формы', () => {
  it('принимает корректную почту и пароль нужной длины', () => {
    expect(validate('vanya@gmail.com', 'superVanya1234')).toEqual({ email: '', password: '' });
  });

  it('находит ошибку в обоих полях', () => {
    const errors = validate('demo', '123');
    expect(errors.email).toBeTruthy();
    expect(errors.password).toBeTruthy();
  });

  it('сверяет данные с демо-аккаунтом', () => {
    expect(checkCredentials('vanya@gmail.com', 'superVanya1234')).toBe(true);
    expect(checkCredentials('vanya@gmail.com', 'Wrong123')).toBe(false);
  });
});
