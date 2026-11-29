import * as types from "../constants/action-types";
import { POWER_ON } from "../constants/power";
import { APP_BUG_HUNT, APP_CAMERA, APP_NOTES, APP_TYPE_RUSH, JITTER_SIPS } from "../constants/apps";
import { LAPTOP_ID } from "../constants/monitors";
import { getCursor, hasApp } from "../selectors/monitors";
import type { Action } from "../actions/types";
import type { DeskState, ItemKey } from "../types";

// Works out, for one dispatched action, the three things worth seeing when
// learning Redux: who dispatched it, which parts of the state it changed, and
// which components re-render because the part of the state they read changed.

// Where an action can come from besides a device on the desk.
export const SOURCE_MENU = "menu";
export const SOURCE_TIMERS = "timers";
export const SOURCE_DESK = "desk";
export const SOURCE_PAGE = "page";

export interface Inspection {
    // A node id (see getNodes) or one of the SOURCE_ constants.
    source: string;
    // Node ids of the devices that re-render.
    receivers: string[];
    // Top level keys of the state that are different afterwards.
    changed: string[];
}

export const displayNode = (monitorId: number) => `display-${monitorId}`;

// The devices that take part: the items on the desk that read the store, and every screen.
const DEVICE_ITEMS: ItemKey[] = ["tower", "keyboard", "mouse", "speakerLeft", "speakerRight", "camera", "lamp", "mug"];

export function getNodes(state: DeskState): string[] {
    return [
        ...DEVICE_ITEMS.filter(key => state.items[key]),
        ...state.monitors.map(monitor => displayNode(monitor.id)),
    ];
}

export function getNodeLabel(node: string): string {
    const labels: Record<string, string> = {
        tower: "tower", keyboard: "keyboard", mouse: "mouse", camera: "camera", lamp: "lamp", mug: "mug",
        speakerLeft: "left speaker", speakerRight: "right speaker",
        [displayNode(LAPTOP_ID)]: "laptop",
        [SOURCE_MENU]: "menu", [SOURCE_TIMERS]: "timers middleware", [SOURCE_DESK]: "desk", [SOURCE_PAGE]: "page load",
    };
    return labels[node] ?? node.replace("display-", "screen ");
}

// What a device reads from the store, like the useAppSelector calls in its
// component. It re-renders when any of these values is a different one.
function readByNode(state: DeskState, node: string): unknown[] {
    switch (node) {
        case "tower":
            return [state.power, state.partyMode];
        case "keyboard":
            return [state.keyboard, state.partyMode, state.spill];
        case "mouse":
            return [state.mousePosition, state.monitors.length];
        case "speakerLeft":
            return [state.sound.id, state.volume.left, state.partyMode];
        case "speakerRight":
            return [state.sound.id, state.volume.right, state.partyMode];
        case "camera":
            return [state.power === POWER_ON && hasApp(state, APP_CAMERA)];
        case "lamp":
            return [state.lampOn];
        case "mug":
            return [state.coffee, state.spill];
        default: {
            const monitor = state.monitors.find(candidate => displayNode(candidate.id) === node);
            if (!monitor) {
                return [];
            }
            const cursor = getCursor(state);
            const pointedAt = state.power === POWER_ON && cursor !== null && cursor.monitorId === monitor.id;
            return [
                state.power, monitor.size, monitor.on, monitor.app, state.wallpaper, state.screensaver,
                state.caffeine >= JITTER_SIPS,
                // The cursor and clicks only concern the screen the cursor is on.
                pointedAt, pointedAt ? cursor.x : 0, pointedAt ? cursor.y : 0, pointedAt ? state.click.id : 0,
                // A screen only reads the state of the app it shows.
                monitor.app === APP_NOTES ? state.editorText : null,
                monitor.app === APP_BUG_HUNT ? state.bugHunt : null,
                monitor.app === APP_TYPE_RUSH ? state.typeRush : null,
            ];
        }
    }
}

const TIMER_ACTIONS: string[] = [
    types.BOOT_COMPLETE, types.SHUTDOWN_COMPLETE, types.GAME_TICK, types.START_SCREENSAVER, types.CAFFEINE_WORE_OFF,
];

// Who dispatched the action. state is the state before the action.
export function getSource(action: Action, state: DeskState): string {
    switch (action.type) {
        case types.KEY_PRESS:
            return "keyboard";
        case types.MOVE_MOUSE:
        case types.MOUSE_CLICK:
            return "mouse";
        case types.PRESS_POWER:
            return action.payload.computer === "laptop" ? displayNode(LAPTOP_ID) : "tower";
        case types.TURN_KNOB:
            return action.payload.side === "left" ? "speakerLeft" : "speakerRight";
        case types.TOGGLE_LAMP:
            return "lamp";
        case types.SIP_COFFEE:
        case types.SPILL_COFFEE:
            return "mug";
        case types.WIPE_SPILL:
            return action.payload.by;
        // Things done on a screen: its buttons, or something clicked on its picture.
        case types.OPEN_APP:
        case types.CLOSE_APP:
        case types.REMOVE_MONITOR:
        case types.RESIZE_MONITOR:
        case types.TOGGLE_MONITOR:
            return displayNode(action.payload.monitorId);
        case types.BUG_HUNT_START:
        case types.BUG_SQUASHED:
        case types.TYPE_RUSH_START: {
            const cursor = getCursor(state);
            return cursor ? displayNode(cursor.monitorId) : SOURCE_DESK;
        }
        case types.MOVE_ITEM:
        case types.LAYOUT_MONITORS:
            return SOURCE_DESK;
        case types.LOAD_SETUP:
        case types.RESTORE_STATE:
            return SOURCE_PAGE;
        default:
            return TIMER_ACTIONS.includes(action.type) ? SOURCE_TIMERS : SOURCE_MENU;
    }
}

export function inspectAction(action: Action, before: DeskState, after: DeskState): Inspection {
    const receivers = getNodes(after).filter(node => {
        const was = readByNode(before, node);
        const is = readByNode(after, node);
        return was.length !== is.length || is.some((value, index) => value !== was[index]);
    });
    const changed = (Object.keys(after) as (keyof DeskState)[]).filter(key => after[key] !== before[key]);

    return { source: getSource(action, before), receivers, changed };
}
