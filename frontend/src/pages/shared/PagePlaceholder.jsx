import { ArrowRight } from 'lucide-react';

import { Button } from '../../components/ui/Button';

export function PagePlaceholder({ eyebrow, title, description, dark = false }) {
  return (
    <section className={dark ? '' : 'bg-white'}>
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <div
          className={`rounded-[32px] border p-8 shadow-xl sm:p-12 ${
            dark
              ? 'border-white/10 bg-white/5 text-white'
              : 'border-slate-200 bg-[linear-gradient(180deg,#FFFFFF,#F8FAFC)] text-slate-900'
          }`}
        >
          <p className={`text-sm font-semibold uppercase tracking-[0.24em] ${dark ? 'text-cyan-300' : 'text-cyan-600'}`}>
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          <p className={`mt-5 max-w-2xl text-base leading-8 ${dark ? 'text-white/70' : 'text-slate-500'}`}>
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button>Continue Buildout</Button>
            <Button variant={dark ? 'ghost' : 'secondary'}>
              Open backlog
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

