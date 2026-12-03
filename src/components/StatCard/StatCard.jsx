import Card from '../Cards/Card';
import Label from '../Label/Label';
import Stat from '../Stat/Stat';

export default function StatCard({ label, value, unit='ms', highlight = false }) {
    const color = highlight ? 'text-accent-primary' : 'text-text-primary';

    return (
        <Card compact>
            <Label>{label}</Label>
            <div className="mt-3">
                <Stat
                    value={value ?? '---'}
                    unit={unit}
                    valueClassName={`text-5xl ${color}`}
                    unitClassName="text-lg"
                />
            </div>
        </Card>
    );
}