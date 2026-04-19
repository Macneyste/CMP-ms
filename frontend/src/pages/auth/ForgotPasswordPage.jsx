import { useState } from 'react';
import { Link } from 'react-router-dom';

import { Button } from '../../components/ui/Button';
import { InputField } from '../../components/ui/InputField';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Recovery</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
          Reset your account access
        </h2>
        <p className="text-base leading-7 text-slate-500">
          Enter your email and we will prepare the reset flow hook for SMTP delivery.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <InputField
          label="Email address"
          onChange={(event) => setEmail(event.target.value)}
          required
          type="email"
          value={email}
        />
        <Button className="w-full" type="submit">
          Send reset link
        </Button>
      </form>

      {submitted ? (
        <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Reset workflow UI is ready. The SMTP-backed backend step will plug into this screen next.
        </p>
      ) : null}

      <Link className="text-sm font-semibold text-slate-900" to="/login">
        Back to login
      </Link>
    </div>
  );
}
