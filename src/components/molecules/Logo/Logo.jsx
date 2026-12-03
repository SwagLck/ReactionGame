export default function Logo() {
    return (
        <div className="flex items-center gap-4">
            <div
                aria-hidden="true"
                className="size-12 rounded-xl bg-accent-primary shadow-[0_0_24px_var(--lime-a35)]"
            />
            <span className="text-2xl font-bold uppercase tracking-[0.2em] text-text-primary">
                Refleksas
            </span>
        </div>
    );
}