import * as types from "../constants/action-types";
import {
    POWER_OFF, POWER_BOOTING, POWER_ON, POWER_SHUTTING_DOWN, POWER_CRASHED,
} from "../constants/power";
import {
    KEY_DELETE, KEY_RETURN, KEY_UP, KEY_DOWN, KEY_LEFT, KEY_RIGHT,
} from "../constants/keys";
import {
    APPS, APP_NOTES, APP_BUG_HUNT, APP_TYPE_RUSH, APP_CAMERA,
    WALLPAPER_COUNT, GAME_SECONDS, MAX_VOLUME, MUG_SIPS, WORDS,
} from "../constants/apps";
import {
    MAX_MONITORS, DEFAULT_MONITOR_SIZE, LAPTOP_ID, MONITOR_MOUNTS, MONITOR_SIZES, MONITOR_SIZE_ORDER, NEW_MONITOR_GAP,
    getExternalMonitors, getPadTravel,
} from "../constants/monitors";
import {
    CONNECTION_STYLES, DEFAULT_DESK_COLOR, DEFAULT_DESK_SIZE, DEFAULT_ITEMS, DESK_COLORS, DESK_NORMAL, DESK_SIZES,
    DESK_TYPES, isItemKey, mapItems, monitorItemId,
} from "../constants/desk";
import { DEFAULT_KEYBOARD, isKeyboardLanguage, isKeyboardType } from "../constants/keyboard";
import { getCursor, getDesktopSize, hasApp, hasComputer } from "../selectors/monitors";
import type { Action } from "../actions/types";
import type {
    AppId, BugHuntState, DeskState, MonitorSize, MonitorState, MouseButton, Point, Setup, SoundName, TypeRushState,
} from "../types";

const KONAMI = [
    KEY_UP, KEY_UP, KEY_DOWN, KEY_DOWN, KEY_LEFT, KEY_RIGHT, KEY_LEFT, KEY_RIGHT, "B", "A",
].join(",");
const PARTY_WORD = "PARTY";
const RAPID_PRESS_WINDOW_MS = 2000;
const RAPID_PRESS_COUNT = 3;
const MAX_NOTE_LENGTH = 2000;
const SEED_RANGE = 4294967296;

const idleBugHunt = (best = 0): BugHuntState => ({
    status: "idle", score: 0, best, timeLeft: 0, bug: { x: 0.5, y: 0.5 },
});

const idleTypeRush = (best = 0): TypeRushState => ({
    status: "idle", score: 0, best, timeLeft: 0, word: "", typed: "",
});

export const initialState: DeskState = {
    power: POWER_OFF,
    powerPresses: [],
    seed: 1,
    mousePosition: { x: 80, y: 20 },
    click: { id: 0 },
    monitors: [
        { id: 1, size: DEFAULT_MONITOR_SIZE, on: false, mount: "stand", rotated: false, app: null, x: 0, y: 0 },
    ],
    nextMonitorId: 2,
    desk: DESK_NORMAL,
    deskColor: DEFAULT_DESK_COLOR,
    deskSize: DEFAULT_DESK_SIZE,
    keyboard: DEFAULT_KEYBOARD,
    items: DEFAULT_ITEMS,
    offsets: {},
    screensaver: false,
    wallpaper: 0,
    editorText: "",
    keyHistory: [],
    partyMode: false,
    barrelRolls: 0,
    bugHunt: idleBugHunt(),
    typeRush: idleTypeRush(),
    sound: { id: 0, name: null },
    volume: { left: 2, right: 2 },
    lampOn: true,
    coffee: MUG_SIPS,
    caffeine: 0,
    spill: false,
    inspector: { connections: "cables", log: false },
};

export function isGamePlaying(state: DeskState) {
    return state.power === POWER_ON
        && (state.bugHunt.status === "playing" || state.typeRush.status === "playing");
}

// The app on the screen the cursor is on. That screen also gets the keyboard.
function focusedApp(state: DeskState): AppId | null {
    const cursor = getCursor(state);
    const monitor = cursor && state.monitors.find(candidate => candidate.id === cursor.monitorId);
    return monitor ? monitor.app : null;
}

function updateMonitor(state: DeskState, monitorId: number, changes: Partial<MonitorState>): DeskState {
    return {
        ...state,
        monitors: state.monitors.map(monitor => (
            monitor.id === monitorId ? { ...monitor, ...changes } : monitor
        )),
    };
}

// Keeps the top left corner of the box around all screens at 0, 0.
function normalizeMonitors(monitors: MonitorState[]): MonitorState[] {
    if (monitors.length === 0) {
        return monitors;
    }
    const left = Math.min(...monitors.map(monitor => monitor.x));
    const top = Math.min(...monitors.map(monitor => monitor.y));
    return monitors.map(monitor => ({ ...monitor, x: monitor.x - left, y: monitor.y - top }));
}

// The pad shrinks when a screen goes, so the mouse may need to move back onto it.
function keepMouseOnPad(state: DeskState): DeskState {
    const travel = getPadTravel(state.monitors.length);
    return {
        ...state,
        mousePosition: {
            x: Math.min(state.mousePosition.x, travel.x),
            y: Math.min(state.mousePosition.y, travel.y),
        },
    };
}

// Sounds are plain state: the audio subscriber plays whatever id shows up next.
function withSound(state: DeskState, name: SoundName): DeskState {
    return { ...state, sound: { id: state.sound.id + 1, name } };
}

function nextSeed(seed: number) {
    return (seed * 1664525 + 1013904223) % SEED_RANGE;
}

function placeBug(state: DeskState): DeskState {
    const first = nextSeed(state.seed);
    const second = nextSeed(first);
    return {
        ...state,
        seed: second,
        bugHunt: { ...state.bugHunt, bug: { x: first / SEED_RANGE, y: second / SEED_RANGE } },
    };
}

function dealWord(state: DeskState): DeskState {
    const seed = nextSeed(state.seed);
    let index = Math.floor((seed / SEED_RANGE) * WORDS.length);
    if (WORDS[index] === state.typeRush.word) {
        index = (index + 1) % WORDS.length;
    }
    return { ...state, seed, typeRush: { ...state.typeRush, word: WORDS[index], typed: "" } };
}

// A game stops as soon as no screen shows it any more.
function stopClosedGames(state: DeskState): DeskState {
    return {
        ...state,
        bugHunt: hasApp(state, APP_BUG_HUNT) ? state.bugHunt : idleBugHunt(state.bugHunt.best),
        typeRush: hasApp(state, APP_TYPE_RUSH) ? state.typeRush : idleTypeRush(state.typeRush.best),
    };
}

function endSession(state: DeskState): DeskState {
    const monitors = state.monitors.map(monitor => ({ ...monitor, app: null }));
    return {
        ...stopClosedGames({ ...state, monitors }),
        screensaver: false,
        partyMode: false,
        keyHistory: [],
    };
}

function pressPower(state: DeskState, at: number): DeskState {
    const powerPresses = state.powerPresses
        .concat(at)
        .filter(time => at - time < RAPID_PRESS_WINDOW_MS)
        .slice(-RAPID_PRESS_COUNT);
    const next = { ...endSession(state), powerPresses };

    if (state.power === POWER_OFF) {
        if (powerPresses.length >= RAPID_PRESS_COUNT) {
            return withSound({ ...next, power: POWER_CRASHED, powerPresses: [] }, "error");
        }
        return withSound({ ...next, power: POWER_BOOTING, seed: Math.abs(at) % SEED_RANGE }, "beep");
    }
    if (state.power === POWER_ON) {
        return withSound({ ...next, power: POWER_SHUTTING_DOWN }, "shutdown");
    }
    return { ...next, power: POWER_OFF };
}

function startBugHunt(state: DeskState): DeskState {
    if (state.power !== POWER_ON || !hasApp(state, APP_BUG_HUNT) || state.bugHunt.status === "playing") {
        return state;
    }
    const bugHunt: BugHuntState = { ...idleBugHunt(state.bugHunt.best), status: "playing", timeLeft: GAME_SECONDS };
    return withSound(placeBug({ ...state, bugHunt }), "beep");
}

function startTypeRush(state: DeskState): DeskState {
    if (state.power !== POWER_ON || !hasApp(state, APP_TYPE_RUSH) || state.typeRush.status === "playing") {
        return state;
    }
    const typeRush: TypeRushState = { ...idleTypeRush(state.typeRush.best), status: "playing", timeLeft: GAME_SECONDS };
    return withSound(dealWord({ ...state, typeRush }), "beep");
}

function typeInNotes(state: DeskState, key: string): DeskState {
    if (key === KEY_DELETE) {
        return { ...state, editorText: state.editorText.slice(0, -1) };
    }
    if (key.length !== 1) {
        return state;
    }
    return { ...state, editorText: (state.editorText + key).slice(-MAX_NOTE_LENGTH) };
}

function typeInTypeRush(state: DeskState, key: string): DeskState {
    const game = state.typeRush;
    if (game.status !== "playing") {
        return key === KEY_RETURN ? startTypeRush(state) : state;
    }
    if (!/^[A-Z]$/.test(key)) {
        return state;
    }
    if (key !== game.word[game.typed.length]) {
        return withSound(state, "error");
    }
    const typed = game.typed + key;
    if (typed.length < game.word.length) {
        return { ...state, typeRush: { ...game, typed } };
    }
    return withSound(dealWord({ ...state, typeRush: { ...game, score: game.score + 1 } }), "score");
}

function checkEasterEggs(state: DeskState): DeskState {
    const history = state.keyHistory;
    if (history.join(",") === KONAMI) {
        return withSound({ ...state, keyHistory: [], barrelRolls: state.barrelRolls + 1 }, "fanfare");
    }
    if (history.slice(-PARTY_WORD.length).join("") === PARTY_WORD) {
        return withSound({ ...state, keyHistory: [], partyMode: !state.partyMode }, "fanfare");
    }
    return state;
}

function pressKey(state: DeskState, key: string): DeskState {
    if (state.power !== POWER_ON || typeof key !== "string") {
        return state;
    }
    // Coffee in the keyboard: the keys stick until it has been wiped.
    if (state.spill) {
        return withSound(state, "error");
    }
    if (state.screensaver) {
        return { ...state, screensaver: false };
    }

    const app = focusedApp(state);
    let next = withSound(state, "key");
    if (app === APP_NOTES) {
        next = typeInNotes(next, key);
    } else if (app === APP_TYPE_RUSH) {
        next = typeInTypeRush(next, key);
    } else if (app === APP_BUG_HUNT && key === KEY_RETURN) {
        next = startBugHunt(next);
    }

    return checkEasterEggs({ ...next, keyHistory: next.keyHistory.concat(key).slice(-10) });
}

function clickMouse(state: DeskState, button: MouseButton): DeskState {
    if (state.power !== POWER_ON) {
        return state;
    }
    if (state.screensaver) {
        return { ...state, screensaver: false };
    }
    if (button === "right") {
        // Right-clicking the bare desktop cycles the wallpaper.
        const wallpaper = focusedApp(state) ? state.wallpaper : (state.wallpaper + 1) % WALLPAPER_COUNT;
        return withSound({ ...state, wallpaper }, "click");
    }
    // The monitor under the cursor watches click.id and works out what was hit.
    return withSound({ ...state, click: { id: state.click.id + 1 } }, "click");
}

// Counts a running game down by a second and ends it at zero.
function tickGame<Game extends BugHuntState | TypeRushState>(game: Game): Game {
    if (game.status !== "playing") {
        return game;
    }
    const timeLeft = game.timeLeft - 1;
    if (timeLeft > 0) {
        return { ...game, timeLeft };
    }
    return { ...game, timeLeft: 0, status: "over", best: Math.max(game.best, game.score) };
}

// Both games can run at once, on different screens.
function tickGames(state: DeskState): DeskState {
    if (state.power !== POWER_ON) {
        return state;
    }
    const bugHunt = tickGame(state.bugHunt);
    const typeRush = tickGame(state.typeRush);
    const next = { ...state, bugHunt, typeRush };
    const finished = (bugHunt.status === "over" && state.bugHunt.status === "playing")
        || (typeRush.status === "over" && state.typeRush.status === "playing");
    return finished ? withSound(next, "gameover") : next;
}

// Puts one more screen on the desk. Until the desk measures it, it is assumed
// to stand to the right of the others.
function withScreen(state: DeskState, id: number, size: MonitorSize): DeskState {
    const desktop = getDesktopSize(state.monitors);
    const screen: MonitorState = {
        id,
        size,
        on: true,
        mount: "stand",
        rotated: false,
        app: null,
        x: desktop.width + NEW_MONITOR_GAP,
        y: desktop.height - MONITOR_SIZES[size].height,
    };
    return { ...state, monitors: normalizeMonitors(state.monitors.concat(screen)) };
}

function addMonitor(state: DeskState): DeskState {
    if (getExternalMonitors(state.monitors).length >= MAX_MONITORS) {
        return state;
    }
    return {
        ...withScreen(state, state.nextMonitorId, DEFAULT_MONITOR_SIZE),
        nextMonitorId: state.nextMonitorId + 1,
    };
}

function removeMonitor(state: DeskState, monitorId: number): DeskState {
    const monitors = state.monitors.filter(monitor => monitor.id !== monitorId);
    if (monitors.length === state.monitors.length) {
        return state;
    }
    const offsets = { ...state.offsets };
    delete offsets[monitorItemId(monitorId)];
    return keepMouseOnPad(stopClosedGames({ ...state, offsets, monitors: normalizeMonitors(monitors) }));
}

function layoutMonitors(state: DeskState, positions: Record<number, Point>): DeskState {
    const monitors = state.monitors.map(monitor => {
        const position = positions[monitor.id];
        return position ? { ...monitor, x: position.x, y: position.y } : monitor;
    });
    return { ...state, monitors: normalizeMonitors(monitors) };
}

function toggleItem(state: DeskState, key: unknown): DeskState {
    if (!isItemKey(key)) {
        return state;
    }
    const items = mapItems(item => (item === key ? !state.items[item] : state.items[item]));
    let next = { ...state, items };
    // The laptop brings its own screen, and takes it away again.
    if (key === "laptop") {
        next = items.laptop ? withScreen(next, LAPTOP_ID, "laptop") : removeMonitor(next, LAPTOP_ID);
    }
    // The tower and the laptop are both a computer: one of them is enough to
    // keep everything running. Taking the last one away pulls the plug.
    if (!hasComputer(items)) {
        return { ...endSession(next), power: POWER_OFF, powerPresses: [] };
    }
    return next;
}

// Rebuilds the desk from a share link. The computer starts switched off.
function loadSetup(state: DeskState, setup: Setup): DeskState {
    const offsets: Record<string, Point> = { ...setup.offsets };
    const monitors = setup.monitors.slice(0, MAX_MONITORS).map((monitor, index): MonitorState => {
        const id = index + 1;
        offsets[monitorItemId(id)] = monitor.offset;
        // Side by side until the desk has measured where they really stand.
        return {
            id, size: monitor.size, on: monitor.on, mount: monitor.mount, rotated: monitor.rotated,
            app: null, x: index * 1000, y: 0,
        };
    });
    if (setup.items.laptop) {
        monitors.push({
            id: LAPTOP_ID, size: "laptop", on: true, mount: "stand", rotated: false,
            app: null, x: monitors.length * 1000, y: 0,
        });
    }
    return {
        ...initialState,
        inspector: state.inspector,
        deskColor: setup.deskColor,
        deskSize: setup.deskSize,
        keyboard: setup.keyboard,
        sound: state.sound,
        editorText: state.editorText,
        bugHunt: idleBugHunt(state.bugHunt.best),
        typeRush: idleTypeRush(state.typeRush.best),
        desk: setup.desk,
        items: setup.items,
        offsets,
        monitors,
        nextMonitorId: getExternalMonitors(monitors).length + 1,
        lampOn: setup.lampOn,
        wallpaper: setup.wallpaper,
        volume: setup.volume,
    };
}

function rootReducer(state: DeskState = initialState, action: Action): DeskState {
    switch (action.type) {
        // A power button only exists on a computer that is on the desk.
        case types.PRESS_POWER:
            return state.items[action.payload.computer] === true && hasComputer(state.items)
                ? pressPower(state, action.payload.at)
                : state;

        case types.BOOT_COMPLETE:
            return state.power === POWER_BOOTING
                ? withSound({ ...state, power: POWER_ON }, "chime")
                : state;

        case types.SHUTDOWN_COMPLETE:
            return state.power === POWER_SHUTTING_DOWN ? { ...state, power: POWER_OFF } : state;

        case types.KEY_PRESS:
            return pressKey(state, action.payload);

        case types.MOVE_MOUSE:
            return { ...state, mousePosition: action.payload, screensaver: false };

        case types.MOUSE_CLICK:
            return clickMouse(state, action.payload.button);

        case types.OPEN_APP:
            if (state.power !== POWER_ON || !APPS.some(app => app.id === action.payload.app)) {
                return state;
            }
            return updateMonitor(state, action.payload.monitorId, { app: action.payload.app });

        case types.CLOSE_APP:
            return stopClosedGames(updateMonitor(state, action.payload.monitorId, { app: null }));

        case types.ADD_MONITOR:
            return addMonitor(state);

        // The laptop's screen comes and goes with the laptop, has one size and no power button.
        case types.REMOVE_MONITOR:
            return action.payload.monitorId === LAPTOP_ID ? state : removeMonitor(state, action.payload.monitorId);

        case types.RESIZE_MONITOR:
            if (!MONITOR_SIZE_ORDER.includes(action.payload.size) || action.payload.monitorId === LAPTOP_ID) {
                return state;
            }
            return updateMonitor(state, action.payload.monitorId, { size: action.payload.size });

        case types.TOGGLE_MONITOR: {
            const monitor = getExternalMonitors(state.monitors)
                .find(candidate => candidate.id === action.payload.monitorId);
            return monitor ? updateMonitor(state, monitor.id, { on: !monitor.on }) : state;
        }

        // The laptop has neither a stand to swap nor a way to stand upright.
        case types.SET_MONITOR_MOUNT:
            if (!MONITOR_MOUNTS.some(mount => mount.id === action.payload.mount) || action.payload.monitorId === LAPTOP_ID) {
                return state;
            }
            return updateMonitor(state, action.payload.monitorId, { mount: action.payload.mount });

        case types.ROTATE_MONITOR: {
            const monitor = getExternalMonitors(state.monitors)
                .find(candidate => candidate.id === action.payload.monitorId);
            return monitor ? updateMonitor(state, monitor.id, { rotated: !monitor.rotated }) : state;
        }

        case types.SET_DESK_LOOK: {
            const { color, size } = action.payload;
            return {
                ...state,
                deskColor: DESK_COLORS.some(palette => palette.id === color) && color ? color : state.deskColor,
                deskSize: DESK_SIZES.some(option => option.id === size) && size ? size : state.deskSize,
            };
        }

        case types.SET_KEYBOARD: {
            const { type, language } = action.payload;
            return {
                ...state,
                keyboard: {
                    type: isKeyboardType(type) ? type : state.keyboard.type,
                    language: isKeyboardLanguage(language) ? language : state.keyboard.language,
                },
            };
        }

        case types.LAYOUT_MONITORS:
            return layoutMonitors(state, action.payload.positions);

        case types.SET_DESK:
            return DESK_TYPES.includes(action.payload.desk) ? { ...state, desk: action.payload.desk } : state;

        case types.TOGGLE_ITEM:
            return toggleItem(state, action.payload.key);

        case types.MOVE_ITEM:
            return { ...state, offsets: { ...state.offsets, [action.payload.itemId]: action.payload.offset } };

        case types.RESET_ARRANGEMENT:
            return { ...state, offsets: {} };

        case types.LOAD_SETUP:
            return loadSetup(state, action.payload.setup);

        case types.RESTORE_STATE:
            return action.payload.state;

        // The sound counter keeps counting, so the speakers do not replay an old sound.
        case types.RESET_DESK:
            return { ...initialState, sound: state.sound };

        case types.START_SCREENSAVER:
            if (state.power !== POWER_ON || hasApp(state, APP_CAMERA) || isGamePlaying(state)) {
                return state;
            }
            return { ...state, screensaver: true };

        case types.BUG_HUNT_START:
            return startBugHunt(state);

        case types.BUG_SQUASHED:
            if (state.power !== POWER_ON || state.bugHunt.status !== "playing") {
                return state;
            }
            return withSound(
                placeBug({ ...state, bugHunt: { ...state.bugHunt, score: state.bugHunt.score + 1 } }),
                "score"
            );

        case types.TYPE_RUSH_START:
            return startTypeRush(state);

        case types.GAME_TICK:
            return tickGames(state);

        case types.TURN_KNOB: {
            const turn = (level: number) => (level + 1) % (MAX_VOLUME + 1);
            const volume = action.payload.side === "left"
                ? { ...state.volume, left: turn(state.volume.left) }
                : { ...state.volume, right: turn(state.volume.right) };
            const next = { ...state, volume };
            return state.power === POWER_ON ? withSound(next, "beep") : next;
        }

        case types.TOGGLE_LAMP:
            return { ...state, lampOn: !state.lampOn };

        case types.SIP_COFFEE:
            // A mug lying in its puddle is neither drunk from nor refilled.
            if (state.spill) {
                return state;
            }
            if (state.coffee === 0) {
                return { ...state, coffee: MUG_SIPS };
            }
            return { ...state, coffee: state.coffee - 1, caffeine: state.caffeine + 1 };

        case types.CAFFEINE_WORE_OFF:
            return { ...state, caffeine: 0 };

        // One device changing how another behaves: the mug empties itself
        // over the desk, and from then on the keyboard does not type.
        case types.SPILL_COFFEE:
            if (!state.items.mug || state.coffee === 0 || state.spill) {
                return state;
            }
            return { ...state, coffee: 0, spill: true };

        case types.WIPE_SPILL:
            return state.spill ? { ...state, spill: false } : state;

        case types.SET_CONNECTIONS:
            return CONNECTION_STYLES.some(style => style.id === action.payload.style)
                ? { ...state, inspector: { ...state.inspector, connections: action.payload.style } }
                : state;

        case types.TOGGLE_LOG:
            return { ...state, inspector: { ...state.inspector, log: !state.inspector.log } };

        default:
            return state;
    }
}

export default rootReducer;
