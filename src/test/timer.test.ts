import { createTimer } from "../timer.js";

// Test function
const onTick = (duration: number) => {
    console.log(duration);
}

// Test function
const onComplete = () => {
    console.log("Termino")
}

createTimer(25, onTick, onComplete);