import type { Inspection } from "./inspect";

// The history of dispatched actions, kept next to the store and not in it:
// writing it into the state would itself take actions, which would be logged...

const MAX_ENTRIES = 60;
const MAX_PAYLOAD_LENGTH = 90;

export interface LogEntry extends Inspection {
    id: number;
    type: string;
    // The payload as short text, or "" if the action has none.
    payload: string;
    // How many times in a row this action was dispatched with the same effect.
    count: number;
}

type Listener = () => void;
type ActionListener = (entry: LogEntry) => void;

let entries: LogEntry[] = [];
let nextId = 1;
const listeners = new Set<Listener>();
const actionListeners = new Set<ActionListener>();

function describePayload(payload: unknown) {
    if (payload === undefined) {
        return "";
    }
    const text = JSON.stringify(payload) ?? "";
    return text.length > MAX_PAYLOAD_LENGTH ? `${text.slice(0, MAX_PAYLOAD_LENGTH)}…` : text;
}

const sameList = (a: string[], b: string[]) => a.length === b.length && a.every((value, index) => value === b[index]);

export function recordAction(type: string, payload: unknown, inspection: Inspection) {
    const last = entries[entries.length - 1];
    const repeated = last !== undefined && last.type === type && last.source === inspection.source
        && sameList(last.receivers, inspection.receivers) && sameList(last.changed, inspection.changed);

    // A mouse being dragged dispatches dozens of identical actions: count them on one line.
    const entry: LogEntry = repeated
        ? { ...last, payload: describePayload(payload), count: last.count + 1 }
        : { ...inspection, id: nextId++, type, payload: describePayload(payload), count: 1 };

    entries = (repeated ? entries.slice(0, -1) : entries).concat(entry).slice(-MAX_ENTRIES);
    listeners.forEach(listener => listener());
    actionListeners.forEach(listener => listener(entry));
}

export function clearLog() {
    entries = [];
    listeners.forEach(listener => listener());
}

// For useSyncExternalStore.
export function subscribeToLog(listener: Listener) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export const getLogEntries = () => entries;

// Called once for every dispatched action, as it happens.
export function onAction(listener: ActionListener) {
    actionListeners.add(listener);
    return () => {
        actionListeners.delete(listener);
    };
}
