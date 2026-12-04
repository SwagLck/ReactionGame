import { calculateAverage } from "./calculateAverage";
import { calculateBest } from "./calculateBest";
import { calculateDelta } from "./calculateDelta";
import { calculateWorst } from "./calculateWorst";
import { MAX_CLICKS } from "./constants";
import { getVisibleAttempts } from "./getVisibleAttempts";

export function getGameStats(times){
    return {
        average: calculateAverage(times),
        lastTime: times.length > 0 ? times[times.length - 1] : null,
        delta: calculateDelta(times),
        best: calculateBest(times),
        worst: calculateWorst(times),
        attempts: getVisibleAttempts(times, MAX_CLICKS),
    };
}