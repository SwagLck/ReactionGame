import LastTimeCard from "../LastTimeCard/LastTimeCard";
import AttemptsCard from "../AttemptsCard/AttemptsCard";
import StatCard from "../../molecules/StatCard/StatCard";

export default function StatsPanel({ lastTime, delta, average, best, attempts }) {
    return(
        <aside className="flex w-95 flex-col gap-4">
            <LastTimeCard lastTime={lastTime} delta={delta} />
            
            <div className="grid grid-cols-2 gap-4">
                <StatCard
                    label="vidurkis"
                    value={average}
                />
                <StatCard label="geriausias" value={best} highlight />
            </div>

            <AttemptsCard attempts={attempts} best={best} />
        </aside>
    );
}