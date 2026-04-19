import { MailCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Button } from '../../components/ui/Button';

export function EmailVerificationPage() {
  return (
    <div className="space-y-8">
      <div className="inline-flex rounded-3xl bg-cyan-50 p-4 text-cyan-700">
        <MailCheck className="h-8 w-8" />
      </div>
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Verification</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
          Confirm your email to unlock alerts and saved searches
        </h2>
        <p className="text-base leading-7 text-slate-500">
          The verification shell is ready for magic links and email confirmation callbacks.
        </p>
      </div>
      <div className="space-y-3 rounded-[28px] border border-slate-200 bg-slate-50 p-6">
        <p className="text-sm text-slate-500">Next backend step</p>
        <p className="text-base text-slate-900">Attach verification tokens, resend flow, and success redirects.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button>Resend verification email</Button>
        <Link to="/login">
          <Button variant="secondary">Back to login</Button>
        </Link>
      </div>
    </div>
  );
}
