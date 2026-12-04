import { CloseIcon } from '../../atoms/Icons/Icons';

export default function WrongNotice({ penalty }) {
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-game-miss bg-surface p-4">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-game-miss/15 text-game-miss">
        <CloseIcon />
      </div>

      <div className="flex flex-col">
        <span className="text-text-primary">Ne tas langelis!</span>
        <span className="text-text-secondary">Pridėta +{penalty} ms baudos.</span>
      </div>
    </div>
  );
}