import { useRef, useState } from "react";
import type { ReactNode } from "react";
import Draggable from "react-draggable";
import styled from "styled-components";
import { moveItem } from "../../actions/index";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Point } from "../../types";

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

    ${Item}:hover > & {
        opacity: 1;
    }
`;

interface DeskItemProps {
    itemId: string;
    children: ReactNode;
}

// Wraps a device so it can be rearranged on the desk by its grip. How far it
// has been dragged lives in the store, so an arrangement can be shared.
export default function DeskItem({ itemId, children }: DeskItemProps) {
    const offset = useAppSelector(state => state.offsets[itemId]) ?? NOT_MOVED;
    const dispatch = useAppDispatch();
    const nodeRef = useRef<HTMLDivElement>(null);
    const [layer, setLayer] = useState(1);

    const bringToFront = () => {
        topLayer += 1;
        setLayer(topLayer);
    };

    return (
        <Draggable
            nodeRef={nodeRef}
            handle={`.${HANDLE_CLASS}`}
            position={offset}
            onStart={bringToFront}
            onDrag={(_event, position) => {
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
