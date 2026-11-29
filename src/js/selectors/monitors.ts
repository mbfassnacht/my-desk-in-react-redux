import { getPadTravel, getPictureSize } from "../constants/monitors";
import type { AppId, Cursor, DeskState, MonitorState, Point } from "../types";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

// The box around all screens, as they stand on the desk.
export function getDesktopSize(monitors: MonitorState[]) {
    return monitors.reduce((box, monitor) => {
        const size = getPictureSize(monitor);
        return {
            width: Math.max(box.width, monitor.x + size.width),
            height: Math.max(box.height, monitor.y + size.height),
        };
    }, { width: 0, height: 0 });
}

// Maps the mouse on its pad to a point on one of the screens. The pad covers
// the box around all screens; a point that falls in a gap between screens
// snaps to the nearest screen, so the cursor is always visible somewhere.
// Returns null when there is no screen at all.
export function getCursor(state: DeskState): Cursor | null {
    const { monitors, mousePosition } = state;
    const travel = getPadTravel(monitors.length);
    const desktop = getDesktopSize(monitors);
    const pointX = clamp(mousePosition.x / travel.x, 0, 1) * (desktop.width - 1);
    const pointY = clamp(mousePosition.y / travel.y, 0, 1) * (desktop.height - 1);
    let nearest: Cursor | null = null;
    let nearestDistance = Infinity;

    monitors.forEach(monitor => {
        const size = getPictureSize(monitor);
        const x = clamp(pointX, monitor.x, monitor.x + size.width - 1);
        const y = clamp(pointY, monitor.y, monitor.y + size.height - 1);
        const distance = (x - pointX) * (x - pointX) + (y - pointY) * (y - pointY);
        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearest = { monitorId: monitor.id, x: Math.round(x - monitor.x), y: Math.round(y - monitor.y) };
        }
    });

    return nearest;
}

// The opposite of getCursor: where the mouse has to be on its pad for the
// cursor to be at a point of a screen's picture. Used when a screen is touched.
export function getMousePositionFor(state: DeskState, monitorId: number, point: Point): Point | null {
    const monitor = state.monitors.find(candidate => candidate.id === monitorId);
    if (!monitor) {
        return null;
    }
    const size = getPictureSize(monitor);
    const travel = getPadTravel(state.monitors.length);
    const desktop = getDesktopSize(state.monitors);
    const onDesktop = {
        x: monitor.x + clamp(point.x, 0, size.width - 1),
        y: monitor.y + clamp(point.y, 0, size.height - 1),
    };
    return {
        x: desktop.width > 1 ? (onDesktop.x / (desktop.width - 1)) * travel.x : 0,
        y: desktop.height > 1 ? (onDesktop.y / (desktop.height - 1)) * travel.y : 0,
    };
}

// The room is dark when there is a lamp and it is switched off.
export function isRoomDark(state: DeskState) {
    return state.items.lamp && !state.lampOn;
}

// The setup works as long as there is a tower or a laptop.
export function hasComputer(items: DeskState["items"]) {
    return items.tower || items.laptop;
}

export function hasApp(state: DeskState, app: AppId) {
    return state.monitors.some(monitor => monitor.app === app);
}
