import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import { shallowEqual, useStore } from "react-redux";
import { mouseClick, moveMouse } from "../../actions/index";
import styled, { css, keyframes } from "styled-components";
import { POWER_OFF, POWER_ON } from "../../constants/power";
import { JITTER_SIPS } from "../../constants/apps";
import { displayNode } from "../../inspector/inspect";
import { getShownScale } from "../desk/scale";
import { getCursor, getMousePositionFor } from "../../selectors/monitors";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { DeskState } from "../../types";
import Screen from "../screen/Screen";
import cursorIcon from "../../../svg/cursor.svg";

// Added to whatever the on-screen cursor points at.
const HOVER_CLASS = "is-hovered";

type Variant = "monitor" | "laptop";

const noSignal = keyframes`
    50% { color: #4d5c99; }
`;

const jitter = keyframes`
    0%, 100% { transform: translate(0, 0); }
    25% { transform: translate(3px, -2px); }
    50% { transform: translate(-2px, 3px); }
    75% { transform: translate(2px, 2px); }
`;

const BEZELS: Record<Variant, ReturnType<typeof css>> = {
    monitor: css`
        border: 10px solid #18181b;
        border-bottom-width: 6px;
        border-radius: 12px 12px 0 0;
    `,
    laptop: css`
        border: 8px solid #18181b;
        border-radius: 10px 10px 2px 2px;
    `,
};

// The size of the picture is set inline.
const Frame = styled.div<{ $variant: Variant; $glowing: boolean }>`
    position: relative;
    ${({ $variant }) => BEZELS[$variant]}
    overflow: hidden;
    background-color: #08080a;
    color: #00ff00;
    font-size: 12px;
    font-family: Menlo, Consolas, monospace;
    user-select: none;
    box-shadow: 0 0 0 1px #33333a${({ theme, $glowing }) => (theme.dark && $glowing ? ", 0 0 50px 8px rgba(140, 180, 255, 0.4)" : "")};

    /* Glass reflection over whatever the screen shows. */
    &::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
        background-image: linear-gradient(115deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.05) 30%, transparent 30.2%);
    }
`;

// The screen is only reachable with the desk mouse, never the real one. A
// switched off screen hides the picture, but the computer keeps running.
const Picture = styled.div<{ $visible: boolean }>`
    position: absolute;
    inset: 0;
    /* Lets what is on the screen size itself to the screen (cqw units), whatever its size or rotation. */
    container-type: inline-size;
    pointer-events: none;
    opacity: ${({ $visible }) => ($visible ? 1 : 0)};
`;

const NoSignal = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background-color: #05070f;
    color: #9fb4ff;
    letter-spacing: 1px;
    animation: ${noSignal} 2.4s ease-in-out infinite;
`;

const CursorSpot = styled.div<{ $visible: boolean }>`
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    width: 24px;
    height: 24px;
    pointer-events: none;
    opacity: ${({ $visible }) => ($visible ? 1 : 0)};
`;

// Three sips of coffee and the hand starts to shake.
const CursorImage = styled.img<{ $jittery: boolean }>`
    display: block;
    /* The tip of the arrow sits 4px into the image. */
    margin-left: -4px;
    filter: drop-shadow(0 0 1px #ffffff) drop-shadow(1px 2px 1px rgba(0, 0, 0, 0.4));
    animation: ${({ $jittery }) => ($jittery ? css`${jitter} 0.18s linear infinite` : "none")};
`;

// Finds the topmost clickable element on a screen under a point of its picture.
function findTarget(frame: HTMLElement, x: number, y: number) {
    const frameRect = frame.getBoundingClientRect();
    // x and y are in the picture's own pixels; on a small screen the desk is shown scaled down.
    const scale = getShownScale(frame);
    const pageX = frameRect.left + (frame.clientLeft + x) * scale;
    const pageY = frameRect.top + (frame.clientTop + y) * scale;
    let target: HTMLElement | null = null;

    frame.querySelectorAll<HTMLElement>("[data-clickable]").forEach(candidate => {
        const rect = candidate.getBoundingClientRect();
        if (pageX >= rect.left && pageX <= rect.right && pageY >= rect.top && pageY <= rect.bottom) {
            target = candidate;
        }
    });

    return target as HTMLElement | null;
}

interface DisplayProps {
    // The id of the screen in the store.
    id: number;
    width: number;
    height: number;
    on: boolean;
    variant: Variant;
    // Called when a switched off screen is touched, to switch it on.
    onWake?: () => void;
}

// A finger may move this far, in shown pixels, and still count as a tap.
const TAP_TOLERANCE = 10;

// The glass of a monitor or of the laptop: it shows what the computer sends to
// this screen, draws the cursor when it is here, and turns clicks of the desk
// mouse into clicks on what the cursor points at.
export default function Display({ id, width, height, on, variant, onWake }: DisplayProps) {
    const dispatch = useAppDispatch();
    const store = useStore<DeskState>();
    const touchedAt = useRef<{ x: number; y: number } | null>(null);
    const power = useAppSelector(state => state.power);
    const cursor = useAppSelector(getCursor, shallowEqual);
    const clickId = useAppSelector(state => state.click.id);
    const jittery = useAppSelector(state => state.caffeine >= JITTER_SIPS);
    const frame = useRef<HTMLDivElement>(null);
    const hovered = useRef<HTMLElement | null>(null);
    const handledClick = useRef(clickId);

    const hasSignal = power !== POWER_OFF;
    const hasCursor = power === POWER_ON && cursor?.monitorId === id;
    const cursorX = hasCursor ? cursor.x : 0;
    const cursorY = hasCursor ? cursor.y : 0;

    // Runs after every render, because anything on the screen may have moved
    // under the cursor. Marks what the on-screen cursor points at, and turns a
    // click on the desk mouse into a real click on it.
    useEffect(() => {
        const target = hasCursor && frame.current ? findTarget(frame.current, cursorX, cursorY) : null;

        if (target !== hovered.current) {
            hovered.current?.classList.remove(HOVER_CLASS);
            target?.classList.add(HOVER_CLASS);
            hovered.current = target;
        }

        if (handledClick.current !== clickId) {
            handledClick.current = clickId;
            target?.click();
        }
    });

    // With a mouse, the screens can only be reached through the desk mouse.
    // With a finger they are touch screens: on a phone the desk mouse is far
    // too small to steer. A tap puts the desk mouse where it has to be for the
    // cursor to be under the finger, and clicks it, so Redux sees the same
    // actions as always.
    const startTouch = (event: PointerEvent<HTMLDivElement>) => {
        touchedAt.current = event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
    };

    const endTouch = (event: PointerEvent<HTMLDivElement>) => {
        const start = touchedAt.current;
        touchedAt.current = null;
        if (!start || !frame.current) {
            return;
        }
        if (Math.abs(event.clientX - start.x) + Math.abs(event.clientY - start.y) > TAP_TOLERANCE) {
            return;
        }
        if (!on) {
            onWake?.();
            return;
        }
        const rect = frame.current.getBoundingClientRect();
        const scale = getShownScale(frame.current);
        const position = getMousePositionFor(store.getState(), id, {
            x: (event.clientX - rect.left) / scale - frame.current.clientLeft,
            y: (event.clientY - rect.top) / scale - frame.current.clientTop,
        });
        if (position && power === POWER_ON) {
            dispatch(moveMouse(position));
            dispatch(mouseClick("left"));
        }
    };

    return (
        <Frame
            ref={frame}
            $variant={variant}
            onPointerDown={startTouch}
            onPointerUp={endTouch}
            $glowing={on && hasSignal}
            data-monitor-id={id}
            data-node={displayNode(id)}
            data-on={on}
            style={{ width, height }}
        >
            {on && !hasSignal && <NoSignal>No input connection</NoSignal>}
            <Picture $visible={on} data-picture-area>
                <Screen monitorId={id} focused={hasCursor} />
            </Picture>
            {hasCursor && (
                <CursorSpot $visible={on} data-cursor style={{ transform: `translate(${cursorX}px, ${cursorY}px)` }}>
                    <CursorImage $jittery={jittery} data-jittery={jittery} src={cursorIcon} alt="" />
                </CursorSpot>
            )}
        </Frame>
    );
}
