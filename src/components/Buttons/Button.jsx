const variants = {
  primary:
      'bg-accent-primary text-text-on-accent shadow-[0_0_24px_var(--lime-a35)] ' +
       'hover:bg-accent-primary-hover active:bg-accent-primary-pressed',
  secondary:
      'bg-tile text-text-primary border border-border-strong hover:bg-tile-hover',
};


export default function Button({
  children,
  onClick,
  disabled,
  variant = 'primary',
  className ='',
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-15 cursor-pointer items-center justify-center gap-3
         rounded-xl px-6 text-lg font-semibold transition-colors disabled:cursor-not-allowed
          disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}