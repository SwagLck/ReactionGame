export default function Card({ children, className = '' }) {
    return (
        <div
            className={`rounded-3xl border border-border-subtle bg-surface p-7 ${className}`}
        >
            {children}
        </div>
    );
}