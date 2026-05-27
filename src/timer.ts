const onTick = (duration: number) => {
    console.log(duration);
}

const onComplete = () => {
    console.log("Termino")
}

const createTimer = (duration: number, onTick: (duration: number) => void, onComplete: () => void) => {
    const interval = setInterval(() => {
        duration -= 1;
        onTick(duration);
        if (duration == 0) {
            onComplete();
            clearInterval(interval);
        }
    }, 1000)
}

createTimer(25, onTick, onComplete);