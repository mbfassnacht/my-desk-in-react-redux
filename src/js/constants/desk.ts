import type { DeskType, ItemKey } from "../types";

export const DESK_NORMAL = "normal" as const;
export const DESK_STANDING = "standing" as const;
export const DESK_TYPES: DeskType[] = [DESK_NORMAL, DESK_STANDING];

// Everything on the desk that can be added or removed, besides the screens.
// The order is part of the share link format: only ever add to the end.
// "initially" says whether a new desk has the item; "needs" names an item it only makes sense with.
export const ITEMS: { key: ItemKey; label: string; initially?: false; needs?: ItemKey }[] = [
    { key: "tower", label: "Tower" },
    { key: "keyboard", label: "Keyboard" },
    { key: "mouse", label: "Mouse" },
    { key: "speakerLeft", label: "Left speaker" },
    { key: "speakerRight", label: "Right speaker" },
    { key: "camera", label: "Camera" },
    { key: "lamp", label: "Lamp" },
    { key: "mug", label: "Coffee mug" },
    { key: "laptop", label: "Laptop", initially: false },
    { key: "laptopStand", label: "Laptop stand", initially: false, needs: "laptop" },
];

export const ITEM_KEYS: ItemKey[] = ITEMS.map(item => item.key);

// Builds a record with one value for every item.
export function mapItems<T>(valueOf: (key: ItemKey, index: number) => T): Record<ItemKey, T> {
    return Object.fromEntries(ITEM_KEYS.map((key, index) => [key, valueOf(key, index)])) as Record<ItemKey, T>;
}

// What is on a new desk, and what a link or saved desk that does not mention an item gets.
export const DEFAULT_ITEMS = mapItems((_key, index) => ITEMS[index].initially !== false);

export const isItemKey = (key: unknown): key is ItemKey => ITEM_KEYS.includes(key as ItemKey);

export const monitorItemId = (monitorId: number) => `monitor-${monitorId}`;
