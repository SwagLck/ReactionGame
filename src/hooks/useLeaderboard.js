import { useEffect, useState } from 'react';
import { fetchLeaderboard } from '../api/scoresApi';


export function useLeaderboard() {
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function reload() {
        setLoading(true);

        try{
            const scores = await fetchLeaderboard(3);
            setLeaderboard(scores);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        reload();
    }, []);

    return { leaderboard, loading, error, reload };
}