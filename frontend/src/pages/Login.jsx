import { useState } from 'react';
import { api } from '../api.js';
import { useToast } from '../ui.jsx';

const DEMO = [['admin@ff.com', 'Admin'], ['acme@ff.com', 'Client: Acme'], ['nova@ff.com', 'Client: Nova'], ['riya@ff.com', 'Freelancer: Riya'], ['sara@ff.com', 'Freelancer: Sara']];

export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login');   // 'login' ya 'signup'
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '', role: 'client', company: '', skills: '', hourly_rate: '' });
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const signup = mode === 'signup';
  const set = k => e => setF({ ...f, [k]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    if (signup && f.password !== f.confirm) return toast('Passwords do not match', true);
    setBusy(true);
    try {
      const payload = signup
        ? { name: f.name, email: f.email, password: f.password, role: f.role, company: f.company, skills: f.skills, hourly_rate: f.hourly_rate }
        : { email: f.email, password: f.password };
      onLogin(await api(signup ? '/api/register' : '/api/login', 'POST', payload));
    } catch (er) { toast(er.message, true); setBusy(false); }
  };

  return (
    <section className="login">
      <form className="login-card" onSubmit={submit}>
        <h1>FreelanceFlow</h1>
        <p className="sub">{signup ? 'Create your account' : 'Projects, milestones and payments in one place.'}</p>

        {signup && <label>Full name<input value={f.name} onChange={set('name')} autoComplete="name" required /></label>}
        <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="username" required /></label>
        <label>Password<input type="password" value={f.password} onChange={set('password')} minLength={signup ? 8 : undefined} autoComplete={signup ? 'new-password' : 'current-password'} required /></label>

        {signup && <>
          <label>Confirm password<input type="password" value={f.confirm} onChange={set('confirm')} autoComplete="new-password" required /></label>
          <label>I am a
            <select value={f.role} onChange={set('role')}>
              <option value="client">Client (I want to hire)</option>
              <option value="freelancer">Freelancer (I want work)</option>
            </select>
          </label>
          {f.role === 'client'
            ? <label>Company (optional)<input value={f.company} onChange={set('company')} /></label>
            : <>
                <label>Skills, comma separated (optional)<input value={f.skills} onChange={set('skills')} placeholder="React, Python, SQL" /></label>
                <label>Hourly rate in ₹ (optional)<input type="number" min="1" value={f.hourly_rate} onChange={set('hourly_rate')} /></label>
              </>}
        </>}

        <button className="btn primary" disabled={busy}>{signup ? 'Create account' : 'Sign in'}</button>
        <p className="hint">
          {signup ? 'Already have an account? ' : 'New here? '}
          <button type="button" className="link" onClick={() => setMode(signup ? 'login' : 'signup')}>{signup ? 'Sign in' : 'Create an account'}</button>
        </p>

        
      </form>
    </section>
  );
}