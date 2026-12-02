export default function Countdown({ value }) {
    if (value === null) return null;

    const isStart = value === 0;
    const sizeClass = isStart ? 'text-8xl' : 'text-[240px]';

    return (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-3xl bg-board/60 text-center">
            <p 
                className={`font-bold leading-none text-accent-primary [text-shadow:0_0_60px_var(-lime-a35)] ${sizeClass}`}
            >
                {isStart ? 'Start' : value}
            </p>

            {!isStart && (
                <>
                    <p className="mt-6 text-4xl font-bold text-text-primary">
                        Pasiruošk…
                    </p>
                    <p className="mt-3 text-lg text-text-muted">
                        Langelis užsidegs atsitiktinai - nespausk iš anksto
                    </p>
                </>
            )}
        </div>
    );
}
