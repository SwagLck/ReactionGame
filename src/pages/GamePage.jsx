import { useState } from 'react';

import { TOTAL, MAX_CLICKS, PENALTY } from '../helpers/constants';
import { pickNewTile } from '../helpers/pickNewTile';
import { calculateAverage } from '../helpers/calculateAverage';
import { useGameTimer } from '../hooks/UseGameTimer';
import { useCountdown } from '../hooks/useCountdown';
import { calculateDelta } from '../helpers/calculateDelta';

import Button from '../components/Buttons/Button';
import Countdown from '../components/Countdown/Countdown';
import GameStats from '../components/GameStats/GameStats';
import Leaderboard from '../components/Leaderboard/Leaderboard';
import NamePopup from '../components/NamePopup/NamePopup';
import Board from '../components/Board/Board';
import Background from '../components/Background/Background';
import LastTimeCard from '../components/LastTimeCard/LastTimeCard';
import AverageCard from '../components/AverageCard/AverageCard';
import Header from '../components/Header/Header';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import HowToPlayCard from '../components/HowToPlayCard/HowToPlayCard';


export default function GamePage(){
const [activeIndex, setActiveIndex] = useState(Math.floor(Math.random() * TOTAL));
const [score, setScore] = useState(0);
const [times, setTimes] = useState([]);
const [leaderboard, setLeaderboard] = useState([]);
const [submitted, setSubmitted] = useState(false);
const [wrongIndex, setWrongIndex] = useState(null);
const [started, setStarted] = useState(false);


const gameOver = score >= MAX_CLICKS;
const isRunning = started && !gameOver;
const average = calculateAverage(times);
const lastTime = times.length > 0 ? times[times.length - 1] : null;
const litIndex = started && !gameOver ? activeIndex : null;
const delta = calculateDelta(times);

//custom hookai
const { elapsed, resetTimer, addPenalty, getReaction } = useGameTimer(isRunning);
const { countdown, startCountdown, cancelCountdown } = useCountdown(beginGame);



function addToLeaderboard(name, average){
  const updated = [...leaderboard, {name, average}]
  .sort((a, b) => a.average - b.average)
  .slice(0, 3);
  setLeaderboard(updated);
}

function handleStart(){
  startCountdown();
}

function handleRestart(){
  setScore(0);
  setTimes([]);
  setSubmitted(false);
  setStarted(false);
  cancelCountdown();
}

function beginGame() {
  setStarted(true);
  setActiveIndex(Math.floor(Math.random() * TOTAL));
  resetTimer();
}

function flashWrong(i) {
  setWrongIndex(i);
  setTimeout(() => setWrongIndex(null), 200);
}

function handleClick(i){
  if (!started || gameOver) return;
  
  if (i !== activeIndex) {
    addPenalty(PENALTY);
    flashWrong(i);
    return;
  }

  const reaction = getReaction();
  setTimes([...times, reaction]);
  setScore(score + 1);
  setActiveIndex(pickNewTile(activeIndex));
  resetTimer();
}


function handleSubmit(name) {
  addToLeaderboard(name, average);
  setSubmitted(true);
}

function handlePlayAgain(){
  handleRestart();
  startCountdown();
}


  return (
    <>
    <Background />

    <div className="flex min-h-screen flex-col">
      <Header>
        <ProgressBar score={score} total={MAX_CLICKS} isRunning={isRunning} />
      </Header>

    <main className="flex min-h-screen items-center justify-center gap-18 p-6">
      <aside className="flex w-95 flex-col gap-4">
        <LastTimeCard lastTime={lastTime} delta={delta}/>
        <AverageCard average={times.length > 0 ? average : null} />
      </aside>

      <div className="relative">
        <Board
        litIndex={litIndex}
        wrongIndex={wrongIndex}
        onSquareClick={handleClick}
        />
        <Countdown value={countdown} />
      </div>

      <aside className="flex w-95 flex-col gap-4">
        <HowToPlayCard maxClicks={MAX_CLICKS} penalty={PENALTY} />
        
        <Leaderboard entries={leaderboard} />

        

        <GameStats
          score={score}
          maxClicks={MAX_CLICKS}
          lastTime={lastTime}
          elapsed={elapsed}
          isRunning={isRunning}
          gameOver={gameOver}
          average={average}
        />


        {!started && countdown === null && (
        <Button onClick={handleStart}>Start</Button>
        )}

        <Button onClick={handleRestart}>Restart</Button>
      </aside>
    </main>
    </div>
    {gameOver && !submitted && (
      <NamePopup 
       average={average}
       score={score}
       maxClicks={MAX_CLICKS}
       onSubmit={handleSubmit}
       onRestart={handlePlayAgain}
       onClose={() => setSubmitted(true)}
       />
    )}
    </>
  );
}
