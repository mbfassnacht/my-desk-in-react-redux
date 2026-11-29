import styled, { keyframes } from "styled-components";

const SANS = '-apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO = "Menlo, Consolas, monospace";

const appear = keyframes`
    to { opacity: 1; }
`;

const load = keyframes`
    to { width: 100%; }
`;

const fadeOut = keyframes`
    60% { opacity: 1; }
    to { opacity: 0; }
`;

const bounceX = keyframes`
    to { transform: translateX(calc(100% - 98px)); }
`;

const bounceY = keyframes`
    to { top: calc(100% - 22px); }
`;

/* Boot */
export const Boot = styled.div`
    box-sizing: border-box;
    height: 100%;
    padding: 8px 10px;
    background-color: #000000;
    color: #39ff6a;
    text-shadow: 0 0 4px rgba(57, 255, 106, 0.6);
`;

// Each line of the boot log shows up a little later than the one before.
export const BootLine = styled.p<{ $delay: number }>`
    margin: 0 0 4px 0;
    opacity: 0;
    animation: ${appear} 0.01s linear ${({ $delay }) => $delay}s forwards;
`;

export const BootBar = styled.div`
    width: min(200px, 100%);
    box-sizing: border-box;
    height: 10px;
    margin-top: 8px;
    border: 1px solid #39ff6a;
    opacity: 0;
    animation: ${appear} 0.01s linear 1.9s forwards;
`;

export const BootProgress = styled.div`
    width: 0;
    height: 100%;
    background-color: #39ff6a;
    animation: ${load} 1.5s steps(12, end) 2s forwards;
`;

/* Shutdown */
export const Shutdown = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background-color: #1d3557;
    background-image: linear-gradient(160deg, #1d3557, #0b1626);
    color: #ffffff;
    font-size: 14px;
    animation: ${fadeOut} 1.6s ease-in forwards;
`;

/* Blue screen */
export const Crash = styled.div`
    box-sizing: border-box;
    height: 100%;
    padding: 8px 14px;
    background-color: #0a39c9;
    color: #ffffff;
    font-size: 11px;

    p {
        margin: 0 0 6px 0;
    }
`;

export const SadFace = styled.p`
    font-size: 24px;

    && {
        margin-bottom: 2px;
    }
`;

/* Desktop */
const WALLPAPERS = [
    `background-color: #3a7bd5;
     background-image:
        radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.45) 0%, transparent 35%),
        linear-gradient(160deg, #2f6fd0, #35c9f0);`,
    `background-color: #ff8a5c;
     background-image:
        radial-gradient(circle at 50% 110%, rgba(255, 244, 180, 0.9) 0%, transparent 45%),
        linear-gradient(170deg, #5b2a86, #ff5f6d 55%, #ffc371);`,
    `background-color: #11998e;
     background-image:
        radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.35) 0%, transparent 40%),
        linear-gradient(160deg, #0f8a80, #46e08a);`,
    `background-color: #2b1055;
     background-image:
        radial-gradient(circle at 15% 25%, #ffffff 0px, transparent 2px),
        radial-gradient(circle at 70% 15%, #ffffff 0px, transparent 2px),
        radial-gradient(circle at 45% 55%, #ffffff 0px, transparent 1px),
        radial-gradient(circle at 88% 62%, #ffffff 0px, transparent 2px),
        radial-gradient(circle at 30% 80%, #ffffff 0px, transparent 1px),
        linear-gradient(170deg, #12063a, #7b2cbf 70%, #ff8fab);`,
];

export const Desktop = styled.div<{ $wallpaper: number }>`
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    color: #000000;
    font-family: ${SANS};
    ${({ $wallpaper }) => WALLPAPERS[$wallpaper] ?? WALLPAPERS[0]}
`;

export const DesktopArea = styled.div`
    flex: 1;
    min-height: 0;
`;

export const Icons = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 12px 6px;
`;

// The icons share the width, and wrap onto a second row on an upright screen.
export const Icon = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1 1 60px;
    min-width: 0;
    max-width: 86px;
    padding: 6px 0;
    margin: 0 2px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: bold;
    color: #ffffff;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
    white-space: nowrap;

    &.is-hovered {
        outline: 1px solid rgba(255, 255, 255, 0.9);
        background-color: rgba(255, 255, 255, 0.35);
    }
`;

export const IconImage = styled.span`
    width: 40px;
    height: 40px;
    margin-bottom: 4px;
    border-radius: 10px;
    background-color: rgba(255, 255, 255, 0.85);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    font-size: 24px;
    line-height: 40px;
    text-align: center;
    text-shadow: none;
`;

export const Taskbar = styled.div`
    display: flex;
    justify-content: space-between;
    height: 18px;
    padding: 0 8px;
    line-height: 18px;
    font-size: 10px;
    font-weight: bold;
    letter-spacing: 1px;
    background-color: rgba(16, 18, 26, 0.82);
    color: #ffffff;
`;

/* App window */
export const Window = styled.div`
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: #ffffff;
    font-family: ${MONO};
`;

// The window on the screen the cursor is on gets the keyboard.
export const WindowBar = styled.div<{ $focused: boolean }>`
    display: flex;
    justify-content: space-between;
    height: 18px;
    padding-left: 8px;
    line-height: 18px;
    font-size: 11px;
    font-weight: bold;
    font-family: ${SANS};
    background-color: #e4e6eb;
    background-image: linear-gradient(#f6f7f9, #d5d8de);
    border-bottom: 1px solid #9a9da4;
    color: ${({ $focused }) => ($focused ? "#2b2d33" : "#8d9099")};
`;

export const CloseButton = styled.span<{ $focused: boolean }>`
    width: 32px;
    text-align: center;
    background-color: #e5484d;
    color: #ffffff;
    opacity: ${({ $focused }) => ($focused ? 1 : 0.55)};

    &.is-hovered {
        background-color: #ff7b80;
    }
`;

export const WindowBody = styled.div`
    position: relative;
    flex: 1;
    min-height: 0;
`;

/* Screensaver: bounces around a screen of any size, one animation per axis. */
export const Saver = styled.div`
    position: absolute;
    inset: 0;
    background-color: #000000;
    color: #61dafb;
    font-family: ${MONO};
`;

export const SaverTrack = styled.div`
    position: absolute;
    inset: 0;
    animation: ${bounceX} 5.3s linear infinite alternate;
`;

export const SaverLogo = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 96px;
    height: 20px;
    line-height: 20px;
    text-align: center;
    border: 1px solid #61dafb;
    border-radius: 4px;
    box-shadow: 0 0 8px rgba(97, 218, 251, 0.7);
    animation: ${bounceY} 3.1s linear infinite alternate;
`;
