export function calculateDelta(times) {
    if (times.length < 2 ) return null;

    const last = times[times.length - 1];
    const previous = times[times.length - 2];

    return previous - last;
}