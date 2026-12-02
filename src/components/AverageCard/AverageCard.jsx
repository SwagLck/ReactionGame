import Card from '../Cards/Card';
import Label from '../Label/Label';
import Stat from '../Stat/Stat';

export default function AverageCard ({ average }) {
    return (
        <Card compact className="w-1/2">
            <Label>Vidurkis</Label>
            <div className="mt-3">
                <Stat
                    value={average ?? '---'}
                    valueClassName="text-5xl text-text-primary"
                    unitClassName="text-lg"
                />
            </div>
        </Card>
    );
}