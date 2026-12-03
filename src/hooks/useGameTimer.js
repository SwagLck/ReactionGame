import { useRef } from 'react';

export function useGameTimer() {
    const startRef = useRef(Date.now());
    const pausedAtRef = useRef(null);

    function resetTimer() {
        startRef.current = Date.now();
        pausedAtRef.current = null;
    }

    function addPenalty(ms) {
        startRef.current -= ms;
    }

    function getReaction() {
        return Date.now() - startRef.current;
    }

    function pauseTimer() {
        pausedAtRef.current = Date.now();
    }

    function resumeTimer() {
        if (pausedAtRef.current === null) return;
        startRef.current += Date.now() - pausedAtRef.current;
        pausedAtRef.current = null;
    }

    return { resetTimer, addPenalty, getReaction, pauseTimer, resumeTimer };
}