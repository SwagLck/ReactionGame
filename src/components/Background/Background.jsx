export default function Background() {
    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-canvas" >
        <div className="page-glow absolute inset-0" />
        <div className="page-grid absolute inset-0" />
        </div>
    );
}