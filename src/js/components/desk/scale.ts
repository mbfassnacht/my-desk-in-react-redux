import { createContext } from "react";

// On a screen narrower than the desk, the whole scene is drawn smaller instead
// of letting its items wrap. This is how much smaller: 1 is full size.
export const DeskScaleContext = createContext(1);

// How much smaller than laid out an element is shown, because of that scaling.
// Positions read from the page (getBoundingClientRect) are in shown pixels;
// everything the desk calculates with is in laid out pixels.
export function getShownScale(element: HTMLElement) {
    return element.offsetWidth > 0 ? element.getBoundingClientRect().width / element.offsetWidth : 1;
}
