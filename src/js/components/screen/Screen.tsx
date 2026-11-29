import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import { openApp, closeApp } from "../../actions/index";
import {
    POWER_BOOTING, POWER_ON, POWER_SHUTTING_DOWN, POWER_CRASHED,
} from "../../constants/power";
import { APPS } from "../../constants/apps";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { AppId } from "../../types";
import Notes from "../apps/Notes";
import BugHunt from "../apps/BugHunt";
import TypeRush from "../apps/TypeRush";
import CameraApp from "../apps/CameraApp";
import * as S from "./Screen.styles";

const APP_COMPONENTS: Record<AppId, ComponentType> = {
    notes: Notes,
    bugHunt: BugHunt,
    typeRush: TypeRush,
    camera: CameraApp,
};

const BOOT_LINES = [
    "DeskBIOS v1.0",
    "CPU: React 19 @ 60fps",
    "Memory: 640K (should be enough)",
    "Keyboard ... OK",
    "Mouse ... OK",
    "Loading Redux store",
];
const BOOT_LINE_DELAYS = [0, 0.4, 0.8, 1.2, 1.5, 1.9];

const twoDigits = (value: number) => String(value).padStart(2, "0");

function Clock() {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 5000);
        return () => clearInterval(timer);
    }, []);

    return <span>{twoDigits(now.getHours())}:{twoDigits(now.getMinutes())}</span>;
}

// The data-picture attributes make a downloaded picture show the finished boot log.
function BootScreen() {
    return (
        <S.Boot>
            {BOOT_LINES.map((line, index) => (
                <S.BootLine key={line} $delay={BOOT_LINE_DELAYS[index]} data-picture="show">{line}</S.BootLine>
            ))}
            <S.BootBar data-picture="show">
                <S.BootProgress data-picture="fill" />
            </S.BootBar>
        </S.Boot>
    );
}

function BlueScreen() {
    return (
        <S.Crash>
            <S.SadFace>:(</S.SadFace>
            <p>Your desk ran into a problem: the power button was pressed too many times, too fast.</p>
            <p>Stop code: POWER_BUTTON_MASHED</p>
            <p>Press the tower's power button to switch it off, then try again. Gently.</p>
        </S.Crash>
    );
}

function Screensaver() {
    return (
        <S.Saver data-screensaver>
            <S.SaverTrack>
                <S.SaverLogo>React · Redux</S.SaverLogo>
            </S.SaverTrack>
        </S.Saver>
    );
}

interface ScreenProps {
    monitorId: number;
    // The cursor is on this screen, so it has the keyboard.
    focused: boolean;
}

// What one monitor shows. Everything clickable is marked with data-clickable:
// the monitor uses that to find what the on-screen cursor points at.
export default function Screen({ monitorId, focused }: ScreenProps) {
    const power = useAppSelector(state => state.power);
    const openAppId = useAppSelector(state => state.monitors.find(monitor => monitor.id === monitorId)?.app ?? null);
    const screensaver = useAppSelector(state => state.screensaver);
    const wallpaper = useAppSelector(state => state.wallpaper);
    const dispatch = useAppDispatch();

    if (power === POWER_BOOTING) {
        return <BootScreen />;
    }
    if (power === POWER_SHUTTING_DOWN) {
        return <S.Shutdown>Shutting down...</S.Shutdown>;
    }
    if (power === POWER_CRASHED) {
        return <BlueScreen />;
    }
    if (power !== POWER_ON) {
        return null;
    }

    const app = APPS.find(candidate => candidate.id === openAppId);
    const AppComponent = app && APP_COMPONENTS[app.id];

    return (
        <S.Desktop $wallpaper={wallpaper} data-desktop data-wallpaper={wallpaper}>
            <S.DesktopArea>
                {app && AppComponent ? (
                    <S.Window data-window={app.id} data-focused={focused}>
                        <S.WindowBar $focused={focused}>
                            <span>{app.icon} {app.title}</span>
                            <S.CloseButton $focused={focused} data-clickable data-close onClick={() => dispatch(closeApp(monitorId))}>
                                x
                            </S.CloseButton>
                        </S.WindowBar>
                        <S.WindowBody>
                            <AppComponent />
                        </S.WindowBody>
                    </S.Window>
                ) : (
                    <S.Icons>
                        {APPS.map(icon => (
                            <S.Icon
                                key={icon.id}
                                data-clickable
                                data-app-icon={icon.id}
                                onClick={() => dispatch(openApp(icon.id, monitorId))}
                            >
                                <S.IconImage>{icon.icon}</S.IconImage>
                                <span>{icon.title}</span>
                            </S.Icon>
                        ))}
                    </S.Icons>
                )}
            </S.DesktopArea>
            <S.Taskbar>
                <span>DeskOS</span>
                <Clock />
            </S.Taskbar>
            {screensaver && <Screensaver />}
        </S.Desktop>
    );
}
