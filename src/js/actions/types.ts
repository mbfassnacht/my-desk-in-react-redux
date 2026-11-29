import * as creators from "./index";

// Every action the desk knows, derived from the action creators.
export type Action = ReturnType<(typeof creators)[keyof typeof creators]>;
