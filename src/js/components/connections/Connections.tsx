import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { useStore } from "react-redux";
import styled, { keyframes } from "styled-components";
import { onAction } from "../../inspector/log";
import { useAppSelector } from "../../store/hooks";
import type { ConnectionStyle, DeskState, Point } from "../../types";
import { getShownScale } from "../desk/scale";
import { reduxColor } from "../theme";
import type { ReduxTone } from "../theme";

// The id of the store's box on the wall, next to the device ids.
export const STORE_NODE = "store";

const TRAVEL_MS = 450;
// A dragged mouse dispatches on every move: show at most this many trips per device.
const MIN_GAP_MS = 220;
const MAX_MARKS = 40;

interface Layout {
    width: number;
    height: number;
    // Where each cable ends, by node id, relative to the desk.
    anchors: Record<string, Point>;
}

interface Mark {
    id: number;
    kind: "travel" | "flash";
    // An action on its way to the store, or new state on its way out.
    tone: ReduxTone;
    // For "travel": from and to. For "flash": at.
    from: string;
    to: string;
    delay: number;
}

const travel = keyframes`
    from { offset-distance: 0%; opacity: 1; }
    to { offset-distance: 100%; opacity: 1; }
`;

const flash = keyframes`
    from { transform: scale(0.4); opacity: 0.9; }
    to { transform: scale(2.4); opacity: 0; }
`;

// Covers the whole desk and lets every click through. Cables are drawn on the
// wall and the desk top, behind everything that stands on the desk (the items
// start at layer 1). The moving dots are in front of it all, so an action can
// be followed anywhere. Wireless has no lines: there, only the dots show.
const BEHIND_ITEMS = 0;
const IN_FRONT = 100000;
// A cable disappears a little way behind the device it plugs into.
const CABLE_TUCK = 10;

const Overlay = styled.div<{ $layer: number }>`
    position: absolute;
    inset: 0;
    z-index: ${({ $layer }) => $layer};
    pointer-events: none;
    overflow: hidden;
`;

const Lines = styled.svg`
    position: absolute;
    top: 0;
    left: 0;
`;

const Cable = styled.path`
    fill: none;
    stroke: #1c1c20;
    stroke-width: 3;
    stroke-linecap: round;
    opacity: 0.7;
`;

// A dot that runs along a cable, or straight through the air. Invisible until its turn comes.
const Dot = styled.div<{ $tone: ReduxTone }>`
    position: absolute;
    top: 0;
    left: 0;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border-radius: 50%;
    background-color: ${({ $tone }) => reduxColor($tone)};
    box-shadow: 0 0 10px 3px ${({ $tone }) => reduxColor($tone)};
    opacity: 0;
    animation: ${travel} ${TRAVEL_MS}ms ease-in-out;
`;

// A ring where something arrives.
const Ring = styled.div<{ $tone: ReduxTone }>`
    position: absolute;
    width: 28px;
    height: 28px;
    margin: -14px 0 0 -14px;
    border-radius: 50%;
    border: 3px solid ${({ $tone }) => reduxColor($tone)};
    box-shadow: 0 0 12px ${({ $tone }) => reduxColor($tone)};
    opacity: 0;
    animation: ${flash} 500ms ease-out;
`;

// A cable hangs from the store and bends into the device; a signal goes straight.
function linePath(style: ConnectionStyle, from: Point, to: Point) {
    if (style === "wireless") {
        return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
    }
    const drop = to.y - from.y;
    return `M ${from.x} ${from.y} C ${from.x} ${from.y + drop * 0.6}, ${to.x} ${from.y + drop * 0.4}, ${to.x} ${to.y}`;
}

function measure(desk: HTMLElement): Layout {
    const deskRect = desk.getBoundingClientRect();
    // On a small screen the desk is shown scaled down; this is drawn inside it, at full size.
    const scale = getShownScale(desk);
    const anchors: Record<string, Point> = {};
    desk.querySelectorAll<HTMLElement>("[data-node]").forEach(element => {
        const rect = element.getBoundingClientRect();
        const isStore = element.dataset.node === STORE_NODE;
        // Cables leave the store at its bottom and enter a device at its top.
        anchors[element.dataset.node ?? ""] = {
            x: Math.round((rect.left + rect.width / 2 - deskRect.left) / scale),
            y: Math.round(((isStore ? rect.bottom : rect.top) - deskRect.top) / scale),
        };
    });
    return { width: desk.offsetWidth, height: desk.offsetHeight, anchors };
}

const sameLayout = (a: Layout, b: Layout) => JSON.stringify(a) === JSON.stringify(b);

let nextMarkId = 1;

// Shows how every device is connected to the Redux store (as cables, or
// wirelessly with nothing to draw), and each dispatched action as it happens: a purple dot runs from the device that
// dispatched it to the store, then blue dots run from the store to every
// device that re-renders because the state it reads has changed.
export default function Connections({ desk }: { desk: RefObject<HTMLElement | null> }) {
    const style = useAppSelector(state => state.inspector.connections);
    const store = useStore<DeskState>();
    const [layout, setLayout] = useState<Layout>({ width: 0, height: 0, anchors: {} });
    const [marks, setMarks] = useState<Mark[]>([]);
    const lastTrip = useRef<Record<string, number>>({});
    const visible = style !== "off";

    // Devices move (dragging, the mouse on its pad, a desk that changes), so
    // the ends of the cables are measured again after anything happens.
    useEffect(() => {
        if (!visible) {
            return;
        }
        let frame = 0;
        const update = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                // A desk doing a barrel roll is rotated, which would give nonsense positions.
                if (desk.current && desk.current.dataset.rolling !== "true") {
                    const measured = measure(desk.current);
                    setLayout(current => (sameLayout(current, measured) ? current : measured));
                }
            });
        };

        update();
        const unsubscribe = store.subscribe(update);
        window.addEventListener("resize", update);
        // Catches what moves without an action: a transition that is still running.
        const timer = setInterval(update, 400);
        return () => {
            cancelAnimationFrame(frame);
            unsubscribe();
            window.removeEventListener("resize", update);
            clearInterval(timer);
        };
    }, [visible, desk, store]);

    useEffect(() => {
        if (!visible) {
            setMarks([]);
            return;
        }
        return onAction(entry => {
            const now = Date.now();
            if (now - (lastTrip.current[entry.source] ?? 0) < MIN_GAP_MS) {
                return;
            }
            lastTrip.current[entry.source] = now;

            setMarks(current => {
                // Sources without a cable (the menu, the timers) start at the store.
                const hasCable = entry.source in layout.anchors;
                const arrival = hasCable ? TRAVEL_MS : 0;
                const mark = (kind: Mark["kind"], tone: ReduxTone, from: string, to: string, delay: number): Mark => (
                    { id: nextMarkId++, kind, tone, from, to, delay }
                );
                const added = [
                    ...(hasCable ? [mark("travel", "action", entry.source, STORE_NODE, 0)] : []),
                    mark("flash", "action", STORE_NODE, STORE_NODE, arrival),
                    ...entry.receivers.flatMap(receiver => [
                        mark("travel", "state", STORE_NODE, receiver, arrival),
                        mark("flash", "state", receiver, receiver, arrival + TRAVEL_MS),
                    ]),
                ];
                return current.concat(added).slice(-MAX_MARKS);
            });
        });
    }, [visible, layout.anchors]);

    const hub = layout.anchors[STORE_NODE];
    if (!visible || !hub) {
        return null;
    }

    const devices = Object.keys(layout.anchors).filter(node => node !== STORE_NODE);
    const remove = (id: number) => setMarks(current => current.filter(mark => mark.id !== id));

    return (
        <>
            {style === "cables" && (
                <Overlay $layer={BEHIND_ITEMS} data-cables>
                    <Lines width={layout.width} height={layout.height}>
                        {devices.map(node => {
                            const end = { x: layout.anchors[node].x, y: layout.anchors[node].y + CABLE_TUCK };
                            return <Cable key={node} data-connection={node} d={linePath(style, hub, end)} />;
                        })}
                    </Lines>
                </Overlay>
            )}
            <Overlay $layer={IN_FRONT} data-connections={style}>
                {marks.map(mark => {
                    const from = layout.anchors[mark.from];
                    const to = layout.anchors[mark.to];
                    if (!from || !to) {
                        return null;
                    }
                    if (mark.kind === "flash") {
                        return (
                            <Ring
                                key={mark.id}
                                $tone={mark.tone}
                                data-picture="hide"
                                data-flash={mark.to}
                                style={{ left: to.x, top: to.y, animationDelay: `${mark.delay}ms` }}
                                onAnimationEnd={() => remove(mark.id)}
                            />
                        );
                    }
                    // The line is drawn from the store to the device; an action runs it backwards.
                    const reversed = mark.to === STORE_NODE;
                    const path = reversed ? linePath(style, to, from) : linePath(style, from, to);
                    return (
                        <Dot
                            key={mark.id}
                            $tone={mark.tone}
                            data-picture="hide"
                            data-travel={`${mark.from}>${mark.to}`}
                            style={{
                                offsetPath: `path("${path}")`,
                                animationDelay: `${mark.delay}ms`,
                                animationDirection: reversed ? "reverse" : "normal",
                            }}
                            onAnimationEnd={() => remove(mark.id)}
                        />
                    );
                })}
            </Overlay>
        </>
    );
}
