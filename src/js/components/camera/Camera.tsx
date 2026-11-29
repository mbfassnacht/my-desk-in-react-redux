import { useEffect, useRef } from "react";
import styled, { css, keyframes } from "styled-components";
import { POWER_ON } from "../../constants/power";
import { APP_CAMERA } from "../../constants/apps";
import { hasApp } from "../../selectors/monitors";
import { useAppSelector } from "../../store/hooks";
import { dimmedInTheDark } from "../theme";

const PUPIL_REACH = 4;

const blink = keyframes`
    to { visibility: hidden; }
`;

const Root = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    ${dimmedInTheDark(0.6)}
`;

const Body = styled.div`
    position: relative;
    width: 60px;
    height: 30px;
    border-radius: 15px;
    background-color: #1c1c20;
    background-image: linear-gradient(#3a3a41, #121214);
    box-shadow: inset 0 0 0 1px #4a4a52, 0 3px 5px rgba(0, 0, 0, 0.35);
`;

// A googly eye of a lens that follows the visitor's cursor.
const Lens = styled.div`
    position: absolute;
    top: 4px;
    left: 19px;
    box-sizing: border-box;
    width: 22px;
    height: 22px;
    border: 2px solid #0c0c0e;
    border-radius: 50%;
    background-color: #ffffff;
    background-image: radial-gradient(circle at 35% 30%, #ffffff 0%, #ffffff 40%, #cfd2d8 100%);
`;

const Pupil = styled.div`
    position: absolute;
    top: 5px;
    left: 5px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #101014;

    &::after {
        content: '';
        position: absolute;
        top: 1px;
        left: 1px;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background-color: #ffffff;
    }
`;

const Led = styled.div<{ $recording: boolean }>`
    position: absolute;
    top: 12px;
    right: 7px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: #3a3a41;

    ${({ $recording }) => $recording && css`
        background-color: #ff3b30;
        box-shadow: 0 0 6px 1px #ff3b30;
        animation: ${blink} 1s steps(2, start) infinite;
    `}
`;

const Clip = styled.div`
    width: 26px;
    height: 7px;
    border-radius: 0 0 2px 2px;
    background-color: #121214;
`;

export default function Camera() {
    const recording = useAppSelector(state => state.power === POWER_ON && hasApp(state, APP_CAMERA));
    const lens = useRef<HTMLDivElement>(null);
    const pupil = useRef<HTMLDivElement>(null);

    // The lens keeps an eye on the visitor's real cursor. It moves the pupil
    // directly: this happens on every mouse move and is nobody else's business.
    useEffect(() => {
        const follow = (event: MouseEvent) => {
            if (!lens.current || !pupil.current) {
                return;
            }
            const rect = lens.current.getBoundingClientRect();
            const dx = event.clientX - (rect.left + rect.width / 2);
            const dy = event.clientY - (rect.top + rect.height / 2);
            const distance = Math.sqrt(dx * dx + dy * dy) || 1;
            const reach = Math.min(PUPIL_REACH, distance / 20);
            pupil.current.style.transform = `translate(${(dx / distance) * reach}px, ${(dy / distance) * reach}px)`;
        };

        window.addEventListener("mousemove", follow);
        return () => window.removeEventListener("mousemove", follow);
    }, []);

    return (
        <Root data-node="camera">
            <Body>
                <Lens ref={lens}>
                    <Pupil ref={pupil} />
                </Lens>
                <Led $recording={recording} data-recording={recording} />
            </Body>
            <Clip />
        </Root>
    );
}
