import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function fillForm(password: string) {
  fireEvent.change(screen.getByLabelText('Почта'), { target: { value: 'vanya@gmail.com' } });
  fireEvent.change(screen.getByLabelText('Пароль', { exact: true }), { target: { value: password } });
}

describe('Форма входа', () => {
  it('показывает ошибки у пустых полей', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(screen.getByText('Введите почту в формате name@example.com.')).toBeTruthy();
    expect(screen.getByText('В пароле должно быть хотя бы 8 символов.')).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText('Почта'));
  });

  it('сообщает о неверном пароле', async () => {
    render(<App />);
    fillForm('Wrong123');
    fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('Неверная почта или пароль.')).toBeTruthy();
  });

  it('входит, восстанавливает сессию и позволяет выйти', async () => {
    const first = render(<App />);
    fillForm('superVanya1234');
    fireEvent.click(screen.getByLabelText('Сохранить сессию'));
    fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('Вы вошли как vanya@gmail.com')).toBeTruthy();
    expect(Object.values(localStorage)).toEqual(['vanya@gmail.com']);
    first.unmount();

    render(<App />);
    expect(screen.getByText('Вы вошли как vanya@gmail.com')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Выйти' }));
    expect(screen.getByRole('heading', { name: 'Вход в аккаунт' })).toBeTruthy();
    expect(localStorage.length).toBe(0);
  });

  it('входит через демо-кнопку и не запоминает сессию без галочки', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Google' }));
    expect(screen.getByText('Вы вошли как google@example.com')).toBeTruthy();
    expect(localStorage.length).toBe(0);
  });
});
