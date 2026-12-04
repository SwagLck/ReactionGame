import { useState } from 'react';
import { INITIAL_LEADERBOARD } from '../helpers/constants';

export function useLeaderboard() {
    const [leaderboard, setLeaderboard] = useState(INITIAL_LEADERBOARD);

    function addEntry(name, average) {
        setLeaderboard((prev) => 
        [...prev, { name, average }]
            .sort((a, b) => a.average - b.average)
        .slice(0, 3)
        );
    }
    return {leaderboard, addEntry};
}