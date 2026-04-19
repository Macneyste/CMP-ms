import { useState } from 'react';
import { Link } from 'react-router-dom';

import { Button } from '../../components/ui/Button';
import { InputField } from '../../components/ui/InputField';

export function ResetPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    password: '',
    confirmPassword: ''
  });

  const updateField = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Reset Password</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
          Choose a stronger password
        </h2>
        <p className="text-base leading-7 text-slate-500">
          This page is styled and ready for token-based reset validation.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <InputField
          label="New password"
          onChange={updateField('password')}
          required
          type="password"
          value={form.password}
        />
        <InputField
          label="Confirm new password"
          onChange={updateField('confirmPassword')}
          required
          type="password"
          value={form.confirmPassword}
        />
        <Button className="w-full" type="submit">
          Update password
        </Button>
      </form>

      {submitted ? (
        <p className="rounded-2xl bg-cyan-50 px-4 py-3 text-sm text-cyan-700">
          Reset submission placeholder is active. Backend token verification can now connect here.
        </p>
      ) : null}

      <Link className="text-sm font-semibold text-slate-900" to="/login">
        Return to login
      </Link>
    </div>
  );
}
