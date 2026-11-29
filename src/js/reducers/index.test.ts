import { describe, expect, it } from 'vitest';
import rootReducer, { initialState } from './index';
import type { Action } from '../actions/types';
import type { DeskState } from '../types';
import * as actions from '../actions/index';
import { getCursor, getMousePositionFor, isRoomDark } from '../selectors/monitors';
import { getSetup, encodeSetup, decodeSetup, readSetupFromHash } from '../share/setup';
import { DESK_NORMAL, DESK_STANDING } from '../constants/desk';
import { parseSavedState, serializeState } from '../persistence/storage';
import { getKeyRows } from '../constants/keyboard';
import { LAPTOP_ID } from '../constants/monitors';
import { inspectAction, getNodeLabel } from '../inspector/inspect';
import { clearLog, getLogEntries, onAction, recordAction } from '../inspector/log';
import { POWER_OFF, POWER_BOOTING, POWER_ON, POWER_SHUTTING_DOWN, POWER_CRASHED } from '../constants/power';
import { APP_NOTES, APP_BUG_HUNT, APP_TYPE_RUSH, APP_CAMERA, GAME_SECONDS } from '../constants/apps';
import { KEY_DELETE, KEY_RETURN, KEY_SPACE, KEY_UP, KEY_DOWN, KEY_LEFT, KEY_RIGHT } from '../constants/keys';

const run = (state: DeskState, ...list: Action[]) => list.reduce(rootReducer, state);
const booted = () => run(initialState, actions.pressPower(100000), actions.bootComplete());
const type = (state: DeskState, text: string) => text.split('').reduce((s, key) => rootReducer(s, actions.keyPress(key)), state);

it('boots, shuts down and switches off', () => {
    let state = rootReducer(initialState, actions.pressPower(100000));
    expect(state.power).toBe(POWER_BOOTING);
    expect(state.sound.name).toBe('beep');
    state = rootReducer(state, actions.bootComplete());
    expect(state.power).toBe(POWER_ON);
    expect(state.sound.name).toBe('chime');
    state = rootReducer(state, actions.pressPower(200000));
    expect(state.power).toBe(POWER_SHUTTING_DOWN);
    state = rootReducer(state, actions.shutdownComplete());
    expect(state.power).toBe(POWER_OFF);
});

it('ignores a late boot timer after a hard power off', () => {
    const state = run(initialState, actions.pressPower(100000), actions.pressPower(110000), actions.bootComplete());
    expect(state.power).toBe(POWER_OFF);
});

it('blue screens when the power button is mashed', () => {
    let state = run(initialState, actions.pressPower(1000), actions.pressPower(1300), actions.pressPower(1600));
    expect(state.power).toBe(POWER_CRASHED);
    state = rootReducer(state, actions.pressPower(5000));
    expect(state.power).toBe(POWER_OFF);
    state = rootReducer(state, actions.pressPower(9000));
    expect(state.power).toBe(POWER_BOOTING);
});

it('ignores keys and clicks while the computer is off', () => {
    const state = run(initialState, actions.keyPress('A'), actions.mouseClick('left'), actions.openApp(APP_NOTES, 1));
    expect(state).toEqual(initialState);
});

it('types into notes only while notes is open', () => {
    let state = type(booted(), 'A');
    expect(state.editorText).toBe('');
    state = rootReducer(state, actions.openApp(APP_NOTES, 1));
    state = type(state, 'HI' + KEY_SPACE + 'YOU' + KEY_RETURN + 'XY' + KEY_DELETE);
    state = rootReducer(state, actions.keyPress(KEY_UP));
    expect(state.editorText).toBe('HI YOU\nX');
});

it('keeps the note across a restart', () => {
    let state = type(rootReducer(booted(), actions.openApp(APP_NOTES, 1)), 'HELLO');
    state = run(state, actions.pressPower(300000), actions.shutdownComplete(), actions.pressPower(400000), actions.bootComplete());
    expect(state.monitors[0].app).toBe(null);
    expect(state.editorText).toBe('HELLO');
});

it('left click bumps the click id, right click cycles the wallpaper on the desktop', () => {
    let state = rootReducer(booted(), actions.mouseClick('left'));
    expect(state.click.id).toBe(1);
    state = rootReducer(state, actions.mouseClick('right'));
    expect(state.wallpaper).toBe(1);
    expect(state.click.id).toBe(1);
    state = run(state, actions.openApp(APP_NOTES, 1), actions.mouseClick('right'));
    expect(state.wallpaper).toBe(1);
});

it('plays a round of bug hunt', () => {
    let state = run(booted(), actions.openApp(APP_BUG_HUNT, 1), actions.startBugHunt());
    expect(state.bugHunt.status).toBe('playing');
    const firstBug = state.bugHunt.bug;
    expect(firstBug.x).toBeGreaterThanOrEqual(0);
    expect(firstBug.x).toBeLessThan(1);
    state = rootReducer(state, actions.squashBug());
    expect(state.bugHunt.score).toBe(1);
    expect(state.bugHunt.bug).not.toEqual(firstBug);
    for (let i = 0; i < GAME_SECONDS; i++) {
        state = rootReducer(state, actions.gameTick());
    }
    expect(state.bugHunt.status).toBe('over');
    expect(state.bugHunt.best).toBe(1);
    expect(state.sound.name).toBe('gameover');
    expect(rootReducer(state, actions.squashBug()).bugHunt.score).toBe(1);
});

it('plays a round of type rush', () => {
    let state = run(booted(), actions.openApp(APP_TYPE_RUSH, 1), actions.keyPress(KEY_RETURN));
    expect(state.typeRush.status).toBe('playing');
    const word = state.typeRush.word;
    const wrong = word[0] === 'Z' ? 'Q' : 'Z';
    state = rootReducer(state, actions.keyPress(wrong));
    expect(state.typeRush.typed).toBe('');
    expect(state.sound.name).toBe('error');
    state = type(state, word);
    expect(state.typeRush.score).toBe(1);
    expect(state.typeRush.word).not.toBe(word);
    expect(state.typeRush.typed).toBe('');
});

it('wakes the screensaver without acting on the input', () => {
    let state = run(booted(), actions.openApp(APP_NOTES, 1), actions.startScreensaver());
    expect(state.screensaver).toBe(true);
    state = rootReducer(state, actions.keyPress('A'));
    expect(state.screensaver).toBe(false);
    expect(state.editorText).toBe('');
});

it('does not start the screensaver over the camera or a running game', () => {
    expect(run(booted(), actions.openApp(APP_CAMERA, 1), actions.startScreensaver()).screensaver).toBe(false);
    expect(run(booted(), actions.openApp(APP_BUG_HUNT, 1), actions.startBugHunt(), actions.startScreensaver()).screensaver).toBe(false);
});

it('unlocks the easter eggs', () => {
    let state = type(booted(), 'PARTY');
    expect(state.partyMode).toBe(true);
    state = type(state, 'PARTY');
    expect(state.partyMode).toBe(false);
    state = [KEY_UP, KEY_UP, KEY_DOWN, KEY_DOWN, KEY_LEFT, KEY_RIGHT, KEY_LEFT, KEY_RIGHT, 'B', 'A']
        .reduce((s, key) => rootReducer(s, actions.keyPress(key)), state);
    expect(state.barrelRolls).toBe(1);
});

it('turns the knobs, the lamp and the mug', () => {
    let state = run(initialState, actions.turnKnob('left'), actions.turnKnob('left'), actions.toggleLamp());
    expect(state.volume).toEqual({ left: 0, right: 2 });
    expect(state.lampOn).toBe(false);
    state = run(state, actions.sipCoffee(), actions.sipCoffee(), actions.sipCoffee());
    expect(state.coffee).toBe(0);
    expect(state.caffeine).toBe(3);
    state = run(state, actions.sipCoffee(), actions.caffeineWoreOff());
    expect(state.coffee).toBe(3);
    expect(state.caffeine).toBe(0);
});

describe('screens', () => {
    const twoScreens = () => rootReducer(booted(), actions.addMonitor());

    it('adds up to three screens and removes them again', () => {
        let state = run(initialState, actions.addMonitor(), actions.addMonitor(), actions.addMonitor());
        expect(state.monitors.map(monitor => monitor.id)).toEqual([1, 2, 3]);
        expect(state.monitors[1].on).toBe(true);
        state = run(state, actions.moveItem('monitor-2', { x: 5, y: 5 }), actions.removeMonitor(1), actions.removeMonitor(2));
        expect(state.monitors.map(monitor => monitor.id)).toEqual([3]);
        expect(state.monitors[0].x).toBe(0);
        expect(state.offsets).toEqual({});
        expect(rootReducer(state, actions.addMonitor()).monitors[1].id).toBe(4);
    });

    it('resizes and switches a single screen', () => {
        const state = run(twoScreens(), actions.resizeMonitor(2, 'large'), actions.resizeMonitor(2, 'huge' as never), actions.toggleMonitor(2));
        expect(state.monitors[1].size).toBe('large');
        expect(state.monitors[1].on).toBe(false);
        expect(state.monitors[0].size).toBe('medium');
    });

    it('moves the cursor across screens the way they are arranged', () => {
        let state = twoScreens();
        expect(getCursor(state)?.monitorId).toBe(1);
        state = rootReducer(state, actions.moveMouse({ x: 270, y: 50 }));
        expect(getCursor(state)?.monitorId).toBe(2);
        // Put the second screen on the left instead.
        state = rootReducer(state, actions.layoutMonitors({ 1: { x: 500, y: 0 }, 2: { x: 0, y: 0 } }));
        expect(getCursor(state)?.monitorId).toBe(1);
        // Stack them: the bottom of the pad is now the lower screen.
        state = rootReducer(state, actions.layoutMonitors({ 1: { x: 0, y: 0 }, 2: { x: 0, y: 300 } }));
        expect(getCursor(rootReducer(state, actions.moveMouse({ x: 10, y: 125 })))?.monitorId).toBe(2);
        expect(getCursor(rootReducer(state, actions.moveMouse({ x: 10, y: 5 })))?.monitorId).toBe(1);
    });

    it('snaps the cursor to the nearest screen when it falls in a gap', () => {
        const state = run(twoScreens(), actions.layoutMonitors({ 1: { x: 0, y: 0 }, 2: { x: 600, y: 0 } }), actions.moveMouse({ x: 120, y: 50 }));
        const cursor = getCursor(state);
        expect(cursor).toEqual({ monitorId: 1, x: 379, y: 77 });
    });

    it('runs a different app on each screen and types into the one under the cursor', () => {
        let state = run(twoScreens(), actions.openApp(APP_NOTES, 1), actions.openApp(APP_TYPE_RUSH, 2));
        state = type(state, 'HI');
        expect(state.editorText).toBe('HI');
        state = rootReducer(state, actions.moveMouse({ x: 270, y: 50 }));
        state = type(state, 'X' + KEY_RETURN);
        expect(state.editorText).toBe('HI');
        expect(state.typeRush.status).toBe('playing');
    });

    it('stops a game when its screen is removed, and keeps the mouse on the smaller pad', () => {
        let state = run(twoScreens(), actions.openApp(APP_BUG_HUNT, 2), actions.startBugHunt(), actions.moveMouse({ x: 270, y: 130 }));
        expect(state.bugHunt.status).toBe('playing');
        state = rootReducer(state, actions.removeMonitor(2));
        expect(state.bugHunt.status).toBe('idle');
        expect(state.mousePosition).toEqual({ x: 190, y: 100 });
    });

    it('keeps a game running while another screen still shows it', () => {
        let state = run(twoScreens(), actions.openApp(APP_BUG_HUNT, 1), actions.openApp(APP_BUG_HUNT, 2), actions.startBugHunt());
        state = rootReducer(state, actions.closeApp(1));
        expect(state.bugHunt.status).toBe('playing');
        state = rootReducer(state, actions.closeApp(2));
        expect(state.bugHunt.status).toBe('idle');
    });
});

describe('desk setup', () => {
    it('works without any screen', () => {
        let state = run(booted(), actions.removeMonitor(1));
        expect(state.monitors).toEqual([]);
        expect(getCursor(state)).toBe(null);
        state = run(state, actions.keyPress('A'), actions.mouseClick('left'), actions.mouseClick('right'), actions.moveMouse({ x: 5, y: 5 }));
        expect(state.power).toBe(POWER_ON);
        state = rootReducer(state, actions.addMonitor());
        expect(state.monitors[0]).toEqual({ id: 2, size: 'medium', on: true, mount: 'stand', rotated: false, app: null, x: 0, y: 0 });
        expect(getCursor(state)?.monitorId).toBe(2);
    });

    it('adds and removes items, and unplugs the computer with the tower', () => {
        let state = run(booted(), actions.openApp(APP_BUG_HUNT, 1), actions.startBugHunt(), actions.toggleItem('mug'), actions.toggleItem('nonsense' as never));
        expect(state.items.mug).toBe(false);
        expect(state.power).toBe(POWER_ON);
        state = rootReducer(state, actions.toggleItem('tower'));
        expect(state.power).toBe(POWER_OFF);
        expect(state.bugHunt.status).toBe('idle');
        expect(rootReducer(state, actions.pressPower(900000)).power).toBe(POWER_OFF);
        state = run(state, actions.toggleItem('tower'), actions.pressPower(900000));
        expect(state.power).toBe(POWER_BOOTING);
    });

    it('is only dark when there is a lamp and it is off', () => {
        let state = rootReducer(initialState, actions.toggleLamp());
        expect(isRoomDark(state)).toBe(true);
        expect(isRoomDark(rootReducer(state, actions.toggleItem('lamp')))).toBe(false);
    });

    it('switches desks and remembers where items were dragged', () => {
        let state = run(initialState, actions.setDesk(DESK_STANDING), actions.setDesk('floating' as never), actions.moveItem('mug', { x: 40, y: -10 }));
        expect(state.desk).toBe(DESK_STANDING);
        expect(state.offsets.mug).toEqual({ x: 40, y: -10 });
        expect(rootReducer(state, actions.resetArrangement()).offsets).toEqual({});
    });

    it('rebuilds the same desk from a share link', () => {
        const original = run(
            booted(),
            actions.setDesk(DESK_STANDING), actions.addMonitor(), actions.resizeMonitor(2, 'large'), actions.toggleMonitor(1),
            actions.toggleItem('mug'), actions.toggleItem('speakerLeft'), actions.toggleLamp(), actions.turnKnob('right'),
            actions.mouseClick('right'), actions.moveItem('tower', { x: -120, y: 33 }), actions.moveItem('monitor-2', { x: 10, y: 200 })
        );
        const code = encodeSetup(getSetup(original));
        expect(code).toMatch(/^[A-Za-z0-9_-]+$/);
        const loaded = rootReducer(initialState, actions.loadSetup(readSetupFromHash('#desk=' + code)!));
        expect(getSetup(loaded)).toEqual(getSetup(original));
        expect(loaded.power).toBe(POWER_OFF);
        expect(loaded.monitors.map(monitor => monitor.id)).toEqual([1, 2]);
        expect(loaded.nextMonitorId).toBe(3);
    });

    it('rejects or repairs links that are not valid', () => {
        expect(decodeSetup('not base64 !!')).toBe(null);
        expect(decodeSetup(btoa('[1,2]'))).toBe(null);
        expect(decodeSetup(btoa(JSON.stringify({ v: 99 })))).toBe(null);
        expect(readSetupFromHash('#other=abc')).toBe(null);
        const hostile = decodeSetup(btoa(JSON.stringify({
            v: 1, d: 'x', i: 'nope', o: [[1e99, 'a'], null],
            m: [[9, 1, null, {}], 'x', [0, 0, 5, 5], [1, 1, 0, 0], [2, 1, 0, 0]], l: 0, w: 77, s: [-1, 2.5],
        })));
        expect(hostile).not.toBe(null);
        if (!hostile) {
            return;
        }
        expect(hostile.desk).toBe(DESK_NORMAL);
        expect(hostile.items.tower).toBe(true);
        expect(hostile.offsets.tower).toEqual({ x: 5000, y: 0 });
        expect(hostile.offsets.mug).toEqual({ x: 0, y: 0 });
        expect(hostile.monitors).toEqual([
            { size: 'medium', on: true, mount: 'stand', rotated: false, offset: { x: 0, y: 0 } },
            { size: 'small', on: false, mount: 'stand', rotated: false, offset: { x: 5, y: 5 } },
        ]);
        expect(hostile.wallpaper).toBe(0);
        expect(hostile.volume).toEqual({ left: 2, right: 2 });
        const state = rootReducer(initialState, actions.loadSetup(hostile));
        expect(state.monitors.length).toBe(2);
    });
});

describe('remembering the desk', () => {
    const busy = () => {
        let state = run(
            booted(),
            actions.addMonitor(), actions.resizeMonitor(2, 'large'), actions.setDesk(DESK_STANDING),
            actions.toggleItem('mug'), actions.moveItem('tower', { x: -30, y: 12 }), actions.moveItem('monitor-2', { x: 5, y: 80 }),
            actions.openApp(APP_NOTES, 1), actions.openApp(APP_BUG_HUNT, 2), actions.startBugHunt(), actions.squashBug(),
            actions.gameTick(), actions.toggleLamp(), actions.turnKnob('left'), actions.sipCoffee()
        );
        state = type(state, 'REMEMBER ME');
        return rootReducer(state, actions.moveMouse({ x: 33, y: 44 }));
    };

    it('brings back everything that was on the desk', () => {
        const before = busy();
        const after = rootReducer(initialState, actions.restoreState(parseSavedState(serializeState(before))!));
        // Everything except what only matters in the moment.
        const lasting = (state: DeskState) => ({ ...state, powerPresses: [], click: { id: 0 }, keyHistory: [], sound: { id: 0, name: null } });
        expect(lasting(after)).toEqual(lasting(before));
        expect(after.power).toBe(POWER_ON);
        expect(after.editorText).toBe('REMEMBER ME');
        expect(after.bugHunt).toEqual(before.bugHunt);
        expect(after.bugHunt.status).toBe('playing');
    });

    it('ignores storage that is not a saved desk', () => {
        expect(parseSavedState(null)).toBe(null);
        expect(parseSavedState('')).toBe(null);
        expect(parseSavedState('{broken')).toBe(null);
        expect(parseSavedState('[1]')).toBe(null);
        expect(parseSavedState(JSON.stringify({ version: 99, state: {} }))).toBe(null);
    });

    it('repairs damaged or outdated values instead of breaking the desk', () => {
        const repaired = parseSavedState(JSON.stringify({ version: 1, state: {
            power: 'on', seed: 'x', mousePosition: { x: 9999, y: -5 },
            monitors: [{ id: 1, size: 'huge', on: 'yes', app: 'virus', x: null, y: 1e99 }, { id: 1 }, 'nope', { id: 2 }, { id: 3 }, { id: 4 }],
            nextMonitorId: 1, desk: 'floating', items: { mug: 'no', lamp: false }, offsets: { tower: { x: 1e9, y: 'a' }, evil: { x: 1, y: 1 }, mug: 5 },
            wallpaper: 12, editorText: 42, partyMode: 'yes', bugHunt: { status: 'playing', timeLeft: 10, bug: { x: 7, y: -1 } },
            typeRush: { status: 'playing', timeLeft: 5, word: 'HACKED', best: 4 }, volume: { left: 9 }, coffee: -3, caffeine: 'lots',
        } }));
        expect(repaired).not.toBe(null);
        if (!repaired) {
            return;
        }
        expect(repaired.monitors).toEqual([
            { id: 1, size: 'medium', on: true, mount: 'stand', rotated: false, app: null, x: 0, y: 10000 },
            { id: 2, size: 'medium', on: true, mount: 'stand', rotated: false, app: null, x: 0, y: 0 },
            { id: 3, size: 'medium', on: true, mount: 'stand', rotated: false, app: null, x: 0, y: 0 },
        ]);
        expect(repaired.nextMonitorId).toBe(4);
        expect(repaired.mousePosition).toEqual({ x: 350, y: 0 });
        expect(repaired.desk).toBe(DESK_NORMAL);
        expect(repaired.items.mug).toBe(true);
        expect(repaired.items.lamp).toBe(false);
        expect(repaired.offsets).toEqual({ tower: { x: 10000, y: 0 } });
        expect(repaired.wallpaper).toBe(3);
        expect(repaired.editorText).toBe('');
        expect(repaired.partyMode).toBe(false);
        // No screen shows the games, so they cannot be running.
        expect(repaired.bugHunt.status).toBe('idle');
        expect(repaired.typeRush).toEqual({ status: 'idle', score: 0, best: 4, timeLeft: 0, word: '', typed: '' });
        expect(repaired.volume).toEqual({ left: 3, right: 2 });
        expect(repaired.coffee).toBe(0);
        expect(repaired.caffeine).toBe(0);
        // The repaired state is one the reducer can work with.
        expect(getCursor(run(repaired, actions.keyPress('A'), actions.mouseClick('left')))).not.toBe(null);
    });

    it('switches the computer off when the tower is gone, and closes apps unless it is on', () => {
        const noTower = parseSavedState(serializeState({ ...busy(), items: { ...busy().items, tower: false } }));
        expect(noTower?.power).toBe(POWER_OFF);
        expect(noTower?.monitors.map(monitor => monitor.app)).toEqual([null, null]);
        expect(noTower?.bugHunt.status).toBe('idle');
        expect(noTower?.editorText).toBe('REMEMBER ME');
    });

    it('starts over on request', () => {
        const state = rootReducer(busy(), actions.resetDesk());
        expect({ ...state, sound: initialState.sound }).toEqual(initialState);
    });
});

describe('keyboard and laptop', () => {
    it('changes the type and the language of the keyboard separately', () => {
        let state = run(initialState, actions.setKeyboard({ type: 'retro' }), actions.setKeyboard({ language: 'de' }));
        expect(state.keyboard).toEqual({ type: 'retro', language: 'de' });
        state = rootReducer(state, actions.setKeyboard({ type: 'steam' as never, language: 'xx' as never }));
        expect(state.keyboard).toEqual({ type: 'retro', language: 'de' });
    });

    it('gives every language its own keys, all of them distinct', () => {
        const keys = (language: Parameters<typeof getKeyRows>[0]) => getKeyRows(language).flat();
        expect(keys('de').map(key => key.value)).toEqual(expect.arrayContaining(['Z', 'Ü', 'Ö', 'Ä', 'ß']));
        expect(keys('fr')[11].value + keys('fr')[12].value).toBe('AZ');
        expect(keys('es').map(key => key.value)).toContain('Ñ');
        expect(keys('de').find(key => key.accent === 'delete')?.label).toBe('löschen');
        (['en', 'de', 'fr', 'es'] as const).forEach(language => {
            const values = keys(language).map(key => key.value);
            expect(new Set(values).size).toBe(values.length);
            // The easter eggs must stay typeable.
            expect(values).toEqual(expect.arrayContaining(['P', 'A', 'R', 'T', 'Y', 'B']));
        });
    });

    it('types the extra letters of a language into the note', () => {
        const state = type(run(booted(), actions.openApp(APP_NOTES, 1)), 'GRÜßE');
        expect(state.editorText).toBe('GRÜßE');
    });

    it('adds the laptop as one more screen, next to up to three monitors', () => {
        let state = run(booted(), actions.addMonitor(), actions.addMonitor(), actions.toggleItem('laptop'), actions.addMonitor());
        expect(state.monitors.map(monitor => monitor.id)).toEqual([1, 2, 3, LAPTOP_ID]);
        expect(state.monitors[3]).toEqual(expect.objectContaining({ size: 'laptop', on: true, app: null }));
        // Its screen cannot be handled like a monitor.
        state = run(state, actions.removeMonitor(LAPTOP_ID), actions.resizeMonitor(LAPTOP_ID, 'large'), actions.toggleMonitor(LAPTOP_ID), actions.resizeMonitor(1, 'laptop'));
        expect(state.monitors[3]).toEqual(expect.objectContaining({ id: LAPTOP_ID, size: 'laptop', on: true }));
        expect(state.monitors[0].size).toBe('medium');
        // It runs apps like any other screen, and takes them with it when it goes.
        state = run(state, actions.openApp(APP_BUG_HUNT, LAPTOP_ID), actions.startBugHunt());
        expect(state.bugHunt.status).toBe('playing');
        state = rootReducer(state, actions.toggleItem('laptop'));
        expect(state.items.laptop).toBe(false);
        expect(state.monitors.map(monitor => monitor.id)).toEqual([1, 2, 3]);
        expect(state.bugHunt.status).toBe('idle');
    });

    it('can be the only screen', () => {
        const state = run(booted(), actions.removeMonitor(1), actions.toggleItem('laptop'), actions.toggleItem('laptopStand'));
        expect(state.items.laptopStand).toBe(true);
        expect(getCursor(state)?.monitorId).toBe(LAPTOP_ID);
    });

    it('shares and remembers the keyboard and the laptop', () => {
        const original = run(
            booted(), actions.setKeyboard({ type: 'slim', language: 'fr' }), actions.toggleItem('laptop'),
            actions.toggleItem('laptopStand'), actions.moveItem('laptop', { x: 12, y: -8 }), actions.openApp(APP_NOTES, LAPTOP_ID)
        );
        const linked = rootReducer(initialState, actions.loadSetup(readSetupFromHash('#desk=' + encodeSetup(getSetup(original)))!));
        expect(getSetup(linked)).toEqual(getSetup(original));
        expect(linked.monitors.map(monitor => monitor.id)).toEqual([1, LAPTOP_ID]);
        expect(linked.nextMonitorId).toBe(2);

        const remembered = parseSavedState(serializeState(original));
        expect(remembered?.keyboard).toEqual({ type: 'slim', language: 'fr' });
        expect(remembered?.monitors).toEqual(original.monitors);
        expect(remembered?.offsets.laptop).toEqual({ x: 12, y: -8 });
        // The sticky note is not a shop item, but where it was moved to is remembered too.
        expect(parseSavedState(serializeState(rootReducer(original, actions.moveItem('note', { x: 4, y: 6 }))))?.offsets.note).toEqual({ x: 4, y: 6 });
    });

    it('reads links and saved desks from before the keyboard and the laptop existed', () => {
        const oldLink = decodeSetup(btoa(JSON.stringify({ v: 1, d: 0, i: [1, 1, 1, 1, 1, 1, 1, 1], o: [], m: [[1, 1, 0, 0]], l: 1, w: 0, s: [2, 2] })));
        expect(oldLink?.keyboard).toEqual({ type: 'mechanical', language: 'en' });
        expect(oldLink?.items.laptop).toBe(false);
        expect(oldLink?.items.mug).toBe(true);

        const saved = JSON.parse(serializeState(booted()));
        delete saved.state.keyboard;
        delete saved.state.items.laptop;
        delete saved.state.items.laptopStand;
        const oldSave = parseSavedState(JSON.stringify(saved));
        expect(oldSave?.keyboard).toEqual({ type: 'mechanical', language: 'en' });
        expect(oldSave?.items.laptop).toBe(false);
        expect(oldSave?.monitors.map(monitor => monitor.id)).toEqual([1]);
    });

    it('keeps the laptop and its screen in step when reading a saved desk', () => {
        const saved = JSON.parse(serializeState(run(booted(), actions.toggleItem('laptop'))));
        saved.state.monitors = saved.state.monitors.filter((monitor: { id: number }) => monitor.id !== LAPTOP_ID);
        expect(parseSavedState(JSON.stringify(saved))?.monitors.map(monitor => monitor.id)).toEqual([1, LAPTOP_ID]);

        const orphan = JSON.parse(serializeState(run(booted(), actions.toggleItem('laptop'))));
        orphan.state.items.laptop = false;
        expect(parseSavedState(JSON.stringify(orphan))?.monitors.map(monitor => monitor.id)).toEqual([1]);
    });
});

describe('watching Redux work', () => {
    const inspect = (state: DeskState, action: Action) => inspectAction(action, state, rootReducer(state, action));

    it('follows a key press from the keyboard to the screen that shows the note and to the speakers', () => {
        const state = run(booted(), actions.addMonitor(), actions.openApp(APP_NOTES, 1));
        const result = inspect(state, actions.keyPress('A'));
        expect(result.source).toBe('keyboard');
        expect(result.receivers).toEqual(['speakerLeft', 'speakerRight', 'display-1']);
        expect(result.changed).toEqual(expect.arrayContaining(['editorText', 'keyHistory', 'sound']));
        // The second screen does not show the note, so it has nothing to re-render for.
        expect(result.receivers).not.toContain('display-2');
    });

    it('knows that a device only re-renders when what it reads has changed', () => {
        // The computer is off: the key press changes nothing at all.
        expect(inspect(initialState, actions.keyPress('A'))).toEqual({ source: 'keyboard', receivers: [], changed: [] });
        // The mouse reads its own position from the store, and so does the screen under the cursor.
        expect(inspect(booted(), actions.moveMouse({ x: 10, y: 10 })).receivers).toEqual(['mouse', 'display-1']);
        expect(inspect(initialState, actions.moveMouse({ x: 10, y: 10 })).receivers).toEqual(['mouse']);
        expect(inspect(initialState, actions.toggleLamp())).toEqual({ source: 'lamp', receivers: ['lamp'], changed: ['lampOn'] });
        expect(inspect(initialState, actions.turnKnob('right'))).toEqual({ source: 'speakerRight', receivers: ['speakerRight'], changed: ['volume'] });
    });

    it('tells apart the devices, the screens, the timers and the menu as sources', () => {
        const state = run(booted(), actions.toggleItem('laptop'), actions.openApp(APP_BUG_HUNT, LAPTOP_ID), actions.moveMouse({ x: 270, y: 60 }));
        expect(getCursor(state)?.monitorId).toBe(LAPTOP_ID);
        expect(inspect(state, actions.startBugHunt()).source).toBe('display-0');
        expect(inspect(state, actions.closeApp(LAPTOP_ID)).source).toBe('display-0');
        expect(inspect(state, actions.gameTick()).source).toBe('timers');
        expect(inspect(state, actions.setDesk(DESK_STANDING))).toEqual({ source: 'menu', receivers: [], changed: ['desk'] });
        expect(inspect(state, actions.pressPower(900000)).receivers).toEqual(expect.arrayContaining(['tower', 'display-1', 'display-0']));
        expect(['display-0', 'display-3', 'speakerLeft', 'timers'].map(getNodeLabel)).toEqual(['laptop', 'screen 3', 'left speaker', 'timers middleware']);
    });

    it('leaves out devices that are not on the desk', () => {
        const state = run(booted(), actions.toggleItem('speakerLeft'));
        expect(inspect(state, actions.keyPress('A')).receivers).toEqual(['speakerRight']);
    });

    it('logs actions, counting repeats on one line', () => {
        clearLog();
        const heard: string[] = [];
        const stop = onAction(entry => heard.push(`${entry.type} x${entry.count}`));
        const move = { source: 'mouse', receivers: ['mouse'], changed: ['mousePosition'] };
        recordAction('MOVE_MOUSE', { x: 1, y: 1 }, move);
        recordAction('MOVE_MOUSE', { x: 2, y: 2 }, move);
        recordAction('TOGGLE_LAMP', undefined, { source: 'lamp', receivers: ['lamp'], changed: ['lampOn'] });
        recordAction('MOVE_MOUSE', { x: 3, y: 3 }, move);
        stop();
        recordAction('TOGGLE_LAMP', undefined, { source: 'lamp', receivers: ['lamp'], changed: ['lampOn'] });

        expect(getLogEntries().map(entry => [entry.type, entry.count, entry.payload])).toEqual([
            ['MOVE_MOUSE', 2, '{"x":2,"y":2}'], ['TOGGLE_LAMP', 1, ''], ['MOVE_MOUSE', 1, '{"x":3,"y":3}'], ['TOGGLE_LAMP', 1, ''],
        ]);
        expect(heard).toEqual(['MOVE_MOUSE x1', 'MOVE_MOUSE x2', 'TOGGLE_LAMP x1', 'MOVE_MOUSE x1']);
        recordAction('RESTORE_STATE', { state: 'x'.repeat(500) }, { source: 'page', receivers: [], changed: [] });
        expect(getLogEntries()[4].payload.length).toBeLessThan(100);
        clearLog();
        expect(getLogEntries()).toEqual([]);
    });

    it('remembers how the connections are shown, and keeps that when a link is opened', () => {
        let state = run(initialState, actions.setConnections('wireless'), actions.setConnections('telepathy' as never), actions.toggleLog());
        expect(state.inspector).toEqual({ connections: 'wireless', log: true });
        expect(parseSavedState(serializeState(state))?.inspector).toEqual({ connections: 'wireless', log: true });
        state = rootReducer(state, actions.loadSetup(decodeSetup(encodeSetup(getSetup(initialState)))!));
        expect(state.inspector).toEqual({ connections: 'wireless', log: true });
        const old = JSON.parse(serializeState(initialState));
        delete old.state.inspector;
        expect(parseSavedState(JSON.stringify(old))?.inspector).toEqual({ connections: 'cables', log: false });
    });
});

describe('choosing the desk, decorations and how the screens are mounted', () => {
    it('changes the colour and the size of the desk separately', () => {
        let state = run(initialState, actions.setDeskLook({ color: 'walnut' }), actions.setDeskLook({ size: 'large' }));
        expect([state.deskColor, state.deskSize]).toEqual(['walnut', 'large']);
        state = rootReducer(state, actions.setDeskLook({ color: 'glitter' as never, size: 'huge' as never }));
        expect([state.deskColor, state.deskSize]).toEqual(['walnut', 'large']);
    });

    it('adds decorations without them taking part in Redux', () => {
        const state = run(booted(), actions.toggleItem('plant'), actions.toggleItem('books'));
        expect([state.items.plant, state.items.cactus, state.items.books]).toEqual([true, false, true]);
        expect(initialState.items.plant).toBe(false);
        expect(inspectAction(actions.toggleItem('cactus'), state, rootReducer(state, actions.toggleItem('cactus'))).receivers).toEqual([]);
    });

    it('puts a monitor on an arm and turns it upright, which changes where the cursor can go', () => {
        let state = run(booted(), actions.setMonitorMount(1, 'arm'), actions.setMonitorMount(1, 'ceiling' as never), actions.rotateMonitor(1));
        expect(state.monitors[0]).toEqual(expect.objectContaining({ mount: 'arm', rotated: true }));
        // Upright, a medium screen is 200 wide and 380 high.
        state = rootReducer(state, actions.moveMouse({ x: 190, y: 100 }));
        expect(getCursor(state)).toEqual({ monitorId: 1, x: 199, y: 379 });
        state = rootReducer(state, actions.rotateMonitor(1));
        expect(getCursor(state)).toEqual({ monitorId: 1, x: 379, y: 199 });
    });

    it('does not mount or rotate the laptop', () => {
        const state = run(booted(), actions.toggleItem('laptop'), actions.setMonitorMount(LAPTOP_ID, 'arm'), actions.rotateMonitor(LAPTOP_ID));
        expect(state.monitors[1]).toEqual(expect.objectContaining({ id: LAPTOP_ID, mount: 'stand', rotated: false }));
    });

    it('shares and remembers all of it', () => {
        const original = run(
            booted(), actions.setDeskLook({ color: 'blush', size: 'small' }), actions.addMonitor(), actions.setMonitorMount(2, 'arm'),
            actions.rotateMonitor(2), actions.toggleItem('plant'), actions.toggleItem('frame'), actions.moveItem('plant', { x: 9, y: 3 })
        );
        const linked = rootReducer(initialState, actions.loadSetup(readSetupFromHash('#desk=' + encodeSetup(getSetup(original)))!));
        expect(getSetup(linked)).toEqual(getSetup(original));
        expect(linked.monitors[1]).toEqual(expect.objectContaining({ mount: 'arm', rotated: true }));

        const remembered = parseSavedState(serializeState(original));
        expect([remembered?.deskColor, remembered?.deskSize]).toEqual(['blush', 'small']);
        expect(remembered?.monitors).toEqual(original.monitors);
        expect(remembered?.items.plant).toBe(true);
    });

    it('reads links and saved desks from before any of this existed', () => {
        const oldLink = decodeSetup(btoa(JSON.stringify({ v: 1, d: 0, i: [1, 1, 1, 1, 1, 1, 1, 1, 1, 0], o: [], m: [[2, 1, 0, 0]], l: 1, w: 0, s: [2, 2], k: [0, 0] })));
        expect([oldLink?.deskColor, oldLink?.deskSize]).toEqual(['oak', 'medium']);
        expect(oldLink?.monitors[0]).toEqual({ size: 'large', on: true, mount: 'stand', rotated: false, offset: { x: 0, y: 0 } });
        expect([oldLink?.items.laptop, oldLink?.items.plant]).toEqual([true, false]);

        const saved = JSON.parse(serializeState(booted()));
        delete saved.state.deskColor;
        delete saved.state.deskSize;
        delete saved.state.monitors[0].mount;
        delete saved.state.monitors[0].rotated;
        const oldSave = parseSavedState(JSON.stringify(saved));
        expect([oldSave?.deskColor, oldSave?.deskSize]).toEqual(['oak', 'medium']);
        expect(oldSave?.monitors[0]).toEqual(expect.objectContaining({ mount: 'stand', rotated: false }));
    });
});

describe('a laptop instead of a tower', () => {
    const laptopOnly = () => run(initialState, actions.toggleItem('laptop'), actions.toggleItem('tower'));

    it('runs the whole setup from the laptop', () => {
        let state = laptopOnly();
        expect([state.items.tower, state.items.laptop]).toEqual([false, true]);
        // There is no tower, so its button does nothing; the laptop's does.
        expect(rootReducer(state, actions.pressPower(100000, 'tower')).power).toBe(POWER_OFF);
        state = run(state, actions.pressPower(100000, 'laptop'), actions.bootComplete(), actions.openApp(APP_NOTES, 1));
        expect(state.power).toBe(POWER_ON);
        expect(type(state, 'HI').editorText).toBe('HI');
    });

    it('keeps running when the tower is removed while a laptop is there', () => {
        let state = run(booted(), actions.toggleItem('laptop'), actions.openApp(APP_NOTES, 1), actions.toggleItem('tower'));
        expect(state.power).toBe(POWER_ON);
        expect(state.monitors[0].app).toBe(APP_NOTES);
        // Taking the laptop away as well leaves no computer.
        state = rootReducer(state, actions.toggleItem('laptop'));
        expect(state.power).toBe(POWER_OFF);
        expect(state.monitors.map(monitor => monitor.app)).toEqual([null]);
        expect(rootReducer(state, actions.pressPower(900000, 'laptop')).power).toBe(POWER_OFF);
    });

    it('still switches off when the only computer, the tower, is removed', () => {
        expect(run(booted(), actions.toggleItem('tower')).power).toBe(POWER_OFF);
    });

    it('lets either power button switch the same computer', () => {
        const state = run(booted(), actions.toggleItem('laptop'), actions.pressPower(500000, 'laptop'));
        expect(state.power).toBe(POWER_SHUTTING_DOWN);
    });

    it('shows the laptop as the one that dispatched', () => {
        const state = laptopOnly();
        const result = inspectAction(actions.pressPower(100000, 'laptop'), state, rootReducer(state, actions.pressPower(100000, 'laptop')));
        expect(result.source).toBe('display-0');
        expect(result.receivers).toEqual(expect.arrayContaining(['display-0', 'display-1']));
    });

    it('comes back switched on after a visit with only a laptop', () => {
        const state = run(laptopOnly(), actions.pressPower(100000, 'laptop'), actions.bootComplete());
        expect(parseSavedState(serializeState(state))?.power).toBe(POWER_ON);
        const none = JSON.parse(serializeState(state));
        none.state.items.laptop = false;
        expect(parseSavedState(JSON.stringify(none))?.power).toBe(POWER_OFF);
    });
});

describe('touching a screen', () => {
    it('puts the mouse where the cursor ends up under the finger, on any screen and arrangement', () => {
        let state = run(
            booted(), actions.addMonitor(), actions.resizeMonitor(2, 'large'), actions.rotateMonitor(2), actions.toggleItem('laptop'),
            actions.layoutMonitors({ 1: { x: 0, y: 120 }, 2: { x: 430, y: 0 }, 0: { x: 760, y: 300 } })
        );
        const touches: [number, { x: number; y: number }][] = [
            [1, { x: 0, y: 0 }], [1, { x: 379, y: 199 }], [1, { x: 123, y: 45 }],
            [2, { x: 10, y: 400 }], [2, { x: 239, y: 459 }], [LAPTOP_ID, { x: 150, y: 90 }], [LAPTOP_ID, { x: 299, y: 179 }],
        ];
        touches.forEach(([monitorId, point]) => {
            const position = getMousePositionFor(state, monitorId, point)!;
            state = rootReducer(state, actions.moveMouse(position));
            expect(getCursor(state)).toEqual({ monitorId, ...point });
        });
        // A touch outside the picture counts as its edge, and an unknown screen as nothing.
        expect(getCursor(rootReducer(state, actions.moveMouse(getMousePositionFor(state, 1, { x: -50, y: 900 })!)))).toEqual({ monitorId: 1, x: 0, y: 199 });
        expect(getMousePositionFor(state, 99, { x: 1, y: 1 })).toBe(null);
    });
});

describe('spilling the coffee', () => {
    const typing = () => run(booted(), actions.openApp(APP_NOTES, 1));

    it('empties the mug over the desk, and then the keyboard does not type', () => {
        let state = type(typing(), 'A');
        state = rootReducer(state, actions.spillCoffee());
        expect([state.spill, state.coffee]).toEqual([true, 0]);
        state = type(state, 'BC');
        expect(state.editorText).toBe('A');
        expect(state.sound.name).toBe('error');
        // The mouse is not bothered by coffee.
        expect(rootReducer(state, actions.mouseClick('left')).click.id).toBe(1);
    });

    it('works again once it has been wiped, from either end', () => {
        const spilled = run(typing(), actions.spillCoffee());
        expect(type(rootReducer(spilled, actions.wipeSpill('keyboard')), 'OK').editorText).toBe('OK');
        expect(type(rootReducer(spilled, actions.wipeSpill('mug')), 'OK').editorText).toBe('OK');
        expect(rootReducer(initialState, actions.wipeSpill('mug'))).toBe(initialState);
    });

    it('needs coffee in a mug that is on the desk, and only happens once', () => {
        const empty = run(initialState, actions.sipCoffee(), actions.sipCoffee(), actions.sipCoffee());
        expect(rootReducer(empty, actions.spillCoffee()).spill).toBe(false);
        expect(run(initialState, actions.toggleItem('mug'), actions.spillCoffee()).spill).toBe(false);
        const spilled = rootReducer(initialState, actions.spillCoffee());
        expect(rootReducer(spilled, actions.spillCoffee())).toBe(spilled);
    });

    it('leaves the mug lying until the coffee is wiped, then it can be refilled', () => {
        let state = run(initialState, actions.spillCoffee(), actions.sipCoffee());
        expect([state.spill, state.coffee, state.caffeine]).toEqual([true, 0, 0]);
        state = run(state, actions.wipeSpill('mug'), actions.sipCoffee());
        expect([state.spill, state.coffee]).toEqual([false, 3]);
    });

    it('shows the mug changing what the keyboard does', () => {
        const state = typing();
        const spilling = inspectAction(actions.spillCoffee(), state, rootReducer(state, actions.spillCoffee()));
        expect(spilling).toEqual({ source: 'mug', receivers: ['keyboard', 'mug'], changed: ['coffee', 'spill'] });
        const spilled = rootReducer(state, actions.spillCoffee());
        const wiping = inspectAction(actions.wipeSpill('keyboard'), spilled, rootReducer(spilled, actions.wipeSpill('keyboard')));
        expect(wiping).toEqual({ source: 'keyboard', receivers: ['keyboard', 'mug'], changed: ['spill'] });
    });

    it('is still there after coming back', () => {
        expect(parseSavedState(serializeState(rootReducer(initialState, actions.spillCoffee())))?.spill).toBe(true);
        const old = JSON.parse(serializeState(initialState));
        delete old.state.spill;
        expect(parseSavedState(JSON.stringify(old))?.spill).toBe(false);
    });
});
