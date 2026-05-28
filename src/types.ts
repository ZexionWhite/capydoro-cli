export type TimerStatus = "running" | "paused";

export type SessionType = "focus" | "break";

export type Session = {
    startAt: string,
    endAt: string,
    duration: number,
    typeSession: SessionType,
}

export type TimerHandle = {
    promise: Promise<void>,
    stop: () => void,
    pause: () => void,
    resume: () => void,
}

export type StatsReport = {
    lastSession: Session | undefined,
    todaySessions: number,
    totalSessions: number,
    totalFocusMinutes: number,
    totalBreakMinutes: number
}