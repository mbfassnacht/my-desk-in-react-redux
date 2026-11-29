import styled, { css, keyframes } from "styled-components";
import { pressPower } from "../../actions/index";
import {
    POWER_OFF, POWER_BOOTING, POWER_ON, POWER_SHUTTING_DOWN, POWER_CRASHED,
} from "../../constants/power";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Power } from "../../types";
import powerButton from "../../../svg/powerButton.svg";
import { PARTY_COLORS, castShadow } from "../theme";

const spin = keyframes`
    to { transform: rotate(360deg); }
`;

const rgb = keyframes`
    to { filter: hue-rotate(360deg); }
`;

const blink = keyframes`
    to { visibility: hidden; }
`;

const party = keyframes`
    0%, 100% { background-color: ${PARTY_COLORS[0]}; box-shadow: 0 0 10px ${PARTY_COLORS[0]}; }
    25% { background-color: ${PARTY_COLORS[1]}; box-shadow: 0 0 10px ${PARTY_COLORS[1]}; }
    50% { background-color: ${PARTY_COLORS[2]}; box-shadow: 0 0 10px ${PARTY_COLORS[2]}; }
    75% { background-color: ${PARTY_COLORS[3]}; box-shadow: 0 0 10px ${PARTY_COLORS[3]}; }
`;

const Case = styled.div`
    position: relative;
    display: block;
    height: 250px;
    width: 120px;
    margin: 20px 30px 6px 30px;
    border-radius: 8px;
    background-color: #1c1c20;
    background-image: linear-gradient(90deg, #17171a, #303036 45%, #17171a);
    box-shadow: inset 0 0 0 1px #3d3d45, ${castShadow(1.6, 9, 12, 0.5)};
    transition: box-shadow 0.4s;

    /* The top of the case, seen slightly from above. */
    &::before {
        content: '';
        position: absolute;
        top: -9px;
        left: 0;
        right: 0;
        height: 10px;
        clip-path: polygon(9% 0, 91% 0, 100% 100%, 0 100%);
        background-image: linear-gradient(#4a4a52, #2a2a30);
    }

    /* Feet */
    &::after {
        content: '';
        position: absolute;
        bottom: -6px;
        left: 12px;
        width: 22px;
        height: 6px;
        border-radius: 0 0 3px 3px;
        background-color: #0c0c0e;
        box-shadow: 74px 0 0 #0c0c0e;
    }
`;

const DriveBay = styled.div`
    position: absolute;
    top: 14px;
    left: 14px;
    right: 14px;
    height: 26px;
    border-radius: 3px;
    background-color: #111114;
    background-image: linear-gradient(transparent 12px, #3d3d45 12px, #3d3d45 13px, transparent 13px);
    box-shadow: inset 0 0 0 1px #3d3d45;
`;

const PowerButton = styled.img<{ $running: boolean }>`
    position: absolute;
    top: 52px;
    left: 50%;
    box-sizing: border-box;
    width: 40px;
    height: 40px;
    margin-left: -20px;
    padding: 9px;
    border-radius: 50%;
    background-image: linear-gradient(135deg, #5a5a63, #1d1d21);
    box-shadow: 0 0 0 2px #0c0c0e, ${({ $running }) => ($running ? "0 0 10px 3px rgba(80, 200, 255, 0.8)" : "0 2px 4px rgba(0, 0, 0, 0.6)")};
    cursor: pointer;
    transition: box-shadow 0.3s;

    &:hover {
        background-image: linear-gradient(135deg, #6c6c76, #26262b);
    }

    &:active {
        transform: scale(0.94);
    }
`;

// Tempered glass side panel with the case fan behind it.
const Glass = styled.div`
    position: absolute;
    top: 106px;
    left: 12px;
    right: 12px;
    height: 112px;
    border-radius: 5px;
    background-color: #0b0b0d;
    background-image: linear-gradient(120deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 35%, transparent 35.2%);
    box-shadow: inset 0 0 0 1px #3d3d45;
    overflow: hidden;
`;

const Fan = styled.div<{ $running: boolean }>`
    position: absolute;
    top: 14px;
    left: 50%;
    box-sizing: border-box;
    width: 84px;
    height: 84px;
    margin-left: -42px;
    border: 4px solid #2a2a30;
    border-radius: 50%;
    transition: border-color 0.5s, box-shadow 0.5s;

    ${({ $running }) => $running && css`
        border-color: #36e0ff;
        box-shadow: 0 0 12px 2px #36e0ff, inset 0 0 12px 2px #36e0ff;
        animation: ${rgb} 6s linear infinite;
    `}
`;

const bladePair = css`
    position: absolute;
    box-sizing: border-box;
    width: 68px;
    height: 68px;
    border: 34px solid transparent;
    border-radius: 50%;
`;

const Blades = styled.div<{ $running: boolean }>`
    ${bladePair}
    top: 4px;
    left: 4px;
    border-top-color: #3a3a42;
    border-bottom-color: #3a3a42;
    animation: ${({ $running }) => ($running ? css`${spin} 0.5s linear infinite` : "none")};

    &::after {
        content: '';
        ${bladePair}
        top: -34px;
        left: -34px;
        border-top-color: #2b2b31;
        border-bottom-color: #2b2b31;
        transform: rotate(90deg);
    }
`;

const LIGHTS: Record<Power, string | null> = {
    [POWER_OFF]: null,
    [POWER_BOOTING]: "#ffb300",
    [POWER_ON]: "#3dff7a",
    [POWER_SHUTTING_DOWN]: "#ffb300",
    [POWER_CRASHED]: "#ff3b30",
};

// Status LED
const Light = styled.div<{ $power: Power }>`
    position: absolute;
    bottom: 12px;
    left: 0;
    right: 0;
    width: 44px;
    height: 4px;
    margin: 0 auto;
    border-radius: 2px;
    background-color: ${({ $power }) => LIGHTS[$power] ?? "#2c2c31"};
    box-shadow: ${({ $power }) => (LIGHTS[$power] ? `0 0 8px ${LIGHTS[$power]}` : "none")};

    ${({ $power }) => ($power === POWER_BOOTING || $power === POWER_SHUTTING_DOWN) && css`
        animation: ${blink} 0.3s steps(2, start) infinite;
    `}

    ${({ theme }) => theme.party && css`
        animation: ${party} 0.8s linear infinite;
    `}
`;

export default function Tower() {
    const power = useAppSelector(state => state.power);
    const dispatch = useAppDispatch();
    const running = power !== POWER_OFF;

    return (
        <Case data-tower data-node="tower">
            <DriveBay />
            <PowerButton
                $running={running}
                src={powerButton}
                alt="Tower power button"
                onClick={() => dispatch(pressPower(Date.now(), "tower"))}
            />
            <Glass>
                <Fan $running={running}>
                    <Blades $running={running} />
                </Fan>
            </Glass>
            <Light $power={power} />
        </Case>
    );
}
