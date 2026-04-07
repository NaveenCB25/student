import { Loader2 } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  className = '',
  isLoading = false,
  disabled = false,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60';

  const variants = {
    primary: 'bg-gradient-to-r from-primary to-primary-hover text-bg shadow-[0_0_24px_rgba(0,229,255,0.22)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(0,229,255,0.32)]',
    secondary: 'border border-border bg-surface/80 text-textPrimary hover:border-primary/40 hover:bg-surface',
    accent: 'bg-gradient-to-r from-accent to-violet-700 text-white hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(124,58,237,0.28)]',
    destructive: 'border border-danger/30 bg-danger/10 text-danger hover:bg-danger/15',
    ghost: 'text-textSecondary hover:bg-white/5 hover:text-white',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
    </button>
  );
}
