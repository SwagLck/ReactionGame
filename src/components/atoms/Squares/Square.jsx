import { CloseIcon } from "../Icons/Icons";

export default function Square({ isLit, onClick, isWrong }) {
  let state = 'bg-tile hover:bg-tile-hover';
  if (isLit) {
    state = 'bg-game-target shadow-[0_0_24px_var(--lime-a35)] outline-2 outline-offset-4 outline-accent-primary-ring';
  }
  if (isWrong) {
    state = 'bg-game-miss text-text-on-accent shadow-[0_0_24px_var(--pink-a35)]';
  }

  return (
    <button
       onClick={onClick}
       className={`flex size-13 cursor-pointer items-center justify-center rounded-md border border-border-subtle ${state}`}
    >

    {isWrong && <CloseIcon className="size-4.5" />}
    </button>
  );
}