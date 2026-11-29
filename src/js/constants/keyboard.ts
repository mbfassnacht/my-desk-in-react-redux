import { KEY_DELETE, KEY_DOWN, KEY_LEFT, KEY_RETURN, KEY_RIGHT, KEY_SPACE, KEY_UP } from "./keys";
import type { KeyboardLanguage, KeyboardSetup, KeyboardType } from "../types";

export type KeyAccent = "delete" | "return" | "space" | "arrow";

export interface KeyDefinition {
    value: string;
    label?: string;
    width?: number;
    accent?: KeyAccent;
}

// The order of both lists is part of the share link format: only ever add to the end.
export const KEYBOARD_TYPES: { id: KeyboardType; label: string }[] = [
    { id: "mechanical", label: "Mechanical" },
    { id: "slim", label: "Slim" },
    { id: "retro", label: "Retro" },
];

interface Layout {
    id: KeyboardLanguage;
    label: string;
    // The four rows of character keys, top to bottom.
    rows: [string, string, string, string];
    // What is printed on delete, return and space.
    names: [string, string, string];
}

const LAYOUTS: Layout[] = [
    { id: "en", label: "English (QWERTY)", rows: ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM,./"], names: ["delete", "return", "space"] },
    { id: "de", label: "Deutsch (QWERTZ)", rows: ["1234567890ß", "QWERTZUIOPÜ", "ASDFGHJKLÖÄ", "YXCVBNM,.-"], names: ["löschen", "eingabe", "leertaste"] },
    { id: "fr", label: "Français (AZERTY)", rows: ["1234567890", "AZERTYUIOP", "QSDFGHJKLM", "WXCVBN,;:!"], names: ["suppr", "entrée", "espace"] },
    { id: "es", label: "Español (QWERTY)", rows: ["1234567890", "QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM,.-"], names: ["borrar", "intro", "espacio"] },
];

export const KEYBOARD_LANGUAGES = LAYOUTS.map(({ id, label }) => ({ id, label }));

export const DEFAULT_KEYBOARD: KeyboardSetup = { type: "mechanical", language: "en" };

const characters = (row: string): KeyDefinition[] => Array.from(row).map(value => ({ value }));

// All keys of a keyboard in the given language, row by row.
export function getKeyRows(language: KeyboardLanguage): KeyDefinition[][] {
    const layout = LAYOUTS.find(candidate => candidate.id === language) ?? LAYOUTS[0];
    const [deleteName, returnName, spaceName] = layout.names;
    return [
        [...characters(layout.rows[0]), { value: KEY_DELETE, label: deleteName, width: 50, accent: "delete" }],
        characters(layout.rows[1]),
        [...characters(layout.rows[2]), { value: KEY_RETURN, label: returnName, width: 50, accent: "return" }],
        characters(layout.rows[3]),
        [
            { value: KEY_SPACE, label: spaceName, width: 150, accent: "space" },
            { value: KEY_LEFT, label: "←", accent: "arrow" },
            { value: KEY_UP, label: "↑", accent: "arrow" },
            { value: KEY_DOWN, label: "↓", accent: "arrow" },
            { value: KEY_RIGHT, label: "→", accent: "arrow" },
        ],
    ];
}

export const isKeyboardType = (value: unknown): value is KeyboardType => (
    KEYBOARD_TYPES.some(type => type.id === value)
);

export const isKeyboardLanguage = (value: unknown): value is KeyboardLanguage => (
    LAYOUTS.some(layout => layout.id === value)
);
