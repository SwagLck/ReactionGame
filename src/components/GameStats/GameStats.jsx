export default function GameStats({
    score,
    maxClicks,
    lastTime,
    elapsed,
    isRunning,
    gameOver,
    average,
}) {
    return (
        <>
            <div className="score">Score: {score} / {maxClicks}</div>
            {lastTime !== null && <div>Last: {lastTime} ms</div>}
            {isRunning && <div>Time: {elapsed} ms</div>}
            {gameOver && <div>Done! Average: {average} ms</div>}
        </>
    );
}