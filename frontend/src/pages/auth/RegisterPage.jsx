import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Button } from '../../components/ui/Button';
import { InputField } from '../../components/ui/InputField';
import { getDashboardPath } from '../../features/auth/authService';
import { useAuth } from '../../features/auth/useAuth';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'buyer',
    password: '',
    passwordConfirmation: ''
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
      const user = await register(form);
      navigate(getDashboardPath(user?.role), { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Register</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
          Start buying or selling with a verified account
        </h2>
        <p className="text-base leading-7 text-slate-500">
          Create a buyer or seller profile today and unlock saved searches, favorites, and dashboards.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField label="First name" onChange={updateField('firstName')} required value={form.firstName} />
          <InputField label="Last name" onChange={updateField('lastName')} required value={form.lastName} />
        </div>
        <InputField
          autoComplete="email"
          label="Email address"
          onChange={updateField('email')}
          required
          type="email"
          value={form.email}
        />
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-800">Account type</span>
          <select
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-400"
            onChange={updateField('role')}
            value={form.role}
          >
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select>
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField
            autoComplete="new-password"
            hint="Use uppercase, lowercase, number, and symbol."
            label="Password"
            onChange={updateField('password')}
            required
            type="password"
            value={form.password}
          />
          <InputField
            autoComplete="new-password"
            label="Confirm password"
            onChange={updateField('passwordConfirmation')}
            required
            type="password"
            value={form.passwordConfirmation}
          />
        </div>

        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Creating account...' : 'Create Premium Account'}
        </Button>
      </form>

      <p className="text-sm text-slate-500">
        Already have an account?{' '}
        <Link className="font-semibold text-slate-900" to="/login">
          Sign in
        </Link>
      </p>
    </div>
  );
}
