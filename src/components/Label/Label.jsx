export default function Label({ children }) {
    return (
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-text-muted">
            {children}
        </p>
    );
}