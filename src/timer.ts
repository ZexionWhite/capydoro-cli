type TimerStatus = "running" | "paused";

// Test function
const onTick = (duration: number) => {
    console.log(duration);
}

// Test function
const onComplete = () => {
    console.log("Termino")
}

const createTimer = (duration: number, onTick: (duration: number) => void, onComplete: () => void) => {

    let status: TimerStatus = "running";

    const interval = setInterval(() => {
        if (status === "paused") return;
        duration -= 1;
        onTick(duration);
        if (duration === 0) {
            onComplete();
            clearInterval(interval);
        }
    }, 1000)

    return {
        stop: () => clearInterval(interval),
        pause: () => status = "paused",
        resume: () => status = "running"
    }
}

createTimer(25, onTick, onComplete);