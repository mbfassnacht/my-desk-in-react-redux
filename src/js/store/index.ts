import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "../reducers/index";
import timers from "../middleware/timers";
import inspector from "../middleware/inspector";
import attachAudio from "../audio/index";
import { loadSetup, restoreState } from "../actions/index";
import { readSetupFromHash } from "../share/setup";
import { loadSavedState, saveState } from "../persistence/storage";

const SAVE_DELAY_MS = 300;

const store = configureStore({
    reducer: rootReducer,
    // The inspector comes last, right before the reducer, so that it sees each
    // action together with exactly the change that action made.
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(timers, inspector),
});

export type AppDispatch = typeof store.dispatch;

// The desk comes back the way it was left. This is an action and not a
// preloaded state so that the timers middleware sees it and resumes its timers.
const saved = loadSavedState();
if (saved) {
    store.dispatch(restoreState(saved));
}

// After restoring, so that the sounds of the last visit are not played again.
attachAudio(store);

// A share link carries a desk setup in its hash: rebuild that desk. The hash
// is then dropped, so that a reload shows the desk as it was left and not the
// link again.
function loadSetupFromLink() {
    const setup = readSetupFromHash(window.location.hash);
    if (setup) {
        store.dispatch(loadSetup(setup));
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
}

loadSetupFromLink();
window.addEventListener("hashchange", loadSetupFromLink);

// Saves the desk shortly after it stops changing, and right away when the page is left.
let saveTimer: ReturnType<typeof setTimeout> | undefined;
const saveNow = () => {
    clearTimeout(saveTimer);
    saveState(store.getState());
};

store.subscribe(() => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, SAVE_DELAY_MS);
});
window.addEventListener("pagehide", saveNow);
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
        saveNow();
    }
});

export default store;
