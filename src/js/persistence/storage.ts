import {
    POWER_OFF, POWER_BOOTING, POWER_ON, POWER_SHUTTING_DOWN, POWER_CRASHED,
} from "../constants/power";
import {
    APPS, APP_BUG_HUNT, APP_TYPE_RUSH, GAME_SECONDS, MAX_VOLUME, MUG_SIPS, WALLPAPER_COUNT, WORDS,
} from "../constants/apps";
import {
    CONNECTION_STYLES, DEFAULT_ITEMS, DESK_COLORS, DESK_SIZES, DESK_TYPES, ITEM_KEYS, NOTE_ITEM_ID, mapItems,
    monitorItemId,
} from "../constants/desk";
import { KEYBOARD_LANGUAGES, KEYBOARD_TYPES } from "../constants/keyboard";
import { LAPTOP_ID, MAX_MONITORS, MONITOR_MOUNTS, MONITOR_SIZE_ORDER, getPadTravel } from "../constants/monitors";
import { initialState } from "../reducers/index";
import type {
    AppId, BugHuntState, DeskState, GameStatus, MonitorState, Point, Power, TypeRushState,
} from "../types";

// The whole desk is kept in the browser's local storage, so it is still the
// way you left it when you come back. What is read back is checked field by
// field: it may have been written by an older version of the app, or damaged,
// and a bad value must never leave the desk broken on every visit.

const STORAGE_KEY = "my-desk-in-react-redux";
const VERSION = 1;
const MAX_COORDINATE = 10000;
const MAX_NOTE_LENGTH = 2000;
const POWERS: Power[] = [POWER_OFF, POWER_BOOTING, POWER_ON, POWER_SHUTTING_DOWN, POWER_CRASHED];
const STATUSES: GameStatus[] = ["idle", "playing", "over"];

type Saved = Record<string, unknown>;

const isObject = (value: unknown): value is Saved => (
    typeof value === "object" && value !== null && !Array.isArray(value)
);

const toObject = (value: unknown): Saved => (isObject(value) ? value : {});

const toBoolean = (value: unknown, fallback: boolean) => (typeof value === "boolean" ? value : fallback);

const toNumber = (value: unknown, min: number, max: number, fallback: number) => (
    typeof value === "number" && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback
);

const toInteger = (value: unknown, min: number, max: number, fallback: number) => (
    Math.round(toNumber(value, min, max, fallback))
);

const toOneOf = <T,>(value: unknown, options: readonly T[], fallback: T): T => (
    options.includes(value as T) ? (value as T) : fallback
);

const toPoint = (value: unknown, min: number, max: number, fallback: Point): Point => {
    const point = toObject(value);
    return { x: toNumber(point.x, min, max, fallback.x), y: toNumber(point.y, min, max, fallback.y) };
};

const APP_IDS = APPS.map(app => app.id);

// The monitors, and after them the laptop's screen if there is a laptop.
function toMonitors(value: unknown, hasLaptop: boolean): MonitorState[] {
    const entries = (Array.isArray(value) ? value : []).map(toObject);
    const seen = new Set<number>();
    const monitors: MonitorState[] = [];
    const place = (saved: Saved) => ({
        app: toOneOf<AppId | null>(saved.app, APP_IDS, null),
        x: toInteger(saved.x, 0, MAX_COORDINATE, 0),
        y: toInteger(saved.y, 0, MAX_COORDINATE, 0),
    });

    entries.forEach(saved => {
        const id = toInteger(saved.id, 1, 1000000, 0);
        if (id === 0 || seen.has(id) || monitors.length >= MAX_MONITORS) {
            return;
        }
        seen.add(id);
        monitors.push({
            id,
            size: toOneOf(saved.size, MONITOR_SIZE_ORDER, "medium"),
            on: toBoolean(saved.on, true),
            mount: toOneOf(saved.mount, MONITOR_MOUNTS.map(mount => mount.id), "stand"),
            rotated: toBoolean(saved.rotated, false),
            ...place(saved),
        });
    });

    if (hasLaptop) {
        const saved = entries.find(entry => entry.id === LAPTOP_ID) ?? {};
        monitors.push({ id: LAPTOP_ID, size: "laptop", on: true, mount: "stand", rotated: false, ...place(saved) });
    }

    return monitors;
}

function toGame(value: unknown) {
    const saved = toObject(value);
    return {
        status: toOneOf(saved.status, STATUSES, "idle"),
        score: toInteger(saved.score, 0, 100000, 0),
        best: toInteger(saved.best, 0, 100000, 0),
        timeLeft: toInteger(saved.timeLeft, 0, GAME_SECONDS, 0),
    };
}

function toBugHunt(value: unknown, running: boolean): BugHuntState {
    const game = toGame(value);
    if (!running || (game.status === "playing" && game.timeLeft === 0)) {
        return { ...initialState.bugHunt, best: game.best };
    }
    return { ...game, bug: toPoint(toObject(value).bug, 0, 1, initialState.bugHunt.bug) };
}

function toTypeRush(value: unknown, running: boolean): TypeRushState {
    const game = toGame(value);
    const saved = toObject(value);
    const word = toOneOf(saved.word, WORDS, "");
    const typed = typeof saved.typed === "string" && word.startsWith(saved.typed) && saved.typed !== word
        ? saved.typed
        : "";
    if (!running || (game.status === "playing" && (game.timeLeft === 0 || word === ""))) {
        return { ...initialState.typeRush, best: game.best };
    }
    return { ...game, word, typed };
}

// Turns whatever was stored into a complete, consistent state. Returns null
// when it is not a saved desk at all.
export function parseSavedState(json: string | null): DeskState | null {
    let stored: unknown;
    try {
        stored = JSON.parse(json ?? "");
    } catch {
        return null;
    }
    if (!isObject(stored) || stored.version !== VERSION || !isObject(stored.state)) {
        return null;
    }
    const saved = stored.state;

    const items = mapItems(key => toBoolean(toObject(saved.items)[key], DEFAULT_ITEMS[key]));
    // Without a tower or a laptop there is nothing that could be on.
    const power = items.tower || items.laptop ? toOneOf(saved.power, POWERS, POWER_OFF) : POWER_OFF;
    const running = power === POWER_ON;
    // Apps only stay open while the computer is on.
    const monitors = toMonitors(saved.monitors, items.laptop)
        .map(monitor => (running ? monitor : { ...monitor, app: null }));
    const showsApp = (app: AppId) => monitors.some(monitor => monitor.app === app);

    const savedOffsets = toObject(saved.offsets);
    const offsets: Record<string, Point> = {};
    [...ITEM_KEYS, NOTE_ITEM_ID, ...monitors.map(monitor => monitorItemId(monitor.id))].forEach(itemId => {
        // (The laptop is moved as the item "laptop"; an offset for its screen is never used.)
        if (isObject(savedOffsets[itemId])) {
            offsets[itemId] = toPoint(savedOffsets[itemId], -MAX_COORDINATE, MAX_COORDINATE, { x: 0, y: 0 });
        }
    });

    const travel = getPadTravel(monitors.length);
    const volume = toObject(saved.volume);
    const keyboard = toObject(saved.keyboard);
    const inspector = toObject(saved.inspector);
    const highestId = Math.max(0, ...monitors.map(monitor => monitor.id));

    return {
        // These only matter in the moment and start fresh on every visit.
        powerPresses: [],
        click: { id: 0 },
        keyHistory: [],
        screensaver: false,
        barrelRolls: 0,
        sound: { id: 0, name: null },

        power,
        seed: toInteger(saved.seed, 0, 4294967295, initialState.seed),
        mousePosition: {
            x: toNumber(toObject(saved.mousePosition).x, 0, travel.x, initialState.mousePosition.x),
            y: toNumber(toObject(saved.mousePosition).y, 0, travel.y, initialState.mousePosition.y),
        },
        monitors,
        nextMonitorId: toInteger(saved.nextMonitorId, highestId + 1, 1000001, highestId + 1),
        desk: toOneOf(saved.desk, DESK_TYPES, initialState.desk),
        deskColor: toOneOf(saved.deskColor, DESK_COLORS.map(palette => palette.id), initialState.deskColor),
        deskSize: toOneOf(saved.deskSize, DESK_SIZES.map(option => option.id), initialState.deskSize),
        keyboard: {
            type: toOneOf(keyboard.type, KEYBOARD_TYPES.map(type => type.id), initialState.keyboard.type),
            language: toOneOf(keyboard.language, KEYBOARD_LANGUAGES.map(language => language.id), initialState.keyboard.language),
        },
        items,
        offsets,
        wallpaper: toInteger(saved.wallpaper, 0, WALLPAPER_COUNT - 1, 0),
        editorText: typeof saved.editorText === "string" ? saved.editorText.slice(-MAX_NOTE_LENGTH) : "",
        partyMode: running && toBoolean(saved.partyMode, false),
        bugHunt: toBugHunt(saved.bugHunt, running && showsApp(APP_BUG_HUNT)),
        typeRush: toTypeRush(saved.typeRush, running && showsApp(APP_TYPE_RUSH)),
        volume: {
            left: toInteger(volume.left, 0, MAX_VOLUME, initialState.volume.left),
            right: toInteger(volume.right, 0, MAX_VOLUME, initialState.volume.right),
        },
        lampOn: toBoolean(saved.lampOn, true),
        coffee: toInteger(saved.coffee, 0, MUG_SIPS, MUG_SIPS),
        caffeine: toInteger(saved.caffeine, 0, 1000, 0),
        spill: toBoolean(saved.spill, false),
        inspector: {
            connections: toOneOf(inspector.connections, CONNECTION_STYLES.map(style => style.id), initialState.inspector.connections),
            log: toBoolean(inspector.log, initialState.inspector.log),
        },
    };
}

export function serializeState(state: DeskState) {
    return JSON.stringify({ version: VERSION, state });
}

// Storage can be unavailable (private windows, blocked cookies) or full. The
// desk then simply works without remembering.
export function loadSavedState(): DeskState | null {
    try {
        return parseSavedState(window.localStorage.getItem(STORAGE_KEY));
    } catch {
        return null;
    }
}

export function saveState(state: DeskState) {
    try {
        window.localStorage.setItem(STORAGE_KEY, serializeState(state));
    } catch {
        // Nothing to do: see above.
    }
}
