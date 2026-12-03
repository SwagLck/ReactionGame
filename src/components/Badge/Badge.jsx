const tones = {
  primary: 'border-accent-primary bg-accent-primary-subtle text-accent-primary',
  error: 'border-border-error bg-feedback-error-subtle text-feedback-error',
  info: 'border-accent-secondary bg-accent-secondary-subtle text-accent-secondary',
  neutral: 'border-border-strong text-text-secondary',
};

export default function Badge({ children, tone = 'primary' }) {
    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border px-2 py-1 font-mono text-sm ${tones[tone]}`}
        >
            {children}
        </span>
    );
}