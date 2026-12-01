export default function Countdown({ value }) {
    if (value === null) return null;

    return (
        <div className="countdown">
            {value === 0 ? 'Start!' : value}
        </div>
    );
}
