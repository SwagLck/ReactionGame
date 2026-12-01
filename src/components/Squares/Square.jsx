export default function Square({ isLit, onClick, isWrong }) {
  let className = 'square';
  if (isLit) className='square-lit';
  if (isWrong) className='square-wrong';

  return (
    <button className={className}
    onClick={onClick}
    />
  );
}