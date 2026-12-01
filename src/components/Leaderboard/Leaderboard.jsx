export default function Leaderboard({ entries }) {
    return (
        <>
            <h3 className="bg-blue-500 text-white p-2">Leaderboard</h3>
            <ol>
                {entries.map((entry, index) => (
                    <li key={index}>
                        {entry.name}: {entry.average} ms
                    </li>
                ))}
            </ol>
        </>
    );
}