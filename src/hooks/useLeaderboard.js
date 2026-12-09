import { useEffect, useState } from 'react';
import { fetchLeaderboard } from '../api/scoresApi';


export function useLeaderboard() {
    const [leaderboard, setLeaderboard] = useState([]);
    const [error, setError] = useState(null);

    async function reload() {
        try{
            const scores = await fetchLeaderboard(3);
            setLeaderboard(scores);
            setError(null);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        reload();
    }, []);

    return { leaderboard, error, reload };
}