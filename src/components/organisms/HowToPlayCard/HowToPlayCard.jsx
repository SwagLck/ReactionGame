import Card from '../../atoms/Cards/Card';
import Label from '../../atoms/Label/Label';
import Badge from '../../atoms/Badge/Badge';
import KeyHint from '../../atoms/KeyHint/KeyHint';

export default function HowToPlayCard({ maxClicks, penalty }) {
    return (
        <Card>
            <Label>Kaip žaisti</Label>

            <p className="mt-4 text-lg leading-relaxed text-text-secondary">
                Spausk šviečiantį langelį kuo greičiau. Po {maxClicks} paspaudimų apskaičiuosime tavo vidutinį reakcijos laiką.
            </p>

            <div className="mt-5">
                <KeyHint keyName="Esc">pauzė</KeyHint>
            </div>

            <div className="mt-5 flex items-center gap-3">
                <Badge tone="error">+{penalty} ms</Badge>
                <span className="text-sm text-text-secondary">
                    už paspaudimą ne ten
                </span>
            </div>
        </Card>
    );
}