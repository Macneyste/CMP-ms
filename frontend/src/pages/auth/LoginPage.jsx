import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { Button } from '../../components/ui/Button';
import { InputField } from '../../components/ui/InputField';
import { getDashboardPath } from '../../features/auth/authService';
import { useAuth } from '../../features/auth/useAuth';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const user = await login(form);
      const fallbackPath = getDashboardPath(user?.role);
      const nextPath = location.state?.from?.pathname || fallbackPath;
      navigate(nextPath, { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Login</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
          Welcome back to your marketplace workspace
        </h2>
        <p className="text-base leading-7 text-slate-500">
          Continue where you left off, review inquiries, and manage premium listings securely.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <InputField
          autoComplete="email"
          label="Email address"
          onChange={updateField('email')}
          placeholder="you@example.com"
          required
          type="email"
          value={form.email}
        />
        <InputField
          autoComplete="current-password"
          label="Password"
          onChange={updateField('password')}
          placeholder="Enter your password"
          required
          type="password"
          value={form.password}
        />

        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Signing in...' : 'Sign In Securely'}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
        <Link className="font-semibold text-cyan-700" to="/forgot-password">
          Forgot password?
        </Link>
        <p>
          New here?{' '}
          <Link className="font-semibold text-slate-900" to="/register">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
