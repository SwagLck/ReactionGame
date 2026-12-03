import Square from '../../atoms/Squares/Square';
import { SIZE } from '../../../helpers/constants';

export default function Board({ litIndex, wrongIndex, onSquareClick }) {
    return (
        <>
        <div className="flex w-fit flex-col gap-1.5 rounded-3x1 border border-border-subtle bg-board p-3">
            {Array.from({ length: SIZE }).map((_, row) => (
                <div className="flex gap-1.5" key={row}>
                    {Array.from({ length: SIZE }).map((_, col) => {
                        const i = row * SIZE + col;
                        return (
                            <Square
                                key={i}
                                isLit={i === litIndex}
                                isWrong={i === wrongIndex}
                                onClick={() => onSquareClick(i)}
                            />
                        );
                    })}
                </div>
            ))}
        </div>
        </>
    );
}