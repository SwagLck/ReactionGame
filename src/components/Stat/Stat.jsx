export default function Stat({
    value,
    unit = 'ms',
    valueClassName='',
    unitClassName='',
}) {
    return (
        <p className="flex items-baseline gap-2">
            <span className={`font-bold leading-none ${valueClassName}`}>{value}</span>
            <span className={`font-mono text-text-muted ${unitClassName}`}>{unit}</span>
        </p>
    );
}