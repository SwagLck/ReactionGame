import Square from '../Squares/Square';
import { SIZE } from '../../helpers/constants';

export default function Board({ litIndex, wrongIndex, onSquareClick }) {
    return (
        <>
            {Array.from({ length: SIZE }).map((_, row) => (
                <div className="board-row" key={row}>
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
        </>
    );
}