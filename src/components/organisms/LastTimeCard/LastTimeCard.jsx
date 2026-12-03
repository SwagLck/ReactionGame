import Card from '../../atoms/Cards/Card';
import Label from '../../atoms/Label/Label'
import Stat from '../../atoms/Stat/Stat';
import Badge from '../../atoms/Badge/Badge';


export default function LastTimeCard({ lastTime, delta }) {
    return (
        <Card>
            <Label>Paskutinis</Label>
            <div className="mt-4">
                <Stat
                    value={lastTime ?? '---'}
                    valueClassName="text-8xl text-text-primary"
                    unitClassName="text-2xl"
                />
            </div>

            {delta !== null && delta !== 0 && (
                <div className="mt-4">
                    {delta > 0 ? (
                        <Badge>▼ {delta} ms greičiau</Badge>
                    ) : (
                        <Badge tone="error">▲ {Math.abs(delta)} ms lėčiau</Badge>
                    )}
                </div>
            )}
        </Card>
    );
}