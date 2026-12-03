import { useState, useEffect } from 'react';

import { TOTAL, MAX_CLICKS, PENALTY } from '../helpers/constants';
import { pickNewTile } from '../helpers/pickNewTile';
import { calculateAverage } from '../helpers/calculateAverage';
import { useGameTimer } from '../hooks/UseGameTimer';
import { useCountdown } from '../hooks/useCountdown';
import { calculateDelta } from '../helpers/calculateDelta';
import { calculateBest } from '../helpers/calculateBest';
import { getVisibleAttemps } from '../helpers/getVisibleAttempts';
import { calculateWorst } from '../helpers/calculateWorst';
import { useEscapeKey } from '../hooks/useEscapeKey';

import Button from '../components/atoms/Buttons/BaseButton';
import Countdown from '../components/molecules/Countdown/Countdown';
import Leaderboard from '../components/organisms/Leaderboard/Leaderboard';
import NamePopup from '../components/organisms/NamePopup/NamePopup';
import Board from '../components/organisms/Board/Board';
import Background from '../components/atoms/Background/Background';
import LastTimeCard from '../components/organisms/LastTimeCard/LastTimeCard';
import Header from '../components/organisms/Header/Header';
import ProgressBar from '../components/molecules/ProgressBar/ProgressBar';
import HowToPlayCard from '../components/organisms/HowToPlayCard/HowToPlayCard';
import StatCard from '../components/molecules/StatCard/StatCard';
import AttemptsCard from '../components/organisms/AttemptsCard/AttemptsCard';
import PauseModal from '../components/atoms/Modal/PauseModal';



export default function GamePage(){
const [activeIndex, setActiveIndex] = useState(Math.floor(Math.random() * TOTAL));
const [score, setScore] = useState(0);
const [times, setTimes] = useState([]);
const [leaderboard, setLeaderboard] = useState([]);
const [submitted, setSubmitted] = useState(false);
const [wrongIndex, setWrongIndex] = useState(null);
const [started, setStarted] = useState(false);
const [mistakes, setMistakes] = useState(0);
const [paused, setPaused] = useState(false);

//visi skaiciavimai
const gameOver = score >= MAX_CLICKS;
const isRunning = started && !gameOver;
const average = calculateAverage(times);
const lastTime = times.length > 0 ? times[times.length - 1] : null;
const litIndex = isRunning && !paused ? activeIndex : null;
const delta = calculateDelta(times);
const best = calculateBest(times);
const attempts = getVisibleAttemps(times, MAX_CLICKS);
const worst = calculateWorst(times);

//custom hookai
const { resetTimer, addPenalty, getReaction, pauseTimer, resumeTimer } = useGameTimer();
const { countdown, startCountdown, cancelCountdown } = useCountdown(beginGame);
useEscapeKey(togglePause);
useEffect(() => {
  if(paused) pauseTimer();
  else resumeTimer();
}, [paused]);


function addToLeaderboard(name, average){
  const updated = [...leaderboard, {name, average}]
  .sort((a, b) => a.average - b.average)
  .slice(0, 3);
  setLeaderboard(updated);
}

function handleStart(){
  handleRestart();
  startCountdown();
}

function handleRestart(){
  setScore(0);
  setTimes([]);
  setMistakes(0);
  setSubmitted(false);
  setPaused(false);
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
  if (!started || gameOver || paused) return;
  
  if (i !== activeIndex) {
    addPenalty(PENALTY);
    setMistakes(mistakes + 1);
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

// function handlePlayAgain(){
//   handleRestart();
//   startCountdown();
// }

function handlePause(){
  if(!isRunning) return;
  setPaused(true);
}

function handleResume(){
  setPaused(false);
}

function togglePause(){
  if(paused) handleResume();
  else handlePause();
}


  return (
    <>
    <Background />

    <div className="flex min-h-screen flex-col">
      <Header
        right={
            <Button variant="ghost" size="sm" onClick={handleRestart}>
              Baigti
            </Button>
        }
        >


        <ProgressBar score={score} total={MAX_CLICKS} isRunning={isRunning} />
      </Header>

    <main className="flex min-h-screen items-center justify-center gap-18 p-6">
      <aside className="flex w-95 flex-col gap-4">
        <LastTimeCard lastTime={lastTime} delta={delta}/>

        <div className="grid grid-cols-2 gap-4">
            <StatCard
              label="vidurkis"
              value={times.length > 0 ? average : null}
            />
            <StatCard label="geriausias" value={best} highlight />
        </div>

        <AttemptsCard attempts={attempts} best={best} />
      </aside>

      <div className="relative">
        <Board
        litIndex={litIndex}
        wrongIndex={wrongIndex}
        onSquareClick={handleClick}
        />
        <Countdown value={countdown} />
      </div>

      <aside className="relative flex w-95 flex-col gap-4">
       
        <Button
          onClick={handleStart}
          className="absolute bottom-full left-0 mb-4 w-full"
        >
          Start
        </Button>
        
        <HowToPlayCard maxClicks={MAX_CLICKS} penalty={PENALTY} />
        <Leaderboard entries={leaderboard} />
      </aside>
    </main>
    </div>
    {gameOver && !submitted && (
      <NamePopup 
       average={average}
       best={best}
       worst={worst}
       mistakes={mistakes}
       score={score}
       maxClicks={MAX_CLICKS}
       onSubmit={handleSubmit}
       onRestart={handleStart}
       onClose={() => setSubmitted(true)}
       />
    )}

    {paused && (
      <PauseModal
        score={score}
        maxClicks={MAX_CLICKS}
        average={times.length > 0 ? average : null}
        onResume={handleResume}
        onRestart={handleStart}
        onExit={handleRestart}
      />
    )}
    </>
  );
}
