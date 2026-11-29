import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { AnimationEvent, CSSProperties } from "react";
import { ThemeProvider } from "styled-components";
import type { DefaultTheme } from "styled-components";
import { layoutMonitors, spillCoffee } from "../../actions/index";
import { DESK_STANDING, NOTE_ITEM_ID, getDeskPalette, getDeskWidth, monitorItemId } from "../../constants/desk";
import { getExternalMonitors } from "../../constants/monitors";
import { isRoomDark } from "../../selectors/monitors";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { MonitorState, Point } from "../../types";
import Camera from "../camera/Camera";
import Connections, { STORE_NODE } from "../connections/Connections";
import { Books, Cactus, Frame, Plant } from "../decor/Decor";
import DeskItem from "../deskItem/DeskItem";
import Keyboard from "../keyboard/Keyboard";
import Lamp from "../lamp/Lamp";
import Laptop from "../laptop/Laptop";
import Monitor from "../monitor/Monitor";
import Mouse from "../mouse/Mouse";
import Mug from "../mug/Mug";
import Speaker from "../speaker/Speaker";
import Tower from "../tower/Tower";
import { reduxColorOnDark } from "../theme";
import * as S from "./Desk.styles";
import { DeskScaleContext, getShownScale } from "./scale";

// How far below the sign the highest thing on the desk sits.
const CLEARANCE_UNDER_SIGN = 20;

// Dragging moves an item on the page, but the place the layout gave it stays
// reserved. Once the items of a whole line have been dragged down, that line is
// an empty band of wall between the sign and everything else. This measures how
// much of such a band there is, so the rows can be pulled up by that much.
function measureEmptyWall(desk: HTMLElement) {
    const decor = desk.querySelector<HTMLElement>("[data-wall-decor]");
    const backRow = desk.querySelector<HTMLElement>("[data-lift]");
    const items = Array.from(desk.querySelectorAll<HTMLElement>(".react-draggable"));
    if (!decor || !backRow || items.length === 0) {
        return 0;
    }
    const scale = getShownScale(desk);
    // How far the rows are pulled up right now. Read from the page and not from
    // the state: the pull is animated, so in between it is only partly there.
    const pulledUp = -parseFloat(getComputedStyle(backRow).marginTop) || 0;
    const highest = Math.min(...items.map(item => item.getBoundingClientRect().top));
    const gap = (highest - decor.getBoundingClientRect().bottom) / scale + pulledUp;
    return Math.max(0, Math.round(gap - CLEARANCE_UNDER_SIGN));
}

// How far a shadow falls sideways when the lamp stands at the very end of the desk.
const LONGEST_SHADOW = 18;

// Where the lamp stands along the desk: -1 at the left end, 0 in the middle, 1
// at the right end. Shadows fall the other way.
function measureLampSide(desk: HTMLElement, deskWidth: number) {
    const lamp = desk.querySelector<HTMLElement>('[data-node="lamp"]');
    if (!lamp) {
        return 0;
    }
    const scale = getShownScale(desk);
    const deskRect = desk.getBoundingClientRect();
    const lampRect = lamp.getBoundingClientRect();
    const fromMiddle = (lampRect.left + lampRect.width / 2 - (deskRect.left + deskRect.width / 2)) / scale;
    return Math.round(Math.max(-1, Math.min(1, fromMiddle / (deskWidth / 2))) * 10) / 10;
}

// How much wall shows to the left and right of the desk before the scene starts to shrink.
const ROOM_BESIDE_DESK = 120;

// Where each picture stands on the desk, relative to the top left one. Returns
// null when the screens on the page are not the ones in the store (yet).
function measureMonitors(desk: HTMLElement, monitors: MonitorState[]): Record<number, Point> | null {
    // On a small screen the desk is shown scaled down; the store wants real sizes.
    const scale = getShownScale(desk);
    const screens = Array.from(desk.querySelectorAll<HTMLElement>("[data-monitor-id]")).map(screen => {
        const rect = screen.getBoundingClientRect();
        return {
            id: Number(screen.dataset.monitorId),
            x: Math.round(rect.left / scale + screen.clientLeft),
            y: Math.round(rect.top / scale + screen.clientTop),
        };
    });
    if (screens.length === 0 || screens.length !== monitors.length) {
        return null;
    }

    const left = Math.min(...screens.map(screen => screen.x));
    const top = Math.min(...screens.map(screen => screen.y));
    const positions: Record<number, Point> = {};
    let changed = false;
    screens.forEach(screen => {
        const position = { x: screen.x - left, y: screen.y - top };
        const monitor = monitors.find(candidate => candidate.id === screen.id);
        positions[screen.id] = position;
        changed = changed || !monitor || monitor.x !== position.x || monitor.y !== position.y;
    });

    return changed ? positions : null;
}

export default function Desk() {
    const barrelRolls = useAppSelector(state => state.barrelRolls);
    const dark = useAppSelector(isRoomDark);
    const desk = useAppSelector(state => state.desk);
    const deskColor = useAppSelector(state => state.deskColor);
    const deskSize = useAppSelector(state => state.deskSize);
    const items = useAppSelector(state => state.items);
    const monitors = useAppSelector(state => state.monitors);
    const party = useAppSelector(state => state.partyMode);
    const connected = useAppSelector(state => state.inspector.connections !== "off");
    // Not rendered here, but moving an item can move a screen, which has to be measured.
    useAppSelector(state => state.offsets);
    const dispatch = useAppDispatch();

    const root = useRef<HTMLDivElement>(null);
    const measureFrame = useRef(0);
    const latest = useRef({ monitors, rolling: false, deskWidth: 0 });
    const [lampSide, setLampSide] = useState(0);
    // How far the rows are pulled up over wall that nothing stands in front of any more.
    const [lift, setLift] = useState(0);
    const pointerDown = useRef(false);
    const [rolling, setRolling] = useState(false);
    const [seenRolls, setSeenRolls] = useState(barrelRolls);
    const standing = desk === DESK_STANDING;
    // The laptop's own screen is drawn by the laptop.
    const externalMonitors = useMemo(() => getExternalMonitors(monitors), [monitors]);

    // The Konami code bumps barrelRolls: start a roll for every new one.
    if (seenRolls !== barrelRolls) {
        setSeenRolls(barrelRolls);
        setRolling(true);
    }

    const theme = useMemo<DefaultTheme>(() => ({
        dark, party, standing, desk: getDeskPalette(deskColor), deskWidth: getDeskWidth(deskSize),
    }), [dark, party, standing, deskColor, deskSize]);

    // Tells the store where each picture stands on the desk. The cursor then
    // travels between the screens the way they are physically arranged.
    // It waits a frame so the screens have their new size and place first.
    const scheduleMeasure = useCallback(() => {
        cancelAnimationFrame(measureFrame.current);
        measureFrame.current = requestAnimationFrame(() => {
            // A rolling desk is rotated, which would give nonsense positions.
            if (!root.current || latest.current.rolling) {
                return;
            }
            const positions = measureMonitors(root.current, latest.current.monitors);
            if (positions) {
                dispatch(layoutMonitors(positions));
            }
            setLampSide(measureLampSide(root.current, latest.current.deskWidth));
            // Not in the middle of a drag: the desk must not move under the pointer.
            if (!pointerDown.current) {
                setLift(measureEmptyWall(root.current));
            }
        });
    }, [dispatch]);

    // Anything that changes the desk can move the screens around, so measure after every render.
    useEffect(() => {
        latest.current = { monitors, rolling, deskWidth: theme.deskWidth };
        scheduleMeasure();
    });

    useEffect(() => {
        // When a drag ends, the empty wall it may have left is closed up.
        const press = () => { pointerDown.current = true; };
        const release = () => {
            pointerDown.current = false;
            scheduleMeasure();
        };
        window.addEventListener("resize", scheduleMeasure);
        window.addEventListener("pointerdown", press);
        window.addEventListener("pointerup", release);
        window.addEventListener("pointercancel", release);
        return () => {
            window.removeEventListener("resize", scheduleMeasure);
            window.removeEventListener("pointerdown", press);
            window.removeEventListener("pointerup", release);
            window.removeEventListener("pointercancel", release);
            cancelAnimationFrame(measureFrame.current);
        };
    }, [scheduleMeasure]);

    // The whole scene always fits in the window, so the page never scrolls.
    // It is laid out at least as wide as the desk needs, and is as high as what
    // is on it; when the window is narrower or lower than that, the scene is
    // scaled down. Nothing wraps or collapses, it only gets smaller.
    const designWidth = theme.deskWidth + ROOM_BESIDE_DESK;
    const room = useRef<HTMLDivElement>(null);
    const [fit, setFit] = useState({ scale: 1, width: 0, height: 0 });

    useLayoutEffect(() => {
        const update = () => {
            if (!room.current || !root.current) {
                return;
            }
            const available = {
                width: room.current.clientWidth,
                // The room keeps some space free at the top on small screens.
                height: document.documentElement.clientHeight - parseFloat(getComputedStyle(room.current).paddingTop),
            };
            const scale = Math.min(1, available.width / designWidth, available.height / root.current.offsetHeight);
            // Scaled down, the scene is laid out wider, so that it still spans the window.
            const width = Math.ceil(available.width / scale);
            // Rounded down: a pixel too many would show as a line of wall under the floor.
            const height = Math.floor(root.current.offsetHeight * scale);
            setFit(current => (
                current.scale === scale && current.width === width && current.height === height
                    ? current
                    : { scale, width, height }
            ));
        };

        update();
        // The room changes width with the window, the desk changes height with what is on it.
        const observer = new ResizeObserver(update);
        if (room.current && root.current) {
            observer.observe(room.current);
            observer.observe(root.current);
        }
        // A window that only gets lower does not resize the room.
        window.addEventListener("resize", update);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", update);
        };
    }, [designWidth]);

    const scaled = fit.scale < 1;

    // One light for the whole desk. With the lamp on, shadows fall away from
    // it; with it off there is only a little light left, from no direction;
    // without a lamp the room is lit evenly from above.
    const lampLit = items.lamp && !dark;
    const shadows = {
        "--shadow-x": `${lampLit ? -lampSide * LONGEST_SHADOW : 0}px`,
        "--shadow-strength": dark ? 0.3 : lampLit ? 1 : 0.75,
    } as CSSProperties;

    const stopRolling = (event: AnimationEvent<HTMLDivElement>) => {
        // Animations of the devices bubble up here too.
        if (event.target === event.currentTarget) {
            setRolling(false);
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <S.PageStyle />
            <DeskScaleContext.Provider value={fit.scale}>
                <S.Room ref={room} data-desk-scale={fit.scale} style={scaled ? { height: fit.height } : undefined}>
                    <S.Stage style={scaled ? { width: fit.width, transform: `scale(${fit.scale})` } : undefined}>
                        <S.Root
                            ref={root}
                            $rolling={rolling}
                            data-desk-root
                            data-desk={desk}
                            data-desk-color={deskColor}
                            data-desk-size={deskSize}
                            data-dark={dark}
                            data-party={party}
                            data-rolling={rolling}
                            data-lamp-side={lampSide}
                            style={shadows}
                            onAnimationEnd={stopRolling}
                        >
                            <S.Wall>
                                <S.WallDecor data-wall-decor>
                                    <S.SignColumn>
                                        <S.NeonSign>
                                            <S.NeonReact>React</S.NeonReact>
                                            <S.NeonDot>·</S.NeonDot>
                                            <S.NeonRedux>Redux</S.NeonRedux>
                                        </S.NeonSign>
                                        {connected && (
                                            <S.StoreHub data-node={STORE_NODE}>
                                                STORE
                                                <S.StoreLegend $color={reduxColorOnDark("action")}>action</S.StoreLegend>
                                                <S.StoreLegend $color={reduxColorOnDark("state")}>new state</S.StoreLegend>
                                            </S.StoreHub>
                                        )}
                                    </S.SignColumn>
                                </S.WallDecor>
                                <S.Row $back data-lift={lift} style={{ marginTop: -lift }}>
                                    {items.plant && <DeskItem itemId="plant"><Plant /></DeskItem>}
                                    {items.lamp && <DeskItem itemId="lamp"><Lamp /></DeskItem>}
                                    {items.speakerLeft && <DeskItem itemId="speakerLeft"><Speaker side="left" /></DeskItem>}
                                    {externalMonitors.map((monitor, index) => (
                                        <DeskItem key={monitor.id} itemId={monitorItemId(monitor.id)}>
                                            <S.MonitorStack>
                                                {index === 0 && items.camera && <Camera />}
                                                <Monitor id={monitor.id} />
                                            </S.MonitorStack>
                                        </DeskItem>
                                    ))}
                                    {/* With no screen to sit on, the camera stands on the desk. */}
                                    {externalMonitors.length === 0 && items.camera && (
                                        <DeskItem itemId="camera"><S.CameraStand><Camera /></S.CameraStand></DeskItem>
                                    )}
                                    {items.laptop && <DeskItem itemId="laptop"><Laptop /></DeskItem>}
                                    {items.speakerRight && <DeskItem itemId="speakerRight"><Speaker side="right" /></DeskItem>}
                                    {items.tower && <DeskItem itemId="tower"><Tower /></DeskItem>}
                                    {items.frame && <DeskItem itemId="frame"><Frame /></DeskItem>}
                                </S.Row>
                            </S.Wall>
                            <S.SurfaceBand>
                                <S.Surface>
                                    <S.Row>
                                        <DeskItem itemId={NOTE_ITEM_ID}>
                                            <S.StickyNote data-note-first-steps>
                                                Turn on the tower and the monitor, then drag the mouse!
                                            </S.StickyNote>
                                        </DeskItem>
                                        {items.books && <DeskItem itemId="books"><Books /></DeskItem>}
                                        {/* A mug that is jerked around falls over. */}
                            {items.mug && (
                                <DeskItem itemId="mug" onShake={() => dispatch(spillCoffee())}><Mug /></DeskItem>
                            )}
                                        {items.keyboard && <DeskItem itemId="keyboard"><Keyboard /></DeskItem>}
                                        {items.mouse && <DeskItem itemId="mouse"><Mouse /></DeskItem>}
                                        {items.cactus && <DeskItem itemId="cactus"><Cactus /></DeskItem>}
                                    </S.Row>
                                </S.Surface>
                            </S.SurfaceBand>
                            {/* What holds the desk up: drawers and wooden sides, or a metal lifting frame. */}
                            <S.Base>
                                <S.Frame>
                                    <S.Leg $side="left" />
                                    <S.Leg $side="right" />
                                    {standing ? (
                                        <S.Keypad>
                                            <S.KeypadButton>▲</S.KeypadButton>
                                            <S.KeypadButton>▼</S.KeypadButton>
                                            <S.KeypadHeight>118 cm</S.KeypadHeight>
                                        </S.Keypad>
                                    ) : (
                                        <S.Drawers>
                                            <S.Drawer />
                                            <S.Drawer />
                                            <S.Drawer />
                                        </S.Drawers>
                                    )}
                                </S.Frame>
                                <S.Floor />
                            </S.Base>
                            <Connections desk={root} />
                        </S.Root>
                    </S.Stage>
                </S.Room>
            </DeskScaleContext.Provider>
        </ThemeProvider>
    );
}
