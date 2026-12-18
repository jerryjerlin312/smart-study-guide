import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { authApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { saveAuth, user } = useAuth();
  const navigate = useNavigate();
  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.email || !form.password) return setError('Email and password are required');
    setLoading(true);
    try {
      const data = await authApi.login(form);
      saveAuth(data);
      navigate('/dashboard');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">S</div>
        <h1>Welcome back</h1><p>Continue organising your study sessions.</p>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={submit}>
          <label>Email Address<input type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Password<input type="password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
        <p className="auth-link">New student? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  );
}
