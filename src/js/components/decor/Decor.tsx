import styled, { keyframes } from "styled-components";
import { dimmedInTheDark } from "../theme";

// Things that are on the desk only to make it yours. They do not talk to the store.

const sway = keyframes`
    0%, 100% { transform: rotate(0deg); }
    30% { transform: rotate(3deg); }
    70% { transform: rotate(-3deg); }
`;

const Pot = styled.div<{ $width: number; $height: number; $color: string }>`
    width: ${({ $width }) => $width}px;
    height: ${({ $height }) => $height}px;
    clip-path: polygon(0 0, 100% 0, 86% 100%, 14% 100%);
    background-color: ${({ $color }) => $color};
    background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.22), rgba(255, 255, 255, 0.12) 45%, rgba(0, 0, 0, 0.25));
`;

/* Plant: a leafy plant in a terracotta pot. It sways when you point at it. */
const PlantRoot = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 96px;
    margin: 20px 6px 5px 6px;
    filter: drop-shadow(0 6px 5px rgba(0, 0, 0, 0.3));
    ${dimmedInTheDark(0.5)}
`;

const Leaves = styled.div`
    position: relative;
    width: 96px;
    height: 104px;
    transform-origin: bottom center;

    ${PlantRoot}:hover & {
        animation: ${sway} 1.6s ease-in-out infinite;
    }
`;

const Leaf = styled.div<{ $angle: number; $length: number; $shade: string }>`
    position: absolute;
    left: 50%;
    bottom: 0;
    width: 26px;
    height: ${({ $length }) => $length}px;
    margin-left: -13px;
    border-radius: 50% 50% 50% 50% / 68% 68% 32% 32%;
    background-color: ${({ $shade }) => $shade};
    background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.18) 0%, rgba(0, 0, 0, 0.18) 48%, rgba(255, 255, 255, 0.14) 52%, rgba(255, 255, 255, 0) 100%);
    transform-origin: bottom center;
    transform: rotate(${({ $angle }) => $angle}deg);
`;

const LEAVES: [number, number, string][] = [
    [-62, 62, "#2f7d4a"], [58, 66, "#2f7d4a"], [-36, 84, "#3a9a5c"], [34, 88, "#3a9a5c"],
    [-12, 100, "#49b36c"], [14, 96, "#41a763"], [0, 76, "#5cc47e"],
];

export function Plant() {
    return (
        <PlantRoot data-decor="plant">
            <Leaves>
                {LEAVES.map(([angle, length, shade]) => (
                    <Leaf key={angle} $angle={angle} $length={length} $shade={shade} />
                ))}
            </Leaves>
            <Pot $width={54} $height={44} $color="#c8693f" />
        </PlantRoot>
    );
}

/* Cactus: a small one in a white pot, with a flower. */
const CactusRoot = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 56px;
    margin: 20px 14px 24px 14px;
    filter: drop-shadow(0 5px 4px rgba(0, 0, 0, 0.35));
    ${dimmedInTheDark(0.5)}
`;

const CactusBody = styled.div`
    position: relative;
    width: 24px;
    height: 46px;
    border-radius: 12px 12px 4px 4px;
    background-color: #3f9a5a;
    background-image: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.16) 0px, rgba(0, 0, 0, 0.16) 1px, transparent 1px, transparent 6px);

    /* Arms */
    &::before,
    &::after {
        content: '';
        position: absolute;
        bottom: 12px;
        width: 9px;
        height: 18px;
        border: 6px solid #3f9a5a;
        border-top: 0;
        box-sizing: content-box;
    }

    &::before {
        left: -15px;
        border-right: 0;
        border-radius: 0 0 0 12px;
    }

    &::after {
        right: -15px;
        height: 12px;
        border-left: 0;
        border-radius: 0 0 12px 0;
    }
`;

const Flower = styled.div`
    position: absolute;
    top: -5px;
    left: 50%;
    width: 10px;
    height: 10px;
    margin-left: -5px;
    border-radius: 50%;
    background-color: #ff7aa8;
    box-shadow: 0 0 0 2px #ffd35c inset;
`;

export function Cactus() {
    return (
        <CactusRoot data-decor="cactus">
            <Flower />
            <CactusBody />
            <Pot $width={40} $height={24} $color="#f1efe8" />
        </CactusRoot>
    );
}

/* Books: a small stack lying on the desk. */
const BooksRoot = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px 16px 24px 16px;
    filter: drop-shadow(0 5px 4px rgba(0, 0, 0, 0.35));
    ${dimmedInTheDark(0.5)}
`;

const Book = styled.div<{ $width: number; $color: string; $shift: number }>`
    position: relative;
    width: ${({ $width }) => $width}px;
    height: 15px;
    margin-left: ${({ $shift }) => $shift}px;
    border-radius: 3px 2px 2px 3px;
    background-color: ${({ $color }) => $color};
    background-image: linear-gradient(rgba(255, 255, 255, 0.22), rgba(0, 0, 0, 0.18));

    /* Pages */
    &::after {
        content: '';
        position: absolute;
        top: 3px;
        bottom: 3px;
        right: 0;
        width: 7px;
        background-color: #f4efe2;
    }

    /* Title band on the spine */
    &::before {
        content: '';
        position: absolute;
        top: 5px;
        left: 12px;
        width: 34px;
        height: 4px;
        border-radius: 2px;
        background-color: rgba(255, 255, 255, 0.55);
    }
`;

export function Books() {
    return (
        <BooksRoot data-decor="books">
            <Book $width={72} $color="#3b6fb6" $shift={-8} />
            <Book $width={86} $color="#c9503f" $shift={6} />
            <Book $width={94} $color="#2f8f6b" $shift={0} />
        </BooksRoot>
    );
}

/* Photo frame: a wooden frame with a small landscape, standing on the desk. */
const FrameRoot = styled.div`
    margin: 20px 12px 5px 12px;
    filter: drop-shadow(0 6px 5px rgba(0, 0, 0, 0.35));
    ${dimmedInTheDark(0.5)}
`;

const FrameBorder = styled.div`
    width: 66px;
    height: 84px;
    padding: 8px;
    border-radius: 3px;
    background-color: #8a5a2e;
    background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(0, 0, 0, 0.2));
    transform: rotate(-2deg);
`;

const Photo = styled.div`
    width: 100%;
    height: 100%;
    background-color: #9ad0ec;
    background-image:
        radial-gradient(circle at 70% 28%, #fff3b0 0px, #fff3b0 8px, transparent 9px),
        radial-gradient(ellipse 60% 34% at 28% 100%, #3a9a5c 0%, #3a9a5c 99%, transparent 100%),
        radial-gradient(ellipse 70% 28% at 82% 100%, #2f7d4a 0%, #2f7d4a 99%, transparent 100%),
        linear-gradient(#7fc4e8, #d6efe0);
    box-shadow: inset 0 0 0 2px #f4efe2;
`;

export function Frame() {
    return (
        <FrameRoot data-decor="frame">
            <FrameBorder>
                <Photo />
            </FrameBorder>
        </FrameRoot>
    );
}
