import { useContext, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import styled, { css, keyframes } from "styled-components";
import { keyPress, wipeSpill } from "../../actions/index";
import { getKeyRows } from "../../constants/keyboard";
import type { KeyAccent } from "../../constants/keyboard";
import { KEY_DELETE, KEY_RETURN } from "../../constants/keys";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { KeyboardType } from "../../types";
import { DeskScaleContext } from "../desk/scale";
import { PARTY_COLORS, castShadow, dimmedInTheDark } from "../theme";

type KeyKind = KeyAccent | "plain";

// Below this scale the keys are too small for a finger, and the phone's own keyboard is used.
const FINGER_SIZED_SCALE = 0.75;
// What the hidden text field holds, so that the phone's backspace always has something to delete.
const FILLER = " ";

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
            box-shadow: inset 0 1px 0 #6a6e78, 0 6px 0 #15161a, ${castShadow(0.7, 14, 12, 0.4)};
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
            box-shadow: inset 0 1px 0 #ffffff, 0 2px 0 #8b8e95, ${castShadow(0.5, 7, 9, 0.35)};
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
            box-shadow: inset 0 2px 0 #f4ecd8, 0 8px 0 #8f8468, ${castShadow(0.8, 16, 12, 0.4)};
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
    position: relative;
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

// Receives what is typed on a phone's own keyboard. It is there but cannot be seen.
const PhoneInput = styled.textarea`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    opacity: 0;
    resize: none;
    /* Taps go to the keyboard itself, which decides whether to bring this up. */
    pointer-events: none;
    /* Below 16px, phones zoom the page in when a text field gets the focus. */
    font-size: 16px;
`;

// Coffee from a knocked over mug. It covers the keys, so none of them can be
// pressed until it is wiped away with a click.
const Coffee = styled.button`
    position: absolute;
    inset: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: inherit;
    background-color: transparent;
    background-image:
        radial-gradient(ellipse 34% 46% at 22% 58%, rgba(90, 50, 22, 0.82) 0%, rgba(90, 50, 22, 0.82) 60%, transparent 62%),
        radial-gradient(ellipse 22% 30% at 46% 34%, rgba(90, 50, 22, 0.7) 0%, rgba(90, 50, 22, 0.7) 60%, transparent 62%),
        radial-gradient(ellipse 9% 13% at 62% 70%, rgba(90, 50, 22, 0.75) 0%, rgba(90, 50, 22, 0.75) 60%, transparent 62%),
        radial-gradient(ellipse 5% 8% at 74% 40%, rgba(90, 50, 22, 0.7) 0%, rgba(90, 50, 22, 0.7) 60%, transparent 62%);
    font: inherit;
    cursor: pointer;
`;

const CoffeeNote = styled.span`
    padding: 5px 12px;
    border-radius: 12px;
    background-color: rgba(20, 23, 29, 0.9);
    color: #ffffff;
    font-size: 11px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.4);
`;

export default function Keyboard() {
    const { type, language } = useAppSelector(state => state.keyboard);
    const spilled = useAppSelector(state => state.spill);
    const dispatch = useAppDispatch();
    const [heldKeys, setHeldKeys] = useState<Record<string, boolean>>({});
    const rows = useMemo(() => getKeyRows(language), [language]);
    const values = useMemo(() => new Set(rows.flat().map(key => key.value)), [rows]);
    const scale = useContext(DeskScaleContext);
    const phoneInput = useRef<HTMLTextAreaElement>(null);

    // On a small touch screen, touching the keyboard brings up the phone's own
    // keyboard and what is typed there arrives as key presses. The text field
    // is always emptied again: only the key presses matter.
    useEffect(() => {
        const field = phoneInput.current;
        if (!field) {
            return;
        }
        const press = (character: string) => {
            const value = values.has(character) ? character : character.toUpperCase();
            if (values.has(value)) {
                dispatch(keyPress(value));
            }
        };
        const onInput = (event: Event) => {
            const { inputType, data } = event as InputEvent;
            if (inputType.startsWith("delete")) {
                dispatch(keyPress(KEY_DELETE));
            } else if (inputType === "insertLineBreak" || data === "\n") {
                dispatch(keyPress(KEY_RETURN));
            } else {
                Array.from(data ?? "").forEach(press);
            }
            field.value = FILLER;
        };

        field.value = FILLER;
        field.addEventListener("input", onInput);
        return () => field.removeEventListener("input", onInput);
    }, [dispatch, values]);

    const usesPhoneKeyboard = (event: MouseEvent) => (
        (event.nativeEvent as PointerEvent).pointerType === "touch" && scale < FINGER_SIZED_SCALE
    );

    // Typing on the real keyboard presses the matching key on this one, if it has it.
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            // What is typed into the hidden text field arrives through its input event.
            if (event.target === phoneInput.current) {
                return;
            }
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
        <Case
            $type={type}
            data-node="keyboard"
            data-keyboard
            data-keyboard-type={type}
            data-keyboard-language={language}
            data-sticky={spilled}
            onClick={event => {
                if (usesPhoneKeyboard(event)) {
                    phoneInput.current?.focus();
                }
            }}
        >
            <PhoneInput
                ref={phoneInput}
                aria-label="Type on the desk's keyboard"
                autoCapitalize="characters"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                tabIndex={-1}
                data-phone-input
            />
            {spilled && (
                <Coffee
                    type="button"
                    data-wipe
                    onClick={event => {
                        // Not a press of the keyboard below.
                        event.stopPropagation();
                        dispatch(wipeSpill("keyboard"));
                    }}
                >
                    <CoffeeNote>Coffee in the keys! Click to wipe</CoffeeNote>
                </Coffee>
            )}
            {rows.map((row, rowIndex) => (
                <Row key={rowIndex}>
                    {row.map(key => (
                        <Key
                            key={key.value}
                            $type={type}
                            $kind={key.accent ?? "plain"}
                            $width={key.width ?? 15}
                            $held={Boolean(heldKeys[key.value])}
                            onClick={event => {
                                // Too small to hit with a finger: the phone's keyboard takes over.
                                if (!usesPhoneKeyboard(event)) {
                                    dispatch(keyPress(key.value));
                                }
                            }}
                        >
                            {key.label ?? key.value}
                        </Key>
                    ))}
                </Row>
            ))}
        </Case>
    );
}
