import type { ConnectionStyle, DeskColor, DeskSize, DeskType, ItemKey } from "../types";

export const DESK_NORMAL = "normal" as const;
export const DESK_STANDING = "standing" as const;
export const DESK_TYPES: DeskType[] = [DESK_NORMAL, DESK_STANDING];

// The order of the colours and of the sizes is part of the share link format: only ever add to the end.
export interface DeskPalette {
    id: DeskColor;
    label: string;
    // The desk top, its far end, its front edge, and the sides and drawers of a normal desk.
    top: string;
    back: string;
    edge: string;
    side: string;
}

export const DESK_COLORS: DeskPalette[] = [
    { id: "oak", label: "Oak", top: "#b07a45", back: "#a8733f", edge: "#6f4722", side: "#8a5a2e" },
    { id: "walnut", label: "Walnut", top: "#6e4a30", back: "#664329", edge: "#3d2616", side: "#52341f" },
    { id: "bamboo", label: "Bamboo", top: "#dcbb80", back: "#d3b074", edge: "#a98650", side: "#bf9d62" },
    { id: "white", label: "White", top: "#ecebe6", back: "#e0ded7", edge: "#b4b2a9", side: "#cfcdc5" },
    { id: "black", label: "Black", top: "#34363c", back: "#2d2f34", edge: "#17181b", side: "#232428" },
    { id: "blush", label: "Blush", top: "#f0b7c4", back: "#e7aab8", edge: "#bd7d8d", side: "#d596a5" },
];

// How wide the desk top is: what it is sold as, and what that is on the page.
export const DESK_SIZES: { id: DeskSize; label: string; width: number }[] = [
    { id: "small", label: "120 cm", width: 880 },
    { id: "medium", label: "160 cm", width: 1180 },
    { id: "large", label: "200 cm", width: 1480 },
];

export const DEFAULT_DESK_COLOR: DeskColor = "oak";
export const DEFAULT_DESK_SIZE: DeskSize = "medium";

export const getDeskPalette = (color: DeskColor) => DESK_COLORS.find(palette => palette.id === color) ?? DESK_COLORS[0];
export const getDeskWidth = (size: DeskSize) => (DESK_SIZES.find(option => option.id === size) ?? DESK_SIZES[1]).width;

// Everything on the desk that can be added or removed, besides the screens.
// The order is part of the share link format: only ever add to the end.
// "initially" says whether a new desk has the item; "needs" names an item it
// only makes sense with; "decor" marks what is only there to look nice.
export const ITEMS: { key: ItemKey; label: string; initially?: false; needs?: ItemKey; decor?: true }[] = [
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
    { key: "plant", label: "Plant", initially: false, decor: true },
    { key: "cactus", label: "Cactus", initially: false, decor: true },
    { key: "books", label: "Books", initially: false, decor: true },
    { key: "frame", label: "Photo frame", initially: false, decor: true },
];

export const ITEM_KEYS: ItemKey[] = ITEMS.map(item => item.key);

// Builds a record with one value for every item.
export function mapItems<T>(valueOf: (key: ItemKey, index: number) => T): Record<ItemKey, T> {
    return Object.fromEntries(ITEM_KEYS.map((key, index) => [key, valueOf(key, index)])) as Record<ItemKey, T>;
}

// What is on a new desk, and what a link or saved desk that does not mention an item gets.
export const DEFAULT_ITEMS = mapItems((_key, index) => ITEMS[index].initially !== false);

export const isItemKey = (key: unknown): key is ItemKey => ITEM_KEYS.includes(key as ItemKey);

export const CONNECTION_STYLES: { id: ConnectionStyle; label: string }[] = [
    { id: "off", label: "Off" },
    { id: "cables", label: "Cables" },
    { id: "wireless", label: "Wireless" },
];

// The sticky note with the first steps is not an item of the shop, but it can be moved like one.
export const NOTE_ITEM_ID = "note";

export const monitorItemId = (monitorId: number) => `monitor-${monitorId}`;
