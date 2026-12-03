export function calculateBest(times){
    if (times.length === 0) return null;
    return Math.min(...times);
}