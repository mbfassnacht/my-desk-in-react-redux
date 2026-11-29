import * as types from "../constants/action-types";
import type {
    AppId, Computer, ConnectionStyle, DeskColor, DeskSize, DeskState, DeskType, ItemKey, KeyboardSetup, MonitorMount, MonitorSize,
    MouseButton, Point, Setup, Side,
} from "../types";

// The timestamp feeds the "mashed the power button" check and seeds the
// reducer's random numbers, which keeps the reducer itself pure. computer says
// whose power button it was: the tower's or the laptop's.
export function pressPower(at: number = Date.now(), computer: Computer = "tower") {
    return { type: types.PRESS_POWER, payload: { at, computer } };
}

export function bootComplete() {
    return { type: types.BOOT_COMPLETE };
}

export function shutdownComplete() {
    return { type: types.SHUTDOWN_COMPLETE };
}

export function keyPress(key: string) {
    return { type: types.KEY_PRESS, payload: key };
}

export function moveMouse(position: Point) {
    return { type: types.MOVE_MOUSE, payload: position };
}

export function mouseClick(button: MouseButton) {
    return { type: types.MOUSE_CLICK, payload: { button } };
}

export function openApp(app: AppId, monitorId: number) {
    return { type: types.OPEN_APP, payload: { app, monitorId } };
}

export function closeApp(monitorId: number) {
    return { type: types.CLOSE_APP, payload: { monitorId } };
}

export function addMonitor() {
    return { type: types.ADD_MONITOR };
}

export function removeMonitor(monitorId: number) {
    return { type: types.REMOVE_MONITOR, payload: { monitorId } };
}

export function resizeMonitor(monitorId: number, size: MonitorSize) {
    return { type: types.RESIZE_MONITOR, payload: { monitorId, size } };
}

export function setMonitorMount(monitorId: number, mount: MonitorMount) {
    return { type: types.SET_MONITOR_MOUNT, payload: { monitorId, mount } };
}

// Turns a monitor upright, or back.
export function rotateMonitor(monitorId: number) {
    return { type: types.ROTATE_MONITOR, payload: { monitorId } };
}

export function toggleMonitor(monitorId: number) {
    return { type: types.TOGGLE_MONITOR, payload: { monitorId } };
}

// positions: where each picture stands, measured from the screens on the desk.
export function layoutMonitors(positions: Record<number, Point>) {
    return { type: types.LAYOUT_MONITORS, payload: { positions } };
}

export function startScreensaver() {
    return { type: types.START_SCREENSAVER };
}

export function startBugHunt() {
    return { type: types.BUG_HUNT_START };
}

export function squashBug() {
    return { type: types.BUG_SQUASHED };
}

export function startTypeRush() {
    return { type: types.TYPE_RUSH_START };
}

export function gameTick() {
    return { type: types.GAME_TICK };
}

export function turnKnob(side: Side) {
    return { type: types.TURN_KNOB, payload: { side } };
}

export function toggleLamp() {
    return { type: types.TOGGLE_LAMP };
}

export function sipCoffee() {
    return { type: types.SIP_COFFEE };
}

// The mug was moved too fast and fell over.
export function spillCoffee() {
    return { type: types.SPILL_COFFEE };
}

// by: where the cloth was used, at the keyboard or at the puddle by the mug.
export function wipeSpill(by: "keyboard" | "mug") {
    return { type: types.WIPE_SPILL, payload: { by } };
}

export function caffeineWoreOff() {
    return { type: types.CAFFEINE_WORE_OFF };
}

export function setDesk(desk: DeskType) {
    return { type: types.SET_DESK, payload: { desk } };
}

// Changes the colour of the desk, its size, or both.
export function setDeskLook(changes: { color?: DeskColor; size?: DeskSize }) {
    return { type: types.SET_DESK_LOOK, payload: changes };
}

// Changes the type of the keyboard, its language, or both.
export function setKeyboard(changes: Partial<KeyboardSetup>) {
    return { type: types.SET_KEYBOARD, payload: changes };
}

export function toggleItem(key: ItemKey) {
    return { type: types.TOGGLE_ITEM, payload: { key } };
}

// How far an item has been dragged from the place the desk gives it.
export function moveItem(itemId: string, offset: Point) {
    return { type: types.MOVE_ITEM, payload: { itemId, offset } };
}

export function resetArrangement() {
    return { type: types.RESET_ARRANGEMENT };
}

// setup: a complete setup as returned by decodeSetup in share/setup.ts.
export function loadSetup(setup: Setup) {
    return { type: types.LOAD_SETUP, payload: { setup } };
}

// state: a complete, checked state as returned by parseSavedState in persistence/storage.ts.
export function restoreState(state: DeskState) {
    return { type: types.RESTORE_STATE, payload: { state } };
}

// Back to the desk a first-time visitor gets.
export function resetDesk() {
    return { type: types.RESET_DESK };
}

// Shows the connections between the devices and the store as cables, as wireless signals, or not at all.
export function setConnections(style: ConnectionStyle) {
    return { type: types.SET_CONNECTIONS, payload: { style } };
}

export function toggleLog() {
    return { type: types.TOGGLE_LOG };
}
