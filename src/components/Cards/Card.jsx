export default function Card({ children, compact = false, className = '' }) {
    const padding = compact ? 'p-6' : 'p-7';


    return (
        <div
            className={`rounded-3xl border border-border-subtle bg-surface ${padding} ${className}`}
        >
            {children}
        </div>
    );
}