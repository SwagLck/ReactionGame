export function getVisibleAttempts(times, maxClicks, rows = 4) {
    const start = Math.min(
        Math.max(0, times.length - (rows - 1)),
        Math.max(0, maxClicks - rows)
    );

    return Array.from({ length: Math.min(rows, maxClicks) }, (_, i) => {
        const index = start + i;
        return { number: index + 1, time: times[index] ?? null};
    });
}