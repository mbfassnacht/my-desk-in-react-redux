import "styled-components";

// The desk tells every device what the room is like through the theme.
declare module "styled-components" {
    export interface DefaultTheme {
        // The lamp is off.
        dark: boolean;
        // Party mode: unlocked by typing PARTY while the computer is on.
        party: boolean;
        // A standing desk instead of a normal one.
        standing: boolean;
    }
}
