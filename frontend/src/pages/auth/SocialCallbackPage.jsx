import { PageLoader } from '../../components/ui/PageLoader';

export function SocialCallbackPage() {
  return (
    <div className="space-y-6">
      <PageLoader label="Completing your social sign-in" />
      <p className="text-center text-sm text-slate-500">
        Callback screen is ready for Google, Facebook, and Apple auth handoff.
      </p>
    </div>
  );
}
