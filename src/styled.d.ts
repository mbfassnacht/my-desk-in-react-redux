import "styled-components";
import type { DeskPalette } from "./js/constants/desk";

// The desk tells every device what the room is like through the theme.
declare module "styled-components" {
    export interface DefaultTheme {
        // The lamp is off.
        dark: boolean;
        // Party mode: unlocked by typing PARTY while the computer is on.
        party: boolean;
        // A standing desk instead of a normal one.
        standing: boolean;
        // The colours of the desk, and how wide its top is on the page.
        desk: DeskPalette;
        deskWidth: number;
    }
}
