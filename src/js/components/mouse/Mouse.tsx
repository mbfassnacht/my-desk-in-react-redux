import { useContext, useRef } from "react";
import type { PointerEvent } from "react";
import Draggable from "react-draggable";
import styled from "styled-components";
import { moveMouse, mouseClick } from "../../actions/index";
import { getPadTravel } from "../../constants/monitors";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { MouseButton } from "../../types";
import { DeskScaleContext } from "../desk/scale";
import { castShadow, dimmedInTheDark } from "../theme";

// The mouse itself, which the pad has to fit on top of its travel.
const MOUSE_WIDTH = 30;
const MOUSE_HEIGHT = 50;
const DRAG_TOLERANCE = 3;

// A cloth mouse pad. Its size is set inline: it grows with the number of screens.
const Pad = styled.div`
    /* Makes the pad the mouse's offset parent, which its drag bounds rely on. */
    position: relative;
    margin: 20px;
    border-radius: 12px;
    background-color: #2f3742;
    background-image: radial-gradient(circle at 25% 15%, rgba(255, 255, 255, 0.12) 0%, transparent 60%);
    box-shadow: 0 3px 0 #1b2027, ${castShadow(0.4, 6, 6, 0.4)};
    /* Stitched edge */
    outline: 1px dashed rgba(255, 255, 255, 0.3);
    outline-offset: -6px;
    ${dimmedInTheDark(0.5)}
    /* After the line above, which only knows about the filter. */
    transition: width 0.3s, height 0.3s, filter 0.4s;

    &::before {
        content: '⚛';
        position: absolute;
        top: 50%;
        left: 0;
        width: 100%;
        margin-top: -75px;
        line-height: 150px;
        text-align: center;
        font-size: 96px;
        color: rgba(255, 255, 255, 0.07);
        pointer-events: none;
    }
`;

const Body = styled.div`
    position: relative;
    display: flex;
    box-sizing: border-box;
    width: ${MOUSE_WIDTH}px;
    height: ${MOUSE_HEIGHT}px;
    border-radius: 15px 15px 17px 17px;
    background-color: #e9ebef;
    background-image: linear-gradient(90deg, #c9ccd3, #ffffff 45%, #babdc5);
    box-shadow: ${castShadow(0.6, 5, 6, 0.5)}, inset 0 -4px 5px rgba(0, 0, 0, 0.18);
    overflow: hidden;
    cursor: grab;
    touch-action: none;

    &:active {
        cursor: grabbing;
    }

    /* Scroll wheel */
    &::after {
        content: '';
        position: absolute;
        top: 5px;
        left: 13px;
        width: 4px;
        height: 10px;
        border-radius: 2px;
        background-color: #4a4d55;
        pointer-events: none;
    }
`;

const Button = styled.div<{ $side: MouseButton }>`
    box-sizing: border-box;
    width: 50%;
    height: 20px;
    border-bottom: 1px solid #9a9da4;
    border-right: ${({ $side }) => ($side === "left" ? "1px solid #9a9da4" : 0)};
    cursor: pointer;

    &:hover {
        background-color: rgba(0, 0, 0, 0.06);
    }

    &:active {
        background-color: rgba(0, 0, 0, 0.28);
    }
`;

export default function Mouse() {
    const position = useAppSelector(state => state.mousePosition);
    const monitorCount = useAppSelector(state => state.monitors.length);
    const dispatch = useAppDispatch();
    const nodeRef = useRef<HTMLDivElement>(null);
    const pressedAt = useRef(position);
    const scale = useContext(DeskScaleContext);
    // The pad grows with every screen, so the mouse can reach all of them.
    const travel = getPadTravel(monitorCount);

    // Releasing a button after dragging the mouse around is a move, not a click.
    // This listens for the pointer being lifted and not for a click: on a
    // touch screen, dragging support suppresses the click a tap would become.
    const click = (button: MouseButton, event: PointerEvent<HTMLDivElement>) => {
        if (event.button !== 0) {
            return;
        }
        const moved = Math.abs(position.x - pressedAt.current.x) + Math.abs(position.y - pressedAt.current.y);
        if (moved <= DRAG_TOLERANCE) {
            dispatch(mouseClick(button));
        }
    };

    return (
        <Pad data-mouse-pad style={{ width: travel.x + MOUSE_WIDTH, height: travel.y + MOUSE_HEIGHT }}>
            <Draggable
                nodeRef={nodeRef}
                scale={scale}
                bounds="parent"
                position={position}
                onStart={() => { pressedAt.current = position; }}
                onDrag={(_event, next) => { dispatch(moveMouse({ x: next.x, y: next.y })); }}
            >
                <Body ref={nodeRef} data-mouse data-node="mouse">
                    <Button $side="left" title="Left click" data-mouse-button="left" onPointerUp={event => click("left", event)} />
                    <Button $side="right" title="Right click" data-mouse-button="right" onPointerUp={event => click("right", event)} />
                </Body>
            </Draggable>
        </Pad>
    );
}
