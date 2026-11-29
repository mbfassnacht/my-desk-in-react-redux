import styled, { createGlobalStyle, css, keyframes } from "styled-components";
import { dimmedInTheDark } from "../theme";

const SANS = '-apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const LEG_INSET = "6%";

const barrelRoll = keyframes`
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
`;

const flicker = keyframes`
    0%, 91%, 93%, 96%, 100% { opacity: 1; }
    92%, 95% { opacity: 0.45; }
`;

// The page itself is the floor under the desk.
export const PageStyle = createGlobalStyle`
    body {
        margin: 0;
        padding: 0;
        min-height: 100vh;
        overflow-x: hidden;
        font-family: ${SANS};
        background-color: ${({ theme }) => (theme.dark ? "#0b0908" : "#2e2622")};
        transition: background-color 0.4s;
    }
`;

// Konami code: the whole desk does a barrel roll.
export const Root = styled.div<{ $rolling: boolean }>`
    overflow: hidden;
    font-family: ${SANS};
    animation: ${({ $rolling }) => ($rolling ? css`${barrelRoll} 1.4s ease-in-out` : "none")};
`;

/* The wall behind the desk. */
export const Wall = styled.div`
    position: relative;
    background-color: ${({ theme }) => (theme.dark ? "#14171d" : "#b3cace")};
    background-image: linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.28));
    transition: background-color 0.4s;

    /* The back of the desk top, which the standing devices rest on. */
    &::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 0;
        height: 44px;
        background-color: ${({ theme }) => (theme.dark ? "#2c1f16" : "#a8733f")};
        border-top: 3px solid ${({ theme }) => (theme.dark ? "#1b120c" : "#7a4f28")};
        transition: background-color 0.4s, border-color 0.4s;
    }
`;

export const WallDecor = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    padding: 26px 20px 4px 20px;

    /* Phones: leave room for the ribbon. */
    @media (max-width: 600px) {
        padding-top: 84px;
    }
`;

// A row must not create a stacking context: a dragged item has to be able to
// lie on top of the items of the other row.
export const Row = styled.div<{ $back?: boolean }>`
    display: flex;
    justify-content: center;
    align-items: flex-end;
    flex-wrap: wrap;
    padding-bottom: ${({ $back }) => ($back ? "16px" : 0)};
`;

export const MonitorStack = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px 10px 0 10px;

    /* Phones: let the monitor use the full width. */
    @media (max-width: 600px) {
        margin-left: 4px;
        margin-right: 4px;
    }
`;

/* A camera with no screen to sit on. */
export const CameraStand = styled.div`
    margin: 20px 20px 5px 20px;
`;

/* Neon sign */
export const NeonSign = styled.h1`
    margin: 0 30px 10px 30px;
    padding: 12px 26px 14px 26px;
    border-radius: 14px;
    background-color: #1d2129;
    box-shadow: 0 6px 10px rgba(0, 0, 0, 0.35), inset 0 0 0 2px #2d323d;
    font-family: "Arial Rounded MT Bold", "Helvetica Rounded", Arial, sans-serif;
    font-size: 42px;
    font-weight: bold;
    line-height: 1;
    letter-spacing: 2px;
    white-space: nowrap;

    @media (max-width: 600px) {
        margin-left: 10px;
        margin-right: 10px;
        font-size: 30px;
    }
`;

// A neon tube: coloured in daylight, white hot with a wide glow in the dark.
const tube = (color: string, glow: string) => css`
    color: ${({ theme }) => (theme.dark ? "#f4fbff" : color)};
    text-shadow: ${({ theme }) => (theme.dark
        ? `0 0 4px #ffffff, 0 0 12px ${glow}, 0 0 30px ${glow}, 0 0 70px ${glow}`
        : `0 0 6px ${color}, 0 0 18px ${glow}`)};
`;

export const NeonReact = styled.span`
    ${tube("#61dafb", "#61dafb")}
`;

export const NeonDot = styled.span`
    margin: 0 10px;
    color: #ffd35c;
    text-shadow: 0 0 6px rgba(255, 211, 92, 0.9);
`;

export const NeonRedux = styled.span`
    ${tube("#c9a2ff", "#a56bff")}
    animation: ${({ theme }) => (theme.dark ? css`${flicker} 5s linear infinite` : "none")};
`;

/* Sticky note */
export const StickyNote = styled.p`
    position: relative;
    width: 150px;
    margin: 6px 20px 10px 20px;
    padding: 16px 12px 16px 12px;
    background-color: #ffe95c;
    background-image: linear-gradient(rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0));
    box-shadow: 2px 6px 8px rgba(0, 0, 0, 0.25);
    color: #3b3200;
    font-family: "Comic Sans MS", "Marker Felt", "Bradley Hand", cursive;
    font-size: 14px;
    line-height: 1.3;
    transform: rotate(4deg);
    ${dimmedInTheDark(0.45)}

    /* Tape */
    &::before {
        content: '';
        position: absolute;
        top: -8px;
        left: 50%;
        width: 54px;
        height: 16px;
        margin-left: -27px;
        background-color: rgba(255, 255, 255, 0.6);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
        transform: rotate(-4deg);
    }
`;

/* The desk top, seen from above, with a front edge. A standing desk has a thinner top. */
export const Surface = styled.div`
    position: relative;
    min-height: 150px;
    padding: 4px 0 34px 0;
    background-color: ${({ theme }) => (theme.dark ? "#33241a" : "#b07a45")};
    background-image:
        repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.05) 0px, rgba(0, 0, 0, 0.05) 1px, transparent 1px, transparent 9px),
        repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.1) 0px, rgba(0, 0, 0, 0.1) 2px, transparent 2px, transparent 260px),
        linear-gradient(rgba(0, 0, 0, 0.05), rgba(255, 255, 255, 0.12));
    border-bottom: ${({ theme }) => (theme.standing ? 12 : 20)}px solid ${({ theme }) => (theme.dark ? "#1d140e" : "#6f4722")};
    box-shadow: 0 24px 30px rgba(0, 0, 0, 0.55);
    transition: background-color 0.4s, border-color 0.4s, border-width 0.5s;
`;

/* Under the desk top: the rest of the wall, the floor, and what holds the desk up. */
export const Base = styled.div`
    position: relative;
    height: ${({ theme }) => (theme.standing ? 320 : 170)}px;
    background-color: ${({ theme }) => (theme.dark ? "#0f1216" : "#8fa6aa")};
    transition: height 0.6s, background-color 0.4s;

    /* Standing desk: the crossbar between the legs. */
    ${({ theme }) => theme.standing && css`
        &::before {
            content: '';
            position: absolute;
            top: 12px;
            left: ${LEG_INSET};
            right: ${LEG_INSET};
            height: 12px;
            background-image: linear-gradient(#8b8e95, #4a4d55);
        }
    `}
`;

export const Floor = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 34px;
    background-color: ${({ theme }) => (theme.dark ? "#0b0908" : "#2e2622")};
    border-top: 8px solid ${({ theme }) => (theme.dark ? "#2a2824" : "#e6e0d4")};
    transition: background-color 0.4s, border-color 0.4s;
`;

// Normal desk: wooden sides. Standing desk: telescopic metal legs on wide feet.
export const Leg = styled.div<{ $side: "left" | "right" }>`
    position: absolute;
    top: 0;
    bottom: 26px;
    z-index: 1;
    ${({ $side }) => $side}: ${LEG_INSET};
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.4);
    ${dimmedInTheDark(0.35)}

    ${({ theme }) => (theme.standing ? css`
        width: 30px;
        background-color: #b9bcc4;
        background-image: linear-gradient(90deg, #7d8087, #e2e4e8 45%, #8b8e95);

        /* The inner, narrower part of the telescopic leg */
        &::before {
            content: '';
            position: absolute;
            top: 45%;
            bottom: 0;
            left: -4px;
            right: -4px;
            background-image: linear-gradient(90deg, #5d6067, #c4c7ce 45%, #6b6e75);
        }

        /* Foot */
        &::after {
            content: '';
            position: absolute;
            bottom: -4px;
            left: 50%;
            width: 150px;
            height: 14px;
            margin-left: -75px;
            border-radius: 7px 7px 2px 2px;
            background-image: linear-gradient(#5d6067, #2c2e33);
            box-shadow: 0 4px 5px rgba(0, 0, 0, 0.5);
        }
    ` : css`
        width: 36px;
        background-color: #8a5a2e;
        background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.2), transparent 40%, rgba(0, 0, 0, 0.15));
    `)}
`;

export const Drawers = styled.div`
    position: absolute;
    top: 0;
    bottom: 40px;
    right: ${LEG_INSET};
    z-index: 1;
    box-sizing: border-box;
    width: 210px;
    margin-right: 36px;
    padding: 6px 8px 0 8px;
    background-color: #9a6736;
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.35);
    ${dimmedInTheDark(0.35)}
`;

export const Drawer = styled.div`
    position: relative;
    height: 30px;
    margin-bottom: 6px;
    border-radius: 3px;
    background-color: #b07a45;
    box-shadow: inset 0 0 0 1px #7a4f28, inset 0 2px 0 rgba(255, 255, 255, 0.15);

    /* Handle */
    &::after {
        content: '';
        position: absolute;
        top: 12px;
        left: 50%;
        width: 40px;
        height: 6px;
        margin-left: -20px;
        border-radius: 3px;
        background-image: linear-gradient(#f0d27a, #9c7a2e);
    }
`;

/* The height control under the front edge of a standing desk. */
export const Keypad = styled.div`
    position: absolute;
    top: 0;
    right: 16%;
    z-index: 2;
    display: flex;
    align-items: center;
    padding: 5px 8px;
    border-radius: 0 0 6px 6px;
    background-color: #1d1d21;
    box-shadow: 0 3px 5px rgba(0, 0, 0, 0.4);
    color: #c5cad6;
    font-size: 9px;
`;

export const KeypadButton = styled.span`
    width: 16px;
    height: 16px;
    margin-right: 4px;
    border-radius: 4px;
    background-color: #3a3a41;
    line-height: 16px;
    text-align: center;
`;

export const KeypadHeight = styled.span`
    padding: 2px 5px;
    border-radius: 3px;
    background-color: #0b0b0d;
    color: #3dff7a;
    font-family: Menlo, Consolas, monospace;
`;
