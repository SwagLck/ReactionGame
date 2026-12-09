const REQUEST_TIMEOUT_MS = 30000;

async function request(url, options = {}) {
    try {
        return await fetch(url, {
            ...options,
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });
    } catch (err) {
        if (err.name === 'TimeoutError') {
            throw new Error('Serveris neatsake per 30 sekundziu');
        }
        throw new Error('Nepavyko prisijungti prie serverio');
    }
}


export async function fetchLeaderboard(top = 3) {
    const response = await request(`/v1/scores?top=${top}`);

    if(!response.ok) {
        throw new Error('Nepavyko gauti lyderiu lenteles');
    }

    const data = await response.json();
    return data.scores;
}

export async function submitScore(name, { average, best, worst, mistakes }) {
    const response = await request('/v1/scores', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-User-Name': name,
        },
        body: JSON.stringify({ average, best, worst, mistakes }),
    });

    const data = await response.json().catch(() => ({}));

    if(!response.ok){
        throw new Error(data.error ?? 'Nepavyko uzkrauti rezultato');
    }

    return data;
}