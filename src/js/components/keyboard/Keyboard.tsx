import { useEffect, useMemo, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { keyPress } from "../../actions/index";
import { getKeyRows } from "../../constants/keyboard";
import type { KeyAccent } from "../../constants/keyboard";
import { KEY_DELETE, KEY_RETURN } from "../../constants/keys";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { KeyboardType } from "../../types";
import { PARTY_COLORS, dimmedInTheDark } from "../theme";

type KeyKind = KeyAccent | "plain";

// Real keys whose name differs from the value of the key on this keyboard.
const PHYSICAL_KEYS: Record<string, string> = {
    Backspace: KEY_DELETE,
    Enter: KEY_RETURN,
};

// Letters are upper case on this keyboard; named keys such as ArrowUp keep
// their name, and so do characters without an upper case, such as ß.
function toKeyValue(event: KeyboardEvent, values: Set<string>) {
    if (event.key.length > 1) {
        return PHYSICAL_KEYS[event.key] ?? event.key;
    }
    return values.has(event.key) ? event.key : event.key.toUpperCase();
}

// border, top of the cap, bottom of the cap, side of the cap, legend
type Cap = [string, string, string, string, string];

interface Look {
    case: ReturnType<typeof css>;
    caps: Record<KeyKind, Cap>;
    // How far a cap sticks out of the case, in px.
    travel: number;
    radius: (wide: boolean) => string;
}

const LOOKS: Record<KeyboardType, Look> = {
    // Dark case, tall cream keycaps and a few coloured ones.
    mechanical: {
        case: css`
            border-radius: 10px;
            background-color: #2d2f35;
            background-image: linear-gradient(#41444c, #23252a);
            box-shadow: inset 0 1px 0 #6a6e78, 0 6px 0 #15161a, 0 14px 14px rgba(0, 0, 0, 0.4);
        `,
        caps: {
            plain: ["#a69f8d", "#fdfaf1", "#e2dac8", "#8a8372", "#3b3a36"],
            delete: ["#b8493d", "#ff9488", "#f2685a", "#9c3a30", "#ffffff"],
            return: ["#2a8f7c", "#5fd6bf", "#35b199", "#217363", "#ffffff"],
            space: ["#c79a1f", "#ffe08a", "#f8c53f", "#a67d12", "#5c4300"],
            arrow: ["#3b3e46", "#70747f", "#4f535d", "#2a2c32", "#ffffff"],
        },
        travel: 2,
        radius: () => "4px",
    },
    // A thin aluminium slab with flat white keys.
    slim: {
        case: css`
            border-radius: 8px;
            background-color: #c9ccd3;
            background-image: linear-gradient(#e6e8ec, #b4b7be);
            box-shadow: inset 0 1px 0 #ffffff, 0 2px 0 #8b8e95, 0 8px 10px rgba(0, 0, 0, 0.35);
        `,
        caps: {
            plain: ["#b9bcc4", "#ffffff", "#f3f4f6", "#aeb1b9", "#4a4d55"],
            delete: ["#b9bcc4", "#f3f4f6", "#e3e5ea", "#aeb1b9", "#c0392b"],
            return: ["#b9bcc4", "#f3f4f6", "#e3e5ea", "#aeb1b9", "#1f8a70"],
            space: ["#b9bcc4", "#ffffff", "#f3f4f6", "#aeb1b9", "#8b8e95"],
            arrow: ["#b9bcc4", "#f3f4f6", "#e3e5ea", "#aeb1b9", "#4a4d55"],
        },
        travel: 1,
        radius: () => "3px",
    },
    // A beige typewriter with round black keys.
    retro: {
        case: css`
            border-radius: 14px 14px 8px 8px;
            background-color: #d3c8ad;
            background-image: linear-gradient(#e6dcc3, #b9ad90);
            box-shadow: inset 0 2px 0 #f4ecd8, 0 8px 0 #8f8468, 0 16px 14px rgba(0, 0, 0, 0.4);
        `,
        caps: {
            plain: ["#c9b88a", "#4a4640", "#1f1d1a", "#0c0b0a", "#f4ecd8"],
            delete: ["#c9b88a", "#c85a4a", "#8f2f23", "#4f1711", "#f4ecd8"],
            return: ["#c9b88a", "#5f9e7a", "#2f6b4a", "#173a27", "#f4ecd8"],
            space: ["#c9b88a", "#4a4640", "#1f1d1a", "#0c0b0a", "#f4ecd8"],
            arrow: ["#c9b88a", "#6f6a61", "#3d3a35", "#1c1a18", "#f4ecd8"],
        },
        travel: 2,
        radius: wide => (wide ? "12px" : "50%"),
    },
};

const partyKeys = keyframes`
    0%, 100% { background-color: ${PARTY_COLORS[0]}; }
    25% { background-color: ${PARTY_COLORS[1]}; }
    50% { background-color: ${PARTY_COLORS[2]}; }
    75% { background-color: ${PARTY_COLORS[3]}; }
`;

const partyUnderglow = keyframes`
    0%, 100% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${PARTY_COLORS[0]}; }
    25% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${PARTY_COLORS[1]}; }
    50% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${PARTY_COLORS[2]}; }
    75% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${PARTY_COLORS[3]}; }
`;

// As wide as its widest row, which depends on the language.
const Case = styled.div<{ $type: KeyboardType }>`
    margin: 20px;
    padding: 10px;
    font-size: 10px;
    font-weight: bold;
    user-select: none;
    ${({ $type }) => LOOKS[$type].case}

    ${({ theme }) => (theme.party
        ? css`animation: ${partyUnderglow} 1.2s linear infinite;`
        : dimmedInTheDark(0.5))}
`;

const Row = styled.ul`
    display: flex;
    list-style: none;
    margin: 1px;
    padding: 0;
    justify-content: center;
`;

const pressed = css`
    box-shadow: none;
    filter: brightness(0.88);
`;

const Key = styled.li<{ $type: KeyboardType; $kind: KeyKind; $width: number; $held: boolean }>`
    flex: none;
    width: ${({ $width }) => $width}px;
    height: 15px;
    padding: 3px;
    margin: 1px;
    border: 1px solid ${({ $type, $kind }) => LOOKS[$type].caps[$kind][0]};
    border-radius: ${({ $type, $width }) => LOOKS[$type].radius($width > 15)};
    background-color: ${({ $type, $kind }) => LOOKS[$type].caps[$kind][2]};
    background-image: linear-gradient(${({ $type, $kind }) => `${LOOKS[$type].caps[$kind][1]}, ${LOOKS[$type].caps[$kind][2]}`});
    box-shadow: 0 ${({ $type }) => LOOKS[$type].travel}px 0 ${({ $type, $kind }) => LOOKS[$type].caps[$kind][3]};
    color: ${({ $type, $kind }) => LOOKS[$type].caps[$kind][4]};
    line-height: 15px;
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
    transition: transform 0.04s;

    &:hover {
        filter: brightness(1.08);
    }

    &:active {
        ${pressed}
        transform: translateY(${({ $type }) => LOOKS[$type].travel}px);
    }

    ${({ $held, $type }) => $held && css`
        ${pressed}
        transform: translateY(${LOOKS[$type].travel}px);
    `}

    /* In party mode the plain keys become a moving rainbow. */
    ${({ theme, $kind }) => theme.party && $kind === "plain" && css`
        background-image: none;
        color: #1b1b1f;
        animation: ${partyKeys} 1.2s linear infinite;

        &:nth-child(3n+2) {
            animation-delay: -0.4s;
        }

        &:nth-child(3n) {
            animation-delay: -0.8s;
        }
    `}
`;

export default function Keyboard() {
    const { type, language } = useAppSelector(state => state.keyboard);
    const dispatch = useAppDispatch();
    const [heldKeys, setHeldKeys] = useState<Record<string, boolean>>({});
    const rows = useMemo(() => getKeyRows(language), [language]);
    const values = useMemo(() => new Set(rows.flat().map(key => key.value)), [rows]);

    // Typing on the real keyboard presses the matching key on this one, if it has it.
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const value = toKeyValue(event, values);
            if (event.metaKey || event.ctrlKey || event.altKey || !values.has(value)) {
                return;
            }
            // Stops space and the arrows scrolling the page.
            event.preventDefault();
            setHeldKeys(held => ({ ...held, [value]: true }));
            dispatch(keyPress(value));
        };
        const onKeyUp = (event: KeyboardEvent) => {
            setHeldKeys(held => ({ ...held, [toKeyValue(event, values)]: false }));
        };
        const releaseAll = () => setHeldKeys({});

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
        window.addEventListener("blur", releaseAll);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
            window.removeEventListener("blur", releaseAll);
        };
    }, [dispatch, values]);

    return (
        <Case $type={type} data-node="keyboard" data-keyboard data-keyboard-type={type} data-keyboard-language={language}>
            {rows.map((row, rowIndex) => (
                <Row key={rowIndex}>
                    {row.map(key => (
                        <Key
                            key={key.value}
                            $type={type}
                            $kind={key.accent ?? "plain"}
                            $width={key.width ?? 15}
                            $held={Boolean(heldKeys[key.value])}
                            onClick={() => dispatch(keyPress(key.value))}
                        >
                            {key.label ?? key.value}
                        </Key>
                    ))}
                </Row>
            ))}
        </Case>
    );
}
