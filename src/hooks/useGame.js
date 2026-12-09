import { useState, useEffect, useRef } from 'react';

import { TOTAL, MAX_CLICKS, PENALTY } from '../helpers/constants';
import { pickNewTile } from '../helpers/pickNewTile';
import { getGameStats } from '../helpers/getGameStats';
import { useGameTimer } from './useGameTimer';
import { useCountdown } from './useCountdown';
import { useEscapeKey } from './useEscapeKey';
import { useLeaderboard } from './useLeaderboard';
import { submitScore } from '../api/scoresApi';

export function useGame() {
  const [activeIndex, setActiveIndex] = useState(Math.floor(Math.random() * TOTAL));
  const [score, setScore] = useState(0);
  const [times, setTimes] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [wrongIndex, setWrongIndex] = useState(null);
  const [started, setStarted] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [paused, setPaused] = useState(false);
  const [wrongNotice, setWrongNotice] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const gameOver = score >= MAX_CLICKS;
  const isRunning = started && !gameOver;
  const litIndex = isRunning && !paused ? activeIndex : null;
  const { average, lastTime, delta, best, worst, attempts } = getGameStats(times);
  const averageOrNull = times.length > 0 ? average : null;
  const noticeTimeout = useRef(null);

  const { leaderboard, loading: leaderboardLoading, error: leaderboardError, reload } = useLeaderboard();
  const { resetTimer, addPenalty, getReaction, pauseTimer, resumeTimer } = useGameTimer();
  const { countdown, startCountdown, cancelCountdown } = useCountdown(beginGame);
  useEscapeKey(togglePause);

  const canStart = (!started || gameOver) && countdown === null;
  const showResult = gameOver && !submitted;

  useEffect(() => {
    if (paused) pauseTimer();
    else resumeTimer();
  }, [paused]);


  function restart() {
    setScore(0);
    setTimes([]);
    setMistakes(0);
    setSubmitted(false);
    setPaused(false);
    setSubmitError(null);
    setStarted(false);
    cancelCountdown();
    setWrongNotice(false);
  }

  function start() {
    restart();
    startCountdown();
  }

  function beginGame() {
    setStarted(true);
    setActiveIndex(Math.floor(Math.random() * TOTAL));
    resetTimer();
  }

  function flashWrong(i) {
    setWrongIndex(i);
    setTimeout(() => setWrongIndex(null), 400);

    setWrongNotice(true);
    clearTimeout(noticeTimeout.current);
    noticeTimeout.current = setTimeout(() => setWrongNotice(false), 1500);
  }

  function clickSquare(i) {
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

  async function submit(name) {
    try {
      await submitScore(name, {
        average: Math.round(average),
        best,
        worst,
        mistakes,
      });
      setSubmitError(null);
      setSubmitted(true);
      reload();
    } catch (err) {
      setSubmitError(err.message);
    }
  }

  function closeResult() {
    setSubmitError(null);
    setSubmitted(true);
  }

  function resume() {
    setPaused(false);
  }

  function togglePause() {
    if (paused) resume();
    else if (isRunning) setPaused(true);
  }

  return {
    // vaizdui
    litIndex, wrongIndex, wrongNotice, countdown, submitError,
    score, mistakes, isRunning, canStart, showResult, paused,
    
    // statistika
    average, averageOrNull, lastTime, delta, best, worst, attempts,
    leaderboard, leaderboardLoading, leaderboardError,

    // veiksmai
    start, restart, clickSquare, submit, closeResult, resume,
  };
}