import Label from '../../atoms/Label/Label';

export default function ProgressBar({ score, total, isRunning }) {
    const current = isRunning ? score + 1 : score;

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="flex items-baseline gap-3">
                <Label>Paspaudimas</Label>
                <span className="font-mono text-lg text-text-primary">
                    {current} / {total}
                </span>
            </div>

            <div className="flex gap-2">
                {Array.from({ length: total }, (_, i) => {
                    let color = 'bg-tile-hover';
                    if (i < score) color = 'bg-accent-secondary';
                    else if (isRunning && i === score) color = 'bg-accent-primary';

                    return <div key={i} className={`h-1.5 w-10 rounded-full ${color}`}/>
                })}
            </div>
        </div>
    );
}