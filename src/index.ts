#!/usr/bin/env node
import readline from "node:readline";
import ora from "ora";

import { Command } from "commander";

import { createTimer } from "./timer.js";
import { renderTick, renderEnd, renderStats } from "./ui.js";
import { notify } from "./notify.js";
import { getStatsReport, saveSessions } from "./store.js";

import type { TimerHandle } from "./types.js";

readline.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);

const program = new Command();

program
  .name("pomo")
  .description("Pomodoro CLI")
  .version("1.0.0");

  const startCommand = program
  .command("start")
  .option("-w, --work <min>", "minutos de focus", "25")
  .option("-b, --break <min>", "minutos de descanso", "5")
  .option("-c, --cycles <n>", "cantidad de ciclos", "4")
  .action(async (opts) => {
    const work = parseInt(opts.work) * 60;
    const breakTime = parseInt(opts.break) * 60;
    const Cycles = parseInt(opts.cycles) * 2;

    for (let i = 0; i < Cycles; i++) {

        const keypressHandler = (timerObj: TimerHandle) => {
            return (str: string, key: any) => {
                
                if (key.ctrl && key.name === "c") {
                    process.exit(0);
                }
                
                switch(key.name) {
                    case "p":
                        timerObj.pause();
                    break
                    case "s":
                        timerObj.stop();
                        process.exit(0);
                    break
                    case "r":
                        timerObj.resume();
                    break
                }
            }
        }

        if (i % 2 === 0) {
            const spinner = ora("Loading...").start();
            await new Promise(resolve => setTimeout(resolve, 1500));
            spinner.stop();
            spinner.clear();

            console.clear();
            const startedDate = new Date().toLocaleString();
            const timerWork = createTimer(work, (currentDuration) => renderTick(currentDuration, work, "focus"), () => renderEnd("focus"));

            const handler = keypressHandler(timerWork);
            process.stdin.on("keypress", handler);
            
            await timerWork.promise;
            const endDate = new Date().toLocaleString();

            saveSessions({
                startAt: startedDate,
                endAt: endDate,
                duration: work / 60,
                typeSession: "focus"
            })

            process.stdin.off("keypress", handler);
            notify("Focus session completed", "Time for a break!");
            await new Promise(resolve => setTimeout(resolve, 1500));
        } else { 
            const spinner = ora("Loading...").start();
            await new Promise(resolve => setTimeout(resolve, 1500));
            spinner.stop();
            spinner.clear();

            console.clear();
            const startedDate = new Date().toLocaleString();
            const timerBreak = createTimer(breakTime, (currentDuration) => renderTick(currentDuration, breakTime, "break"), () => renderEnd("break"))
            
            const handler = keypressHandler(timerBreak);
            process.stdin.on("keypress", handler);
            
            await timerBreak.promise;
            const endDate = new Date().toLocaleString();
            
            saveSessions({
                startAt: startedDate,
                endAt: endDate,
                duration: breakTime / 60,
                typeSession: "break"
            })

            process.stdin.off("keypress", handler);
            notify("Break time over", "Time to focus!");
            await new Promise(resolve => setTimeout(resolve, 1500));
        };
    }
    process.exit(0);
  })

  const stats = program
  .command("stats")
  .action(async() => {
    const spinner = ora("Loading...").start();
    await new Promise(resolve => setTimeout(resolve, 1500));
    spinner.stop();
    spinner.clear();

    console.clear();
    const statsObj = getStatsReport();

    renderStats(statsObj);
  })

program.parse();