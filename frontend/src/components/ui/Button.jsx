import clsx from 'clsx';

export function Button({ children, className, variant = 'primary', ...props }) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300',
        variant === 'primary' &&
          'bg-[linear-gradient(135deg,#1E3A8A,#06B6D4)] text-white shadow-xl hover:-translate-y-0.5',
        variant === 'secondary' &&
          'border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50',
        variant === 'ghost' && 'bg-white/10 text-white backdrop-blur-md hover:bg-white/15',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

