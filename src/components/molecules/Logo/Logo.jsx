import { BoltIcon } from '../../atoms/Icons/Icons';

export default function Logo() {
  return (
    <div className="flex items-center gap-4">
      <div
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-xl bg-accent-primary text-text-on-accent shadow-[0_0_24px_var(--lime-a35)]"
      >
        <BoltIcon />
      </div>

      <span className="text-2xl font-bold uppercase tracking-[0.2em] text-text-primary">
        Refleksas
      </span>
    </div>
  );
}