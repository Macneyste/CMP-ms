import { ShieldEllipsis } from 'lucide-react';
import { useState } from 'react';

import { Button } from '../../components/ui/Button';
import { InputField } from '../../components/ui/InputField';

export function TwoFactorPage() {
  const [code, setCode] = useState('');

  return (
    <div className="space-y-8">
      <div className="inline-flex rounded-3xl bg-orange-50 p-4 text-orange-600">
        <ShieldEllipsis className="h-8 w-8" />
      </div>
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Two-Factor Auth</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
          Confirm it’s really you
        </h2>
        <p className="text-base leading-7 text-slate-500">
          MFA screen is ready for TOTP, backup codes, or magic approval prompts.
        </p>
      </div>
      <form className="space-y-5">
        <InputField
          label="6-digit security code"
          maxLength={6}
          onChange={(event) => setCode(event.target.value)}
          placeholder="123456"
          value={code}
        />
        <Button className="w-full" type="button">
          Verify code
        </Button>
      </form>
    </div>
  );
}
