import { useState, useEffect, useRef } from 'react';

export function useGameTimer(isRunning) {
    const [elapsed, setElapsed] = useState(0);
    const startRef = useRef(Date.now());

    useEffect(() => {
        if (!isRunning) return;

        const id = setInterval(() => {
            setElapsed(Date.now() - startRef.current);
        }, 1);

        return () => clearInterval(id);
    }, [isRunning]);

    function resetTimer() {
        startRef.current = Date.now();
        setElapsed(0);
    }

    function addPenalty(ms) {
        startRef.current -= ms;
    }

    function getReaction() {
        return Date.now() - startRef.current;
    }

    return { elapsed, resetTimer, addPenalty, getReaction };
}