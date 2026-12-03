export default function Modal({ children, className = '' }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay p-6">
            <div
                role="dialog"
                aria-modal="true"
                className={`w-full max-w-[720px] rounded-3xl border border-border-subtle bg-surface-raised p-12 ${className}`}
            >
                {children}
            </div>
        </div>
    );
}