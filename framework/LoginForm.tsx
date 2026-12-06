import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { checkCredentials, validate } from './auth';

type SocialButtonsProps = {
  onLogin: (email: string) => void;
};

function SocialButtons({ onLogin }: SocialButtonsProps) {
  return (
    <div className="social">
      <button type="button" className="secondary"
        onClick={() => onLogin('google@example.com')}>Google</button>
      <button type="button" className="secondary"
        onClick={() => onLogin('github@example.com')}>GitHub</button>
    </div>
  );
}

type LoginFormProps = { onLogin: (email: string, remember: boolean) => void };

export function LoginForm({ onLogin }: LoginFormProps) {
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const emailInput = useRef<HTMLInputElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);

  function clearError(field: 'email' | 'password') {
    setErrors((previous) => ({ ...previous, [field]: '' }));
    setMessage('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const email = String(data.get('email')).trim().toLowerCase();
    const password = String(data.get('password'));
    const nextErrors = validate(email, password);
    setErrors(nextErrors);
    setMessage('');
    if (nextErrors.email || nextErrors.password) {
      (nextErrors.email ? emailInput : passwordInput).current?.focus();
      return;
    }

    if (checkCredentials(email, password)) {
      onLogin(email, remember);
      return;
    }
    setMessage('Неверная почта или пароль.');
  }

  return (
    <form id="login-form" noValidate onSubmit={submit}>
      <SocialButtons onLogin={(email) => onLogin(email, remember)} />
      <p className="divider">или по почте</p>
      <div className="field">
        <label htmlFor="email">Почта</label>
        <input id="email" name="email" type="email" placeholder="name@example.com"
          autoComplete="username" required aria-describedby="email-error"
          aria-invalid={Boolean(errors.email)} onChange={() => clearError('email')} ref={emailInput} />
        <p className="field-error" id="email-error">{errors.email}</p>
      </div>
      <div className="field">
        <label htmlFor="password">Пароль</label>
        <div className="password-row">
          <input id="password" name="password" type={showPassword ? 'text' : 'password'}
            autoComplete="current-password" required minLength={8} aria-describedby="password-error"
            aria-invalid={Boolean(errors.password)} onChange={() => clearError('password')}
            ref={passwordInput} />
          <button type="button" className="text-button" aria-label="Показывать пароль"
            aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? 'Скрыть' : 'Показать'}
          </button>
        </div>
        <p className="field-error" id="password-error">{errors.password}</p>
      </div>
      <label className="remember">
        <input type="checkbox" checked={remember}
          onChange={(event) => setRemember(event.target.checked)} /> Сохранить сессию
      </label>
      <button type="submit" className="primary">Войти</button>
      <p className="status" role="status" data-kind="error">{message}</p>
    </form>
  );
}
