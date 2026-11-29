import type { Middleware } from "@reduxjs/toolkit";
import * as types from "../constants/action-types";
import {
    POWER_BOOTING, POWER_ON, POWER_SHUTTING_DOWN,
    BOOT_MS, SHUTDOWN_MS, IDLE_MS, CAFFEINE_MS,
} from "../constants/power";
import {
    bootComplete, shutdownComplete, gameTick, startScreensaver, caffeineWoreOff,
} from "../actions/index";
import { isGamePlaying } from "../reducers/index";
import type { Action } from "../actions/types";
import type { DeskState } from "../types";

const IDLE_RESET_ACTIONS: string[] = [
    types.KEY_PRESS, types.MOVE_MOUSE, types.MOUSE_CLICK, types.START_SCREENSAVER,
];

type Timer = ReturnType<typeof setTimeout> | undefined;

// Everything on the desk that happens "later" lives here, so the reducer
// stays pure and components don't need their own timers. It reacts to what
// changed in the state, not to specific actions, so a desk restored from
// storage in the middle of booting or of a game picks up where it was.
const timers: Middleware<object, DeskState> = store => {
    let powerTimer: Timer;
    let gameTimer: Timer;
    let idleTimer: Timer;
    let caffeineTimer: Timer;

    return next => action => {
        const previous = store.getState();
        const result = next(action);
        const state = store.getState();
        const type = (action as Action).type;
        const powerChanged = state.power !== previous.power;

        if (powerChanged) {
            clearTimeout(powerTimer);
            if (state.power === POWER_BOOTING) {
                powerTimer = setTimeout(() => store.dispatch(bootComplete()), BOOT_MS);
            } else if (state.power === POWER_SHUTTING_DOWN) {
                powerTimer = setTimeout(() => store.dispatch(shutdownComplete()), SHUTDOWN_MS);
            }
        }

        const playing = isGamePlaying(state);
        const playingChanged = playing !== isGamePlaying(previous);
        if (playingChanged) {
            clearInterval(gameTimer);
            if (playing) {
                gameTimer = setInterval(() => store.dispatch(gameTick()), 1000);
            }
        }

        // A game ending also counts as activity, so the result stays readable.
        if (powerChanged || playingChanged || IDLE_RESET_ACTIONS.includes(type)) {
            clearTimeout(idleTimer);
            if (state.power === POWER_ON && !state.screensaver) {
                idleTimer = setTimeout(() => store.dispatch(startScreensaver()), IDLE_MS);
            }
        }

        // A restored desk may come back with coffee still in the blood.
        if (type === types.SIP_COFFEE || (type === types.RESTORE_STATE && state.caffeine > 0)) {
            clearTimeout(caffeineTimer);
            caffeineTimer = setTimeout(() => store.dispatch(caffeineWoreOff()), CAFFEINE_MS);
        }

        return result;
    };
};

export default timers;
