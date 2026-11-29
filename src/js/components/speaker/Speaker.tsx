import styled, { css, keyframes } from "styled-components";
import { turnKnob } from "../../actions/index";
import { MAX_VOLUME } from "../../constants/apps";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Side } from "../../types";
import { PARTY_COLORS, castShadow, dimmedInTheDark } from "../theme";

// One pulse per volume level: the louder, the bigger.
const PULSES = [
    null,
    keyframes`30% { transform: scale(1.06); box-shadow: 0 0 0 1px #77777f; }`,
    keyframes`30% { transform: scale(1.14); box-shadow: 0 0 0 1px #aaaab3, 0 0 8px rgba(255, 255, 255, 0.35); }`,
    keyframes`30% { transform: scale(1.24); box-shadow: 0 0 0 1px #ffffff, 0 0 14px rgba(255, 255, 255, 0.6); }`,
];

const party = keyframes`
    0%, 100% { transform: scale(1.12); box-shadow: 0 0 12px 2px ${PARTY_COLORS[0]}; }
    25% { transform: scale(1); box-shadow: 0 0 12px 2px ${PARTY_COLORS[1]}; }
    50% { transform: scale(1.12); box-shadow: 0 0 12px 2px ${PARTY_COLORS[2]}; }
    75% { transform: scale(1); box-shadow: 0 0 12px 2px ${PARTY_COLORS[3]}; }
`;

// A dark cabinet with walnut side panels.
const Cabinet = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    width: 68px;
    height: 150px;
    margin: 20px 5px 5px 5px;
    padding: 12px 0 10px 0;
    border-radius: 6px;
    background-color: #1d1d21;
    background-image: linear-gradient(90deg, #6a4424 0px, #7d5330 6px, #17171a 6px, #2b2b30 34px, #17171a 62px, #7d5330 62px, #6a4424 68px);
    box-shadow: ${castShadow(1.3, 8, 10, 0.5)};
    ${dimmedInTheDark(0.6)}
    transition: filter 0.4s, box-shadow 0.4s;

    /* The top of the cabinet, seen slightly from above. */
    &::before {
        content: '';
        position: absolute;
        top: -7px;
        left: 0;
        right: 0;
        height: 8px;
        clip-path: polygon(10% 0, 90% 0, 100% 100%, 0 100%);
        background-image: linear-gradient(90deg, #8a5c36 0%, #8a5c36 12%, #3a3a40 12%, #3a3a40 88%, #8a5c36 88%);
    }

    /* Feet */
    &::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 8px;
        width: 14px;
        height: 5px;
        background-color: #0c0c0e;
        box-shadow: 38px 0 0 #0c0c0e;
    }
`;

const Cone = styled.div<{ $size: number; $pulse: number; $side: Side }>`
    box-sizing: border-box;
    width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;
    border-radius: 50%;
    border: 3px solid #0a0a0b;
    background-color: #2a2a2d;
    background-image: radial-gradient(circle at 50% 50%, #6a6a70 0%, #3a3a3e 16%, #151517 19%, #3a3a3f 58%, #17171a 62%, #0c0c0d 100%);
    box-shadow: 0 0 0 1px #45454c;

    ${({ $pulse }) => PULSES[$pulse] && css`
        animation: ${PULSES[$pulse]} 0.3s ease-out;
    `}

    ${({ theme, $side }) => theme.party && css`
        animation: ${party} 0.8s linear infinite;
        animation-delay: ${$side === "right" ? "-0.4s" : "0s"};
    `}
`;

const Knob = styled.div`
    position: relative;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #b9bcc4;
    background-image: linear-gradient(135deg, #f4f5f7, #7d8087);
    box-shadow: 0 0 0 2px #0c0c0e, 0 2px 3px rgba(0, 0, 0, 0.6);
    cursor: pointer;
    transition: transform 0.15s;

    &::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 9px;
        width: 2px;
        height: 7px;
        border-radius: 1px;
        background-color: #e4572e;
    }
`;

export default function Speaker({ side }: { side: Side }) {
    const soundId = useAppSelector(state => state.sound.id);
    const volume = useAppSelector(state => state.volume[side]);
    const dispatch = useAppDispatch();
    // No sound has played yet, or the speaker is turned all the way down.
    const pulse = soundId > 0 ? volume : 0;
    // Re-keying the cones on every new sound restarts their pulse animation.
    const coneKey = pulse > 0 ? soundId : "idle";

    return (
        <Cabinet data-speaker={side} data-node={side === "left" ? "speakerLeft" : "speakerRight"}>
            <Cone key={`small-${coneKey}`} $size={24} $pulse={pulse} $side={side} />
            <Cone key={`large-${coneKey}`} $size={48} $pulse={pulse} $side={side} data-pulse={pulse} />
            <Knob
                style={{ transform: `rotate(${-120 + (240 / MAX_VOLUME) * volume}deg)` }}
                title={`${side} volume: ${volume}/${MAX_VOLUME} (click to change)`}
                onClick={() => dispatch(turnKnob(side))}
            />
        </Cabinet>
    );
}
