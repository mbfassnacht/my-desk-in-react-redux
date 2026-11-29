import type { MonitorSize, Point } from "../types";

import type { MonitorState } from "../types";

export const MAX_MONITORS = 3;
// The laptop's screen is kept with the monitors under this id; monitors start at 1.
export const LAPTOP_ID = 0;
export const DEFAULT_MONITOR_SIZE: MonitorSize = "medium";
export const MONITOR_SIZE_ORDER: MonitorSize[] = ["small", "medium", "large"];

// Width and height of the picture, in on-screen pixels.
export const MONITOR_SIZES: Record<MonitorSize, { label: string; width: number; height: number }> = {
    small: { label: "S", width: 300, height: 160 },
    medium: { label: "M", width: 380, height: 200 },
    large: { label: "L", width: 460, height: 240 },
    laptop: { label: "", width: 300, height: 180 },
};

// The screens that are monitors, without the laptop's own screen.
export const getExternalMonitors = (monitors: MonitorState[]) => (
    monitors.filter(monitor => monitor.id !== LAPTOP_ID)
);

// Where a new screen is assumed to stand until the desk has measured it.
export const NEW_MONITOR_GAP = 60;

// How far the mouse can travel on its pad. The pad grows with every screen.
export function getPadTravel(monitorCount: number): Point {
    const extraScreens = Math.max(0, monitorCount - 1);
    return {
        x: 190 + 80 * extraScreens,
        y: 100 + 30 * extraScreens,
    };
}
