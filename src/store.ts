import path from "node:path";
import os from "node:os";
import fs from "node:fs";

import type { Session, StatsReport } from "./types.js";

const STORE_PATH = path.join(os.homedir(), ".pomodoro.json");

export const getStats = (): Session[] => {
    try {
        return JSON.parse(fs.readFileSync(STORE_PATH, "utf-8"));
    } catch {
        return []
    }
}

export const saveSessions = (session: Session) => {
    
    const sessions = getStats();
    sessions.push(session);
    fs.writeFileSync(STORE_PATH ,JSON.stringify(sessions));
}

export const getStatsReport = () => {
    const stats = getStats();

    const totalSessions: number = stats.length;
    const todaySessions: number = stats.filter((s: Session) => new Date(s.startAt).toLocaleDateString() === new Date().toLocaleDateString() ).length;
    const totalFocusMinutes: number = stats.filter((s: Session) => s.typeSession === "focus").reduce((acc, s) => acc + s.duration, 0 );
    const totalBreakMinutes: number = stats.filter((s: Session) => s.typeSession === "break").reduce((acc, s) => acc + s.duration, 0 );
    const lastSession: Session | undefined = stats.at(-1);
    
    return {
        lastSession: lastSession,
        todaySessions: todaySessions,
        totalSessions: totalSessions,
        totalFocusMinutes: totalFocusMinutes,
        totalBreakMinutes: totalBreakMinutes
    }
}