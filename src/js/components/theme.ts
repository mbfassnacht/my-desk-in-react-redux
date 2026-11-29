import { css } from "styled-components";

// With the lamp off, everything that is not a light source gets darker.
export const dimmedInTheDark = (brightness: number) => css`
    transition: filter 0.4s;
    filter: ${({ theme }) => (theme.dark ? `brightness(${brightness})` : "none")};
`;

// The colours party mode cycles through.
export const PARTY_COLORS = ["#ff5d8f", "#ffd35c", "#5cffa1", "#5cc8ff"];
