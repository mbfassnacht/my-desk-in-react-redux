import type { Middleware } from "@reduxjs/toolkit";
import { inspectAction } from "../inspector/inspect";
import { recordAction } from "../inspector/log";
import type { Action } from "../actions/types";
import type { DeskState } from "../types";

// Watches every action go through the store and notes what it did, for the
// action log and for the pulses that travel along the cables.
const inspector: Middleware<object, DeskState> = store => next => action => {
    const before = store.getState();
    const result = next(action);
    const typed = action as Action;

    recordAction(typed.type, "payload" in typed ? typed.payload : undefined, inspectAction(typed, before, store.getState()));
    return result;
};

export default inspector;
