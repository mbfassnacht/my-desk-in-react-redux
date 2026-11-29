import { css } from "styled-components";

// With the lamp off, everything that is not a light source gets darker.
export const dimmedInTheDark = (brightness: number) => css`
    transition: filter 0.4s;
    filter: ${({ theme }) => (theme.dark ? `brightness(${brightness})` : "none")};
`;

// The shadow something throws onto the desk, for use in box-shadow and
// drop-shadow. The desk sets two custom properties for everything on it:
// --shadow-x, how far shadows fall sideways (away from the lamp), and
// --shadow-strength, how dark they are in the current light. reach says how
// much of the sideways fall this thing has: taller things throw longer shadows.
export const castShadow = (reach: number, drop: number, blur: number, darkness = 0.45) => (
    `calc(var(--shadow-x, 0px) * ${reach}) ${drop}px ${blur}px rgba(0, 0, 0, calc(${darkness} * var(--shadow-strength, 1)))`
);

// For things with an outline that is not a box: they throw a shadow of their
// shape, and get darker when the lamp is off like everything else.
export const shapedShadow = (brightness: number, reach: number, drop: number, blur: number) => css`
    transition: filter 0.4s;
    filter: ${({ theme }) => (theme.dark ? `brightness(${brightness}) ` : "")}drop-shadow(${castShadow(reach, drop, blur, 0.4)});
`;

// A colour as it looks in the room: much darker once the lamp is off.
export const inTheRoom = (color: string) => css`
    ${({ theme }) => (theme.dark ? `color-mix(in srgb, ${color} 30%, #0b0908)` : color)}
`;

// The two colours of Redux at work: an action is purple, the new state coming
// back is blue. On the bright wall of a lit room they need to be much deeper
// than the glowing pastels that work in the dark.
export type ReduxTone = "action" | "state";

const REDUX_COLORS: Record<ReduxTone, { lit: string; dark: string }> = {
    action: { lit: "#7a35e0", dark: "#b98cff" },
    state: { lit: "#0b6bc2", dark: "#61dafb" },
};

export const reduxColor = (tone: ReduxTone) => css`
    ${({ theme }) => (theme.dark ? REDUX_COLORS[tone].dark : REDUX_COLORS[tone].lit)}
`;

// On the dark box of the store, the pastels are the readable ones in any light.
export const reduxColorOnDark = (tone: ReduxTone) => REDUX_COLORS[tone].dark;

// The colours party mode cycles through.
export const PARTY_COLORS = ["#ff5d8f", "#ffd35c", "#5cffa1", "#5cc8ff"];
