export type Power = "off" | "booting" | "on" | "shuttingDown" | "crashed";
export type AppId = "notes" | "bugHunt" | "typeRush" | "camera";
// "laptop" is the size of the laptop's own screen; it cannot be chosen for a monitor.
export type MonitorSize = "small" | "medium" | "large" | "laptop";
export type KeyboardType = "mechanical" | "slim" | "retro";
export type KeyboardLanguage = "en" | "de" | "fr" | "es";

// How the devices are shown to be connected to the Redux store.
export type ConnectionStyle = "off" | "cables" | "wireless";

export interface InspectorSettings {
    connections: ConnectionStyle;
    // The action log is showing.
    log: boolean;
}

export interface KeyboardSetup {
    type: KeyboardType;
    language: KeyboardLanguage;
}
export type DeskType = "normal" | "standing";
export type DeskColor = "oak" | "walnut" | "bamboo" | "white" | "black" | "blush";
export type DeskSize = "small" | "medium" | "large";
// What holds a monitor up: its own stand, or an arm clamped to the desk.
export type MonitorMount = "stand" | "arm";
export type ItemKey =
    | "tower" | "keyboard" | "mouse" | "speakerLeft" | "speakerRight" | "camera" | "lamp" | "mug"
    | "laptop" | "laptopStand" | "plant" | "cactus" | "books" | "frame";
export type Side = "left" | "right";
// The things on the desk that are a computer and have its power button.
export type Computer = "tower" | "laptop";
export type MouseButton = "left" | "right";
export type GameStatus = "idle" | "playing" | "over";
export type SoundName =
    | "key" | "click" | "beep" | "chime" | "shutdown" | "error" | "score" | "gameover" | "fanfare";

export interface Point {
    x: number;
    y: number;
}

export interface Volume {
    left: number;
    right: number;
}

export interface MonitorState {
    id: number;
    size: MonitorSize;
    on: boolean;
    mount: MonitorMount;
    // Turned upright: its picture is as wide as it used to be high.
    rotated: boolean;
    app: AppId | null;
    // Where its picture stands on the desk relative to the other screens.
    x: number;
    y: number;
}

interface GameState {
    status: GameStatus;
    score: number;
    best: number;
    timeLeft: number;
}

export interface BugHuntState extends GameState {
    // Position of the bug in the field, each from 0 to 1.
    bug: Point;
}

export interface TypeRushState extends GameState {
    word: string;
    typed: string;
}

export interface DeskState {
    power: Power;
    powerPresses: number[];
    seed: number;
    mousePosition: Point;
    click: { id: number };
    // Each screen runs its own app. The laptop's screen is one of them (id 0).
    monitors: MonitorState[];
    nextMonitorId: number;
    desk: DeskType;
    deskColor: DeskColor;
    deskSize: DeskSize;
    keyboard: KeyboardSetup;
    // Which of the other items are on the desk.
    items: Record<ItemKey, boolean>;
    // How far each item has been dragged from its place, by item id.
    offsets: Record<string, Point>;
    screensaver: boolean;
    wallpaper: number;
    editorText: string;
    keyHistory: string[];
    partyMode: boolean;
    barrelRolls: number;
    bugHunt: BugHuntState;
    typeRush: TypeRushState;
    sound: { id: number; name: SoundName | null };
    volume: Volume;
    lampOn: boolean;
    coffee: number;
    caffeine: number;
    // The mug was knocked over: there is coffee on the desk and in the keyboard.
    spill: boolean;
    inspector: InspectorSettings;
}

// The part of the state that describes how the desk is put together. It is
// what a share link carries.
export interface Setup {
    desk: DeskType;
    deskColor: DeskColor;
    deskSize: DeskSize;
    keyboard: KeyboardSetup;
    items: Record<ItemKey, boolean>;
    monitors: { size: MonitorSize; on: boolean; mount: MonitorMount; rotated: boolean; offset: Point }[];
    offsets: Record<ItemKey, Point>;
    lampOn: boolean;
    wallpaper: number;
    volume: Volume;
}

export interface Cursor {
    monitorId: number;
    x: number;
    y: number;
}
