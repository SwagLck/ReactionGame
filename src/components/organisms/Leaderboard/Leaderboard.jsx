import Card from '../../atoms/Cards/Card';
import Label from '../../atoms/Label/Label';

export default function Leaderboard({ entries, loading = false, error = null }) {
    let content;

    if (loading) {
        content = <p className="mt-4 text-text-muted">Kraunama...</p>;
    } else if (error) {
        content = <p className="mt-4 text-game-miss">{error}</p>;
    } else if (entries.length === 0) {
        content = <p className="mt-4 text-text-muted">Dar nėra rezultatų</p>;
    } else {
        content = (
            <ol className="mt-4">
                {entries.map((entry, index) => {
                    let badge = 'bg-accent-tertiary';
                    if (index === 0) badge = 'bg-accent-primary';
                    else if (index === 1) badge = 'bg-accent-secondary';

                    return (
                        <li
                            key={entry.id}
                            className="flex items-center gap-4 border-b border-border-subtle py-3 last:border-b-0"
                        >
                            <span className={`flex size-9 items-center justify-center rounded-lg
                             font-mono text-sm font-bold text-text-on-accent ${badge}`}
                            >
                                {index + 1}
                            </span>
                            <span className="flex-1 text-lg text-text-primary">
                                {entry.name}
                            </span>
                            <span className="font-mono text-lg font-bold text-text-primary">
                                {entry.average} ms
                            </span>
                        </li>
                    );
                })}
            </ol>
        );
    }

    return (
        <Card>
            <Label>Šiandienos TOP 3</Label>
            {content}
        </Card>
    );
}