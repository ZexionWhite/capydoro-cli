import chalk from "chalk";
import { formatTime } from "./helpers/formatTime.js";
import { rowMaker } from "./helpers/rowMaker.js";

import type { SessionType, StatsReport } from "./types.js"

let frameIndex: number = 0;

const nextFrame = () => {
    const frames: string[] = [
        chalk.hex("#1e84f8")("●"),
        chalk.hex("#1458a5")("●"),
    ];
    const frame: string | undefined = frames[frameIndex % frames.length];
    frameIndex++;

    return frame
}

export const renderTick = (actualDuration: number, totalDuration: number, session: SessionType) => {
    const totalTime: string = formatTime(totalDuration);
    const actualTime: string = formatTime(actualDuration);
    const point = nextFrame();
    process.stdout.write(`\r${point} ${session} ${chalk.hex("#ffffff")(actualTime)}/${chalk.hex("#777777")(totalTime)}`);
}

export const renderEnd = (session: SessionType) => {
    process.stdout.write(`\r\x1b[K${chalk.hex("#1e84f8")("●")} ${session} Session Completed\n`);
}

export const renderStats = ( stats: StatsReport) => {
    const WIDTH = 40;
    const title = "STATS";
    const padding = Math.floor((WIDTH - title.length - 2) / 2);

    console.log(`┌${"─".repeat(padding)} ${title} ${"─".repeat(WIDTH - padding - title.length - 3)}┐`);
    console.log(rowMaker("Total sessions:", String(stats.totalSessions)));
    console.log(rowMaker("Today sessions:", String(stats.todaySessions)));
    console.log(rowMaker("Last sessions:", String(stats.lastSession?.endAt ?? "--")));
    console.log(rowMaker("Total focus minutes:", String(stats.totalFocusMinutes)));
    console.log(rowMaker("Total break minutes:", String(stats.totalBreakMinutes)));
    console.log(`└${"─".repeat(41 - 2)}┘`);
}