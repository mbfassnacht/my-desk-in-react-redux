import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { AnimationEvent } from "react";
import { ThemeProvider } from "styled-components";
import type { DefaultTheme } from "styled-components";
import { layoutMonitors } from "../../actions/index";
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

// Where each picture stands on the desk, relative to the top left one. Returns
// null when the screens on the page are not the ones in the store (yet).
function measureMonitors(desk: HTMLElement, monitors: MonitorState[]): Record<number, Point> | null {
    const screens = Array.from(desk.querySelectorAll<HTMLElement>("[data-monitor-id]")).map(screen => {
        const rect = screen.getBoundingClientRect();
        return {
            id: Number(screen.dataset.monitorId),
            x: Math.round(rect.left + screen.clientLeft),
            y: Math.round(rect.top + screen.clientTop),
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
    const latest = useRef({ monitors, rolling: false });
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
        });
    }, [dispatch]);

    // Anything that changes the desk can move the screens around, so measure after every render.
    useEffect(() => {
        latest.current = { monitors, rolling };
        scheduleMeasure();
    });

    useEffect(() => {
        window.addEventListener("resize", scheduleMeasure);
        return () => {
            window.removeEventListener("resize", scheduleMeasure);
            cancelAnimationFrame(measureFrame.current);
        };
    }, [scheduleMeasure]);

    const stopRolling = (event: AnimationEvent<HTMLDivElement>) => {
        // Animations of the devices bubble up here too.
        if (event.target === event.currentTarget) {
            setRolling(false);
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <S.PageStyle />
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
                onAnimationEnd={stopRolling}
            >
                <S.Wall>
                    <S.WallDecor>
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
                    <S.Row $back>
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
                            {items.mug && <DeskItem itemId="mug"><Mug /></DeskItem>}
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
        </ThemeProvider>
    );
}
