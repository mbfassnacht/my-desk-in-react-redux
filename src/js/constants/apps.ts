import type { AppId } from "../types";

export const APP_NOTES = "notes" as const;
export const APP_BUG_HUNT = "bugHunt" as const;
export const APP_TYPE_RUSH = "typeRush" as const;
export const APP_CAMERA = "camera" as const;

export const APPS: { id: AppId; title: string; icon: string }[] = [
    { id: APP_NOTES, title: "Notes", icon: "📝" },
    { id: APP_BUG_HUNT, title: "Bug Hunt", icon: "🐞" },
    { id: APP_TYPE_RUSH, title: "Type Rush", icon: "⌨️" },
    { id: APP_CAMERA, title: "Camera", icon: "📷" },
];

export const WALLPAPER_COUNT = 4;
export const GAME_SECONDS = 30;
export const MAX_VOLUME = 3;
export const MUG_SIPS = 3;
export const JITTER_SIPS = 3;

export const WORDS = [
    "REACT", "REDUX", "STORE", "ACTION", "REDUCER", "STATE", "PROPS", "RENDER",
    "DISPATCH", "CONNECT", "MOUSE", "KEYBOARD", "MONITOR", "TOWER", "SPEAKER",
    "CAMERA", "DESK", "COFFEE", "LAMP", "PIXEL", "CURSOR", "BUTTON", "SCREEN",
    "HOOK", "MOUNT", "UPDATE", "EVENT", "CLICK", "DRAG", "DROP", "BUNDLE",
    "DEBUG", "COMMIT", "MERGE", "BRANCH", "DEPLOY",
];
