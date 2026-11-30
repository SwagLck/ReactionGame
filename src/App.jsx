import { useState, useRef, useEffect} from 'react';

const SIZE = 12;
const TOTAL = SIZE * SIZE;
const MAX_CLICKS = 10;
const PENALTY = 100;



function Square({ isLit, onClick, isWrong }) {
  let className = 'square';
  if (isLit) className='square-lit';
  if (isWrong) className='square-wrong';

  return (
    <button className={className}
    onClick={onClick}
    />
  );
}



function pickNewTile(current) {
  let next;
  do {
    next = Math.floor(Math.random() * TOTAL);
  } while (next === current);
  return next;
}




export default function Board(){
const [activeIndex, setActiveIndex] = useState(Math.floor(Math.random() * TOTAL));
const [score, setScore] = useState(0);
const [times, setTimes] = useState([]);
const [leaderboard, setLeaderboard] = useState([]);
const [playerName, setPlayerName] = useState('');
const [submitted, setSubmitted] = useState(false);
const [wrongIndex, setWrongIndex] = useState(null);
const [elapsed, setElapsed] = useState(0);
const [started, setStarted] = useState(false);
const [countdown, setCountdown] = useState(null);

const startRef = useRef(Date.now())
const gameOver = score >= MAX_CLICKS;

const average = times.length > 0
? Math.round(times.reduce((a, b) => a + b, 0) / times.length)
: 0;



useEffect(() => {
  if (!started || gameOver) return;

  const id = setInterval(() => {
    setElapsed(Date.now() - startRef.current);
  }, 1);

  return () => clearInterval(id);
}, [started, gameOver]);

function flashWrong(i) {
  setWrongIndex(i);
  setTimeout(() => setWrongIndex(null), 200);
}

useEffect(() => {
  if (countdown === null) return;

  const id = setTimeout(() => {
    if(countdown === 0) {
      beginGame();
    } else {
      setCountdown(countdown - 1);
    }
  }, 1000);

    return () => clearTimeout(id);
  }, [countdown]);




function addToLeaderboard(name, average){
  const updated = [...leaderboard, {name, average}]
  .sort((a, b) => a.average - b.average)
  .slice(0, 3);
  setLeaderboard(updated);
}

function handleStart(){
  setCountdown(3);
}

function handleRestart(){
  setScore(0);
  setTimes([]);
  setSubmitted(false);
  setPlayerName('');
  setStarted(false);
  setCountdown(null);
}

function beginGame() {
  setCountdown(null);
  setStarted(true);
  setActiveIndex(Math.floor(Math.random() * TOTAL));
  setElapsed(0);
  startRef.current = Date.now();
}


function handleClick(i){
  if (!started || gameOver) return;
  if (i !== activeIndex) {
    startRef.current -= PENALTY;
    flashWrong(i);
    return;
  }

  const reaction = Date.now() - startRef.current;
  setTimes([...times, reaction]);
  setScore(score + 1);
  setActiveIndex(pickNewTile(activeIndex));
  startRef.current = Date.now();
}


function handleSubmit() {
  if (playerName.trim() === '') return;
  addToLeaderboard(playerName.trim(), average);
  setSubmitted(true);
}


  return (
    <>
    <h3>TOP 3</h3>
    <ol>
      {leaderboard.map((entry, index) => (
        <li key={index}>
          {entry.name}: {entry.average} ms
        </li>
      ))}
    </ol>
    
      {countdown !== null && (
        <div className="countdown">
          {countdown === 0 ? 'Start!' : countdown}
        </div>
      )}


    <div className="score">Score: {score} / {MAX_CLICKS}</div>
    {times.length > 0 && (
      <div>Last: {times[times.length-1]} ms</div>
    )}

    {started && !gameOver && <div>Time: {elapsed} ms</div>}

    {gameOver && (
      <div>
        Done! Average: {average} ms
      </div>
    )}

    {gameOver && !submitted && (
      <div className="popup">
        <div className="rezultatas">Rezultatas: {average}</div>
        <input 
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Your name"
        />
        <button onClick={handleSubmit}>Save</button>
      </div>
    )}

    {!started && countdown === null && (
      <button onClick={handleStart}>Start</button>
    )}

    <button onClick={handleRestart}>Restart</button>

    {Array.from({length: SIZE}, (_, row ) => (
      <div className="board-row" key={row}>
        {Array.from({length: SIZE}, (_, col) => {
            const i = row * SIZE + col;
            return <Square 
            key={i}
            isLit={started && !gameOver && i === activeIndex}
            isWrong={i === wrongIndex}
            onClick={() => handleClick(i)}
            />;
      })}
      </div>
    ))}
    </>
  );
}
