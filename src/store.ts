import path from "node:path";
import os from "node:os";
import fs from "node:fs";

const STORE_PATH = path.join(os.homedir(), ".pomodoro.json");

type SessionType = "focus" | "break";

type Session = {
    startAt: string,
    endAt: string,
    duration: number,
    typeSession: SessionType,
}

const saveSessions = () => {}

const getStats = (): Session[] => {
    try {
        return JSON.parse(fs.readFileSync(STORE_PATH, "utf-8"))
    } catch {
        return []
    }
}