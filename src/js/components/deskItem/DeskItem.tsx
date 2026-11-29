import { useContext, useRef, useState } from "react";
import type { ReactNode } from "react";
import Draggable from "react-draggable";
import styled from "styled-components";
import { moveItem } from "../../actions/index";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Point } from "../../types";
import { DeskScaleContext } from "../desk/scale";

const NOT_MOVED: Point = { x: 0, y: 0 };
const HANDLE_CLASS = "desk-item-handle";

// Shared by all items: whatever was picked up last lies on top of the rest.
let topLayer = 1;

const Item = styled.div`
    position: relative;
`;

const Handle = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    z-index: 4;
    padding: 0 5px;
    font-size: 13px;
    line-height: 18px;
    color: #ffffff;
    background-color: rgba(20, 24, 30, 0.85);
    border-radius: 9px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
    cursor: move;
    opacity: 0.12;
    transition: opacity 0.2s;
    user-select: none;
    /* Dragging the grip with a finger must not scroll the page. */
    touch-action: none;

    /* Nothing can hover on a touch screen, so the grips stay visible and are easier to hit. */
    @media (hover: none) {
        padding: 4px 9px;
        opacity: 0.5;
    }

    ${Item}:hover > & {
        opacity: 1;
    }
`;

interface DeskItemProps {
    itemId: string;
    children: ReactNode;
    // Called when the item is dragged around too fast for something fragile.
    onShake?: () => void;
}

// Dragging faster than this, in pixels per second, for two moves in a row, is a shake.
const SHAKE_SPEED = 1400;
// A pause longer than this between two moves starts the measuring again.
const MAX_SAMPLE_MS = 120;

// Wraps a device so it can be rearranged on the desk by its grip. How far it
// has been dragged lives in the store, so an arrangement can be shared.
export default function DeskItem({ itemId, children, onShake }: DeskItemProps) {
    const lastMove = useRef<{ x: number; y: number; at: number; fast: boolean } | null>(null);

    // Positions are in the desk's own pixels, so this works the same on a scaled down desk.
    const watchSpeed = (x: number, y: number) => {
        const at = performance.now();
        const last = lastMove.current;
        const elapsed = last ? at - last.at : 0;
        const fast = last !== null && elapsed > 0 && elapsed < MAX_SAMPLE_MS
            && (Math.hypot(x - last.x, y - last.y) / elapsed) * 1000 > SHAKE_SPEED;
        if (fast && last?.fast) {
            onShake?.();
        }
        lastMove.current = { x, y, at, fast };
    };

    const startDrag = () => {
        lastMove.current = null;
        bringToFront();
    };
    const offset = useAppSelector(state => state.offsets[itemId]) ?? NOT_MOVED;
    const dispatch = useAppDispatch();
    const nodeRef = useRef<HTMLDivElement>(null);
    const [layer, setLayer] = useState(1);
    // A scaled down desk needs a finger's movement scaled up to follow it.
    const scale = useContext(DeskScaleContext);

    const bringToFront = () => {
        topLayer += 1;
        setLayer(topLayer);
    };

    return (
        <Draggable
            nodeRef={nodeRef}
            scale={scale}
            handle={`.${HANDLE_CLASS}`}
            position={offset}
            onStart={startDrag}
            onDrag={(_event, position) => {
                if (onShake) {
                    watchSpeed(position.x, position.y);
                }
                dispatch(moveItem(itemId, { x: Math.round(position.x), y: Math.round(position.y) }));
            }}
        >
            <Item ref={nodeRef} style={{ zIndex: layer }}>
                {/* Draggable finds its handle by class name. */}
                <Handle className={HANDLE_CLASS} data-picture="hide" title="Drag to rearrange">⠿</Handle>
                {children}
            </Item>
        </Draggable>
    );
}
