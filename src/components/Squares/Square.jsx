export default function Square({ isLit, onClick, isWrong }) {
  let state = 'bg-tile hover:bg-tile-hover';
  if (isLit) state = 'bg-game-target';
  if (isWrong) state = 'bg-game-miss';

  return (
    <button
       onClick={onClick}
       className={'size-13 cursor-pointer rounded-md border border-border-subtle ' + state}
    />
  );
}