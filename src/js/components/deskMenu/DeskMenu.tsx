import { useState } from "react";
import { useStore } from "react-redux";
import styled from "styled-components";
import {
    addMonitor, removeMonitor, resetArrangement, resetDesk, resizeMonitor, rotateMonitor, setConnections, setDesk,
    setDeskLook, setKeyboard, setMonitorMount, toggleItem, toggleLog,
} from "../../actions/index";
import {
    CONNECTION_STYLES, DESK_COLORS, DESK_NORMAL, DESK_SIZES, DESK_STANDING, ITEMS,
} from "../../constants/desk";
import { KEYBOARD_LANGUAGES, KEYBOARD_TYPES } from "../../constants/keyboard";
import {
    MAX_MONITORS, MONITOR_MOUNTS, MONITOR_SIZES, MONITOR_SIZE_ORDER, getExternalMonitors,
} from "../../constants/monitors";
import { getShareLink } from "../../share/setup";
import downloadPicture from "../../share/picture";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { DeskState, DeskType, KeyboardLanguage, KeyboardType } from "../../types";

type PanelName = "share" | "redux" | "setup";

const DESKS: { type: DeskType; label: string }[] = [
    { type: DESK_NORMAL, label: "Normal" },
    { type: DESK_STANDING, label: "Standing" },
];

// The menu is part of the page, not of the desk: it never ends up in a picture.
const Root = styled.div`
    position: fixed;
    top: 14px;
    right: 14px;
    z-index: 1001;
    width: 300px;
    max-width: calc(100vw - 28px);
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
    font-size: 13px;
    color: #e8eaf0;

    button {
        font: inherit;
        cursor: pointer;
    }
`;

// Always on the page: buttons to share the desk, to watch Redux work, and to set the desk up.
const Bar = styled.div`
    display: flex;
    justify-content: flex-end;

    /* A phone has no room for the words: the buttons get smaller there. */
    @media (max-width: 420px) {
        font-size: 12px;

        button {
            margin-left: 5px;
            padding: 8px 10px;
        }
    }
`;

const Toggle = styled.button<{ $primary?: boolean }>`
    margin-left: 8px;
    padding: 8px 14px;
    border: 0;
    border-radius: 18px;
    background-color: ${({ $primary }) => ($primary ? "#ffd35c" : "#1d2129")};
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.4), inset 0 0 0 2px ${({ $primary }) => ($primary ? "#e0b334" : "#2d323d")};
    color: ${({ $primary }) => ($primary ? "#3b2f00" : "#ffffff")};
    font-weight: bold;

    &:hover {
        background-color: ${({ $primary }) => ($primary ? "#ffe08a" : "#2a303b")};
    }
`;

const Panel = styled.div`
    box-sizing: border-box;
    max-height: calc(100vh - 80px);
    margin-top: 8px;
    padding: 4px 14px 14px 14px;
    overflow-y: auto;
    border-radius: 14px;
    background-color: rgba(29, 33, 41, 0.96);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45), inset 0 0 0 2px #2d323d;
`;

const Heading = styled.h2`
    margin: 14px 0 8px 0;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #8d94a3;
`;

const Choice = styled.div`
    display: flex;
`;

const ChoiceButton = styled.button<{ $current: boolean }>`
    flex: 1;
    padding: 7px 0;
    border: 0;
    background-color: ${({ $current }) => ($current ? "#4d8dff" : "#2d323d")};
    color: ${({ $current }) => ($current ? "#ffffff" : "#c5cad6")};
    font-weight: ${({ $current }) => ($current ? "bold" : "normal")};

    &:first-child {
        border-radius: 8px 0 0 8px;
    }

    &:last-child {
        border-radius: 0 8px 8px 0;
    }
`;

const Swatches = styled.div`
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
`;

const Swatch = styled.button<{ $color: string; $current: boolean }>`
    width: 34px;
    height: 34px;
    padding: 0;
    border: 3px solid ${({ $current }) => ($current ? "#4d8dff" : "#454b59")};
    border-radius: 50%;
    background-color: ${({ $color }) => $color};
    box-shadow: ${({ $current }) => ($current ? "0 0 0 2px rgba(77, 141, 255, 0.4)" : "none")};
`;

// Everything that can be chosen for one screen.
const ScreenCard = styled.div`
    margin-bottom: 8px;
    padding: 8px 10px 10px 10px;
    border-radius: 10px;
    background-color: #262b35;
`;

const ScreenTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
    font-weight: bold;
`;

const SmallButton = styled.button<{ $on?: boolean; $danger?: boolean }>`
    margin-left: 6px;
    padding: 3px 9px;
    border: 0;
    border-radius: 9px;
    background-color: ${({ $on }) => ($on ? "#3fc1a8" : "#454b59")};
    color: #ffffff;
    font-weight: normal;

    &:hover {
        background-color: ${({ $danger, $on }) => ($danger ? "#e5484d" : $on ? "#5fd6bf" : "#586070")};
    }
`;

const Spaced = styled.div`
    margin-top: 6px;
`;

const Row = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 30px;
`;

// A switch that depends on another item is indented, and greyed out without that item.
const SwitchRow = styled(Row).attrs({ as: "label" })<{ $nested: boolean; $disabled: boolean }>`
    padding-left: ${({ $nested }) => ($nested ? "14px" : 0)};
    opacity: ${({ $disabled }) => ($disabled ? 0.4 : 1)};
    cursor: ${({ $disabled }) => ($disabled ? "default" : "pointer")};
`;

const Select = styled.select`
    width: 150px;
    padding: 4px 6px;
    border: 1px solid #454b59;
    border-radius: 6px;
    background-color: #2d323d;
    color: #e8eaf0;
    font: inherit;
`;

// The real checkbox stays focusable but is drawn as a switch.
const Checkbox = styled.input`
    position: absolute;
    opacity: 0;
`;

const Switch = styled.span`
    position: relative;
    width: 34px;
    height: 18px;
    border-radius: 9px;
    background-color: #454b59;
    transition: background-color 0.15s;

    &::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 2px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background-color: #ffffff;
        transition: transform 0.15s;
    }

    ${Checkbox}:checked + & {
        background-color: #3fc1a8;
    }

    ${Checkbox}:checked + &::after {
        transform: translateX(16px);
    }

    ${Checkbox}:focus-visible + & {
        box-shadow: 0 0 0 2px #4d8dff;
    }
`;

const Counter = styled.span`
    display: flex;
    align-items: center;
`;

const CounterButton = styled.button`
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background-color: #454b59;
    color: #ffffff;
    font-weight: bold;
    line-height: 22px;

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`;

const Count = styled.span`
    width: 26px;
    text-align: center;
    font-weight: bold;
`;

const ActionButton = styled.button<{ $quiet?: boolean }>`
    display: block;
    width: 100%;
    margin-top: 8px;
    padding: 8px 0;
    border: 0;
    border-radius: 8px;
    background-color: ${({ $quiet }) => ($quiet ? "#2d323d" : "#ffd35c")};
    color: ${({ $quiet }) => ($quiet ? "#c5cad6" : "#3b2f00")};
    font-weight: ${({ $quiet }) => ($quiet ? "normal" : "bold")};

    &:hover {
        background-color: ${({ $quiet }) => ($quiet ? "#3a404d" : "#ffe08a")};
    }
`;

const Hint = styled.p`
    margin: 0 0 6px 0;
    line-height: 1.4;
    color: #c5cad6;
`;

const Message = styled.p`
    margin: 10px 0 0 0;
    color: #c5cad6;
`;

const LinkField = styled.input`
    box-sizing: border-box;
    width: 100%;
    margin-top: 6px;
    padding: 6px;
    border: 1px solid #454b59;
    border-radius: 6px;
    background-color: #12151b;
    color: #e8eaf0;
    font-size: 11px;
`;

// The buttons in the corner of the page: share the desk, watch Redux work, and
// the shop, where the desk and everything on it is chosen.
export default function DeskMenu() {
    const desk = useAppSelector(state => state.desk);
    const items = useAppSelector(state => state.items);
    const deskColor = useAppSelector(state => state.deskColor);
    const deskSize = useAppSelector(state => state.deskSize);
    const keyboard = useAppSelector(state => state.keyboard);
    const inspector = useAppSelector(state => state.inspector);
    // The laptop's own screen is not one of the screens that can be added and removed here.
    const monitors = getExternalMonitors(useAppSelector(state => state.monitors));
    const dispatch = useAppDispatch();
    const store = useStore<DeskState>();
    // Which of the two panels is showing, if any.
    const [open, setOpen] = useState<PanelName | null>(null);
    const [message, setMessage] = useState("");
    const [link, setLink] = useState("");

    const toggle = (panel: PanelName) => {
        setOpen(open === panel ? null : panel);
        setMessage("");
        setLink("");
    };

    // Takes away the screen that was added last.
    const removeScreen = () => {
        const last = monitors[monitors.length - 1];
        if (last) {
            dispatch(removeMonitor(last.id));
        }
    };

    const renderSwitch = (item: (typeof ITEMS)[number]) => {
        const disabled = item.needs !== undefined && !items[item.needs];
        return (
            <SwitchRow key={item.key} $nested={item.needs !== undefined} $disabled={disabled}>
                <span>{item.label}</span>
                <Checkbox
                    type="checkbox"
                    checked={items[item.key]}
                    disabled={disabled}
                    onChange={() => dispatch(toggleItem(item.key))}
                />
                <Switch />
            </SwitchRow>
        );
    };

    // The desk is remembered between visits, so this is the only way back to the start.
    const startOver = () => {
        if (window.confirm("Start over? This clears your desk, your note and your best scores.")) {
            dispatch(resetDesk());
        }
    };

    const download = async () => {
        const deskElement = document.querySelector<HTMLElement>("[data-desk-root]");
        if (!deskElement) {
            return;
        }
        setLink("");
        setMessage("Taking the picture...");
        try {
            const type = await downloadPicture(deskElement);
            setMessage(type === "png"
                ? "Picture saved as my-desk.png."
                : "This browser could not make a PNG, so the picture was saved as my-desk.svg.");
        } catch {
            setMessage("Sorry, the picture could not be made.");
        }
    };

    const copyLink = async () => {
        // Built from the whole setup, at the moment it is asked for.
        const shareLink = getShareLink(store.getState(), window.location);
        setLink(shareLink);
        try {
            await navigator.clipboard.writeText(shareLink);
            setMessage("Link copied to the clipboard.");
        } catch {
            // No clipboard access (for example on a page without https).
            setMessage("Copy this link:");
        }
    };

    return (
        <Root data-desk-menu>
            <Bar>
                <Toggle type="button" $primary aria-expanded={open === "share"} data-share-toggle onClick={() => toggle("share")}>
                    {open === "share" ? "× Close" : "↗ Share"}
                </Toggle>
                <Toggle type="button" aria-expanded={open === "redux"} data-redux-toggle onClick={() => toggle("redux")}>
                    {open === "redux" ? "× Close" : "⚛ Redux"}
                </Toggle>
                <Toggle type="button" aria-expanded={open === "setup"} data-setup-toggle onClick={() => toggle("setup")}>
                    {open === "setup" ? "× Close" : "🛒 Desk shop"}
                </Toggle>
            </Bar>
            {open === "share" && (
                <Panel data-share-panel>
                    <Heading>Share this desk</Heading>
                    <ActionButton type="button" onClick={download}>Download picture</ActionButton>
                    <ActionButton type="button" onClick={copyLink}>Copy link to this desk</ActionButton>
                    {message && <Message data-menu-message>{message}</Message>}
                    {link && (
                        <LinkField
                            type="text"
                            readOnly
                            value={link}
                            data-share-link
                            onFocus={event => event.target.select()}
                        />
                    )}
                </Panel>
            )}
            {open === "redux" && (
                <Panel data-redux-panel>
                    <Heading>See Redux at work</Heading>
                    <Hint>
                        Every device is connected to the store, by cable or wirelessly. An action travels
                        to the store (purple), and the new state travels to each device that reads what
                        changed (blue).
                    </Hint>
                    <Row>
                        <span>Connections</span>
                    </Row>
                    <Choice>
                        {CONNECTION_STYLES.map(option => (
                            <ChoiceButton
                                key={option.id}
                                type="button"
                                $current={inspector.connections === option.id}
                                onClick={() => dispatch(setConnections(option.id))}
                            >
                                {option.label}
                            </ChoiceButton>
                        ))}
                    </Choice>
                    <SwitchRow $nested={false} $disabled={false}>
                        <span>Action log</span>
                        <Checkbox type="checkbox" checked={inspector.log} onChange={() => dispatch(toggleLog())} />
                        <Switch />
                    </SwitchRow>
                </Panel>
            )}
            {open === "setup" && (
                <Panel>
                    <Heading>Desk</Heading>
                    <Choice>
                        {DESKS.map(option => (
                            <ChoiceButton
                                key={option.type}
                                type="button"
                                $current={desk === option.type}
                                onClick={() => dispatch(setDesk(option.type))}
                            >
                                {option.label}
                            </ChoiceButton>
                        ))}
                    </Choice>
                    <Spaced>
                        <Choice data-desk-sizes>
                            {DESK_SIZES.map(option => (
                                <ChoiceButton
                                    key={option.id}
                                    type="button"
                                    $current={deskSize === option.id}
                                    onClick={() => dispatch(setDeskLook({ size: option.id }))}
                                >
                                    {option.label}
                                </ChoiceButton>
                            ))}
                        </Choice>
                    </Spaced>
                    <Swatches>
                        {DESK_COLORS.map(palette => (
                            <Swatch
                                key={palette.id}
                                type="button"
                                $color={palette.top}
                                $current={deskColor === palette.id}
                                title={`${palette.label} desk`}
                                aria-label={`${palette.label} desk`}
                                aria-pressed={deskColor === palette.id}
                                data-desk-swatch={palette.id}
                                onClick={() => dispatch(setDeskLook({ color: palette.id }))}
                            />
                        ))}
                    </Swatches>

                    <Heading>Screens</Heading>
                    {monitors.map((monitor, index) => (
                        <ScreenCard key={monitor.id} data-screen-card={monitor.id}>
                            <ScreenTitle>
                                <span>Screen {index + 1}</span>
                                <span>
                                    <SmallButton
                                        type="button"
                                        $on={monitor.rotated}
                                        aria-pressed={monitor.rotated}
                                        title="Turn this screen upright, or back"
                                        onClick={() => dispatch(rotateMonitor(monitor.id))}
                                    >
                                        ↻ Rotate
                                    </SmallButton>
                                    <SmallButton type="button" $danger title="Remove this screen" onClick={() => dispatch(removeMonitor(monitor.id))}>
                                        ×
                                    </SmallButton>
                                </span>
                            </ScreenTitle>
                            <Choice>
                                {MONITOR_SIZE_ORDER.map(size => (
                                    <ChoiceButton
                                        key={size}
                                        type="button"
                                        $current={monitor.size === size}
                                        title={`${size} screen`}
                                        onClick={() => dispatch(resizeMonitor(monitor.id, size))}
                                    >
                                        {MONITOR_SIZES[size].label}
                                    </ChoiceButton>
                                ))}
                            </Choice>
                            <Spaced>
                                <Choice>
                                    {MONITOR_MOUNTS.map(mount => (
                                        <ChoiceButton
                                            key={mount.id}
                                            type="button"
                                            $current={monitor.mount === mount.id}
                                            onClick={() => dispatch(setMonitorMount(monitor.id, mount.id))}
                                        >
                                            {mount.label}
                                        </ChoiceButton>
                                    ))}
                                </Choice>
                            </Spaced>
                        </ScreenCard>
                    ))}
                    <Row>
                        <span>How many</span>
                        <Counter>
                            <CounterButton type="button" title="Remove a screen" disabled={monitors.length === 0} onClick={removeScreen}>
                                −
                            </CounterButton>
                            <Count data-screen-count>{monitors.length}</Count>
                            <CounterButton
                                type="button"
                                title="Add a screen"
                                disabled={monitors.length >= MAX_MONITORS}
                                onClick={() => dispatch(addMonitor())}
                            >
                                +
                            </CounterButton>
                        </Counter>
                    </Row>

                    <Heading>Devices</Heading>
                    {ITEMS.filter(item => !item.decor).map(renderSwitch)}

                    <Heading>Decoration</Heading>
                    {ITEMS.filter(item => item.decor).map(renderSwitch)}
                    <ActionButton type="button" $quiet onClick={() => dispatch(resetArrangement())}>
                        Put everything back in place
                    </ActionButton>
                    <ActionButton type="button" $quiet onClick={startOver}>
                        Start over with a fresh desk
                    </ActionButton>

                    <Heading>Keyboard</Heading>
                    <Row>
                        <label htmlFor="desk-menu-keyboard-type">Type</label>
                        <Select
                            id="desk-menu-keyboard-type"
                            value={keyboard.type}
                            onChange={event => dispatch(setKeyboard({ type: event.target.value as KeyboardType }))}
                        >
                            {KEYBOARD_TYPES.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
                        </Select>
                    </Row>
                    <Row>
                        <label htmlFor="desk-menu-keyboard-language">Language</label>
                        <Select
                            id="desk-menu-keyboard-language"
                            value={keyboard.language}
                            onChange={event => dispatch(setKeyboard({ language: event.target.value as KeyboardLanguage }))}
                        >
                            {KEYBOARD_LANGUAGES.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
                        </Select>
                    </Row>

                </Panel>
            )}
        </Root>
    );
}
