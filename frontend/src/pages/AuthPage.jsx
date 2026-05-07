import { useState } from 'react';
import { api, getErrorMessage, saveAuthSession } from '../api/api.js';

const emptyForm = { name: '', email: '', password: '', role: 'student' };

export default function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload = mode === 'login'
        ? { email: form.email, password: form.password }
        : form;
      const res = await api.post(`/auth/${mode}`, payload);
      saveAuthSession(res.data);
      onAuthenticated(res.data.user);
    } catch (err) {
      setError(getErrorMessage(err, 'Authentication failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <span className="logo-mark">🎓</span>
          <div>
            <h1>Student Learning System</h1>
            <p>Login or create an account to manage learning data.</p>
          </div>
        </div>

        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>

        {error && <div className="alert error">{error}</div>}

        <form onSubmit={submit} className="auth-form">
          {mode === 'register' && (
            <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          )}
          <input type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          {mode === 'register' && (
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="student">Student account</option>
              <option value="admin">Admin account</option>
            </select>
          )}
          <button className="btn primary" disabled={loading}>{loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}</button>
        </form>

        <div className="demo-note">
          <strong>Tip:</strong> Create an admin account first to access create, update, delete, and enrollment actions. Student accounts can view data only.
        </div>
      </section>
    </main>
  );
}
