import type { TimerStatus } from "./types.js";

export const createTimer = (duration: number, onTick: (duration: number) => void, onComplete: () => void) => {

    let status: TimerStatus = "running";
    let interval: ReturnType<typeof setInterval>;

    return {
        promise: new Promise<void>((resolve) => {
            interval = setInterval(() => {
        if (status === "paused") return;
        duration -= 1;
        onTick(duration);
        if (duration === 0) {
            onComplete();
            clearInterval(interval);
            resolve();
        }
    }, 1000)
        } ),
        stop: () => clearInterval(interval),
        pause: () => status = "paused",
        resume: () => status = "running"
    }
}