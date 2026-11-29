import {
    DEFAULT_DESK_COLOR, DEFAULT_DESK_SIZE, DEFAULT_ITEMS, DESK_COLORS, DESK_NORMAL, DESK_SIZES, DESK_STANDING, ITEM_KEYS,
    mapItems, monitorItemId,
} from "../constants/desk";
import { KEYBOARD_LANGUAGES, KEYBOARD_TYPES } from "../constants/keyboard";
import { MAX_MONITORS, MONITOR_MOUNTS, MONITOR_SIZE_ORDER, getExternalMonitors } from "../constants/monitors";
import { WALLPAPER_COUNT, MAX_VOLUME } from "../constants/apps";
import type { DeskState, Point, Setup } from "../types";

// A share link carries a setup. Links come from strangers, so decoding trusts nothing.

const VERSION = 1;
const MAX_OFFSET = 5000;
const HASH_PREFIX = "#desk=";

const toCoordinate = (value: unknown) => (
    typeof value === "number" && Number.isFinite(value)
        ? Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, Math.round(value)))
        : 0
);

const toOffset = (pair: unknown): Point => (
    Array.isArray(pair) ? { x: toCoordinate(pair[0]), y: toCoordinate(pair[1]) } : { x: 0, y: 0 }
);

const toLevel = (value: unknown, max: number, fallback: number) => (
    typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= max ? value : fallback
);

const toList = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

export function getSetup(state: DeskState): Setup {
    const offsetOf = (itemId: string) => state.offsets[itemId] || { x: 0, y: 0 };
    return {
        desk: state.desk,
        deskColor: state.deskColor,
        deskSize: state.deskSize,
        keyboard: state.keyboard,
        items: state.items,
        // The laptop's screen is not listed: it comes with the laptop item.
        monitors: getExternalMonitors(state.monitors).map(monitor => ({
            size: monitor.size,
            on: monitor.on,
            mount: monitor.mount,
            rotated: monitor.rotated,
            offset: offsetOf(monitorItemId(monitor.id)),
        })),
        offsets: mapItems(offsetOf),
        lampOn: state.lampOn,
        wallpaper: state.wallpaper,
        volume: state.volume,
    };
}

export function encodeSetup(setup: Setup) {
    const compact = {
        v: VERSION,
        d: setup.desk === DESK_STANDING ? 1 : 0,
        i: ITEM_KEYS.map(key => (setup.items[key] ? 1 : 0)),
        o: ITEM_KEYS.map(key => [setup.offsets[key].x, setup.offsets[key].y]),
        m: setup.monitors.map(monitor => [
            MONITOR_SIZE_ORDER.indexOf(monitor.size), monitor.on ? 1 : 0, monitor.offset.x, monitor.offset.y,
            MONITOR_MOUNTS.findIndex(mount => mount.id === monitor.mount), monitor.rotated ? 1 : 0,
        ]),
        c: [
            DESK_COLORS.findIndex(palette => palette.id === setup.deskColor),
            DESK_SIZES.findIndex(option => option.id === setup.deskSize),
        ],
        k: [
            KEYBOARD_TYPES.findIndex(type => type.id === setup.keyboard.type),
            KEYBOARD_LANGUAGES.findIndex(language => language.id === setup.keyboard.language),
        ],
        l: setup.lampOn ? 1 : 0,
        w: setup.wallpaper,
        s: [setup.volume.left, setup.volume.right],
    };
    return btoa(JSON.stringify(compact)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Returns a complete, valid setup, or null if the code is not one of ours.
export function decodeSetup(code: string): Setup | null {
    let compact: Record<string, unknown>;
    try {
        compact = JSON.parse(atob(String(code).replace(/-/g, "+").replace(/_/g, "/")));
    } catch {
        return null;
    }
    if (!compact || typeof compact !== "object" || compact.v !== VERSION) {
        return null;
    }

    const present = toList(compact.i);
    const offsets = toList(compact.o);
    const volume = toList(compact.s);
    const keyboard = toList(compact.k);
    const look = toList(compact.c);

    return {
        desk: compact.d === 1 ? DESK_STANDING : DESK_NORMAL,
        // Links made before the desk could be chosen get the desk everyone had then.
        deskColor: DESK_COLORS[toLevel(look[0], DESK_COLORS.length - 1, -1)]?.id ?? DEFAULT_DESK_COLOR,
        deskSize: DESK_SIZES[toLevel(look[1], DESK_SIZES.length - 1, -1)]?.id ?? DEFAULT_DESK_SIZE,
        // Links made before the keyboard could be chosen get the first of each.
        keyboard: {
            type: (KEYBOARD_TYPES[toLevel(keyboard[0], KEYBOARD_TYPES.length - 1, 0)]).id,
            language: (KEYBOARD_LANGUAGES[toLevel(keyboard[1], KEYBOARD_LANGUAGES.length - 1, 0)]).id,
        },
        // An item that a link does not mention (older links) is there if a new desk has it.
        items: mapItems((key, index) => (index < present.length ? present[index] !== 0 : DEFAULT_ITEMS[key])),
        offsets: mapItems((_key, index) => toOffset(offsets[index])),
        monitors: toList(compact.m).slice(0, MAX_MONITORS).filter(Array.isArray).map(monitor => ({
            size: MONITOR_SIZE_ORDER[monitor[0]] || MONITOR_SIZE_ORDER[1],
            on: monitor[1] !== 0,
            mount: MONITOR_MOUNTS[toLevel(monitor[4], MONITOR_MOUNTS.length - 1, 0)].id,
            rotated: monitor[5] === 1,
            offset: toOffset([monitor[2], monitor[3]]),
        })),
        lampOn: compact.l !== 0,
        wallpaper: toLevel(compact.w, WALLPAPER_COUNT - 1, 0),
        volume: { left: toLevel(volume[0], MAX_VOLUME, 2), right: toLevel(volume[1], MAX_VOLUME, 2) },
    };
}

export function getShareLink(state: DeskState, location: { origin: string; pathname: string }) {
    return `${location.origin}${location.pathname}${HASH_PREFIX}${encodeSetup(getSetup(state))}`;
}

export function readSetupFromHash(hash: string): Setup | null {
    return hash && hash.startsWith(HASH_PREFIX) ? decodeSetup(hash.slice(HASH_PREFIX.length)) : null;
}
