import React, { useState } from 'react';

const RegisterPage = ({ onAuth }) => {
  const [mode, setMode] = useState('register');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const url = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const body = mode === 'register'
        ? { email, username, password }
        : { email, password };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Ошибка авторизации');
        return;
      }
      onAuth(data);
    } catch (err) {
      setError('Ошибка соединения с сервером');
    }
  };

  return (
    <div className="card fade-in" style={{ maxWidth: 420, margin: '40px auto' }}>
      <div className="badge">DataHub • Вход</div>
      <h1 className="page-title">Добро пожаловать</h1>
      <p className="page-subtitle">
        Создайте аккаунт, пройдите короткий опрос и получите персональные рекомендации по вузам.
      </p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          className={`btn ${mode === 'register' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setMode('register')}
        >
          Регистрация
        </button>
        <button
          className={`btn ${mode === 'login' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setMode('login')}
        >
          Вход
        </button>
      </div>
      <form onSubmit={submit} className="grid" style={{ gap: 12 }}>
        <input
          type="email"
          placeholder="Почта"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        {mode === 'register' && (
          <input
            type="text"
            placeholder="Имя пользователя"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        )}
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        {error && <div style={{ color: '#e53935', fontSize: 13 }}>{error}</div>}
        <button className="btn btn-primary" type="submit">
          {mode === 'register' ? 'Создать аккаунт' : 'Войти'}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;