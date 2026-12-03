import NameForm from '../../molecules/NameForm/NameForm';
import StatCard from '../../molecules/StatCard/StatCard';

export default function NamePopup({
  average,
  best,
  worst,
  mistakes,
  score,
  maxClicks,
  onSubmit,
  onRestart,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay p-6">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-180 rounded-3xl border border-border-subtle bg-surface-raised p-12"
      >
        <div className="flex items-start justify-between">
          <span className="rounded-full border border-accent-primary bg-accent-primary-subtle px-4 py-2
           font-mono text-sm font-medium uppercase tracking-widest text-accent-primary">
            Žaidimas baigtas · {score} / {maxClicks}
          </span>

          <button
            onClick={onClose}
            aria-label="Uždaryti"
            className="flex size-12 cursor-pointer items-center justify-center rounded-xl
             border border-border-subtle text-text-primary hover:bg-hover"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <p className="mt-10 text-center text-sm uppercase tracking-[0.3em] text-text-muted">
          Tavo vidutinis reakcijos laikas
        </p>
        <p className="mt-2 text-center">
          <span className="text-8xl font-bold text-accent-primary [text-shadow:0_0_40px_var(--lime-a35)]">
            {average}
          </span>
          <span className="ml-2 text-3xl font-semibold text-text-muted">ms</span>
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4">
          <StatCard label="Geriausias" value={best} highlight />
          <StatCard label="Lėčiausias" value={worst} />
          <StatCard label="Klaidos" value={mistakes} unit="vnt." />
        </div>

        <div className="mt-8">
          <NameForm onSubmit={onSubmit} onRestart={onRestart} />
        </div>
      </div>
    </div>
  );
}