export default function KeyHint({ keyName, children }) {
    return (
        <p className="flex items-center gap-3 text-text-muted">
            <kbd className="rounded-md border border-border-strong bg-tile px-2.5
            py-1 font-mono text-sm font-semibold uppercase text-text-primary">
                {keyName}
            </kbd>
            <span>{children}</span>
        </p>
    );
}