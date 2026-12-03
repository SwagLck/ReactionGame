export function calculateWorst(times) {
    if (times.length === 0 ) return null;
    return Math.max(...times);
}