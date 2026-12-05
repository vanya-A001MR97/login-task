import { useEffect, useRef, useState } from 'react';
import { readEmail, saveEmail } from './auth';
import { LoginForm } from './LoginForm';

export function App() {
  const [email, setEmail] = useState(readEmail);
  const [celebrate, setCelebrate] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusHeading = useRef(false);

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus();
      focusHeading.current = false;
    }
  }, [email]);

  function signIn(address: string, remember: boolean) {
    saveEmail(address, remember);
    focusHeading.current = true;
    setCelebrate(true);
    setEmail(address);
  }

  function signOut() {
    saveEmail('', false);
    focusHeading.current = true;
    setCelebrate(false);
    setEmail('');
  }

  return (
    <>
      <header className="site-header"><span className="logo">Личный кабинет</span></header>
      <main>
        <section className={celebrate ? 'card celebrate' : 'card'} aria-labelledby="page-title">
          <h1 id="page-title" tabIndex={-1} ref={heading}>{email ? 'Вы вошли' : 'Вход в аккаунт'}</h1>
          {email ? (
            <>
              <p className="status" role="status" data-kind="success">Вы вошли как {email}</p>
              <button id="logout" type="button" className="secondary" onClick={signOut}>Выйти</button>
            </>
          ) : (
            <LoginForm onLogin={signIn} />
          )}
        </section>
      </main>
      <footer className="site-footer">
        <p tabIndex={0}>Навигация с клавиатуры: Tab — вперёд, Shift + Tab — назад.</p>
      </footer>
    </>
  );
}
