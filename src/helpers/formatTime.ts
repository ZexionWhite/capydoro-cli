export const formatTime = (time: number) => {
    const minutes: number = Math.floor(time / 60);
    const seconds: number = time % 60;

    return `${minutes}:${seconds.toString().padStart(2, "0")}`
}