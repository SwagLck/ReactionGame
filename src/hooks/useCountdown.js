import { useState, useEffect } from 'react';

export function useCountdown(onFinish) {
    const [countdown, setCountdown] = useState(null);

    useEffect(() => {
        if (countdown === null) return;

        const id = setTimeout(() => {
            if(countdown === 0) {
                setCountdown(null);
                onFinish();
            } else {
                setCountdown(countdown - 1);
            }
        }, 1000);
        return () => clearTimeout(id);
    }, [countdown]);

    function startCountdown() {
        setCountdown(3);
    }

    function cancelCountdown() {
        setCountdown(null);
    }

    return { countdown, setCountdown, startCountdown, cancelCountdown };
}