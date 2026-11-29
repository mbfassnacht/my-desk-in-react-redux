import styled from "styled-components";
import { pressPower } from "../../actions/index";
import { LAPTOP_ID, MONITOR_SIZES } from "../../constants/monitors";
import { POWER_BOOTING, POWER_CRASHED, POWER_OFF, POWER_ON, POWER_SHUTTING_DOWN } from "../../constants/power";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Power } from "../../types";
import Display from "../display/Display";
import { dimmedInTheDark } from "../theme";

const SCREEN = MONITOR_SIZES.laptop;
// The lid's bezel adds 8px on each side of the picture.
const LID_WIDTH = SCREEN.width + 16;
// The deck is drawn in perspective: wider at the front than at the hinge.
const DECK_OVERHANG = 22;

const Root = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px 14px 5px 14px;
`;

const Body = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    ${dimmedInTheDark(0.55)}
`;

// The keyboard half, lying flat and seen from the front.
const Deck = styled.div`
    position: relative;
    width: ${LID_WIDTH + DECK_OVERHANG * 2}px;
    height: 34px;
    clip-path: polygon(${DECK_OVERHANG}px 0, calc(100% - ${DECK_OVERHANG}px) 0, 100% 100%, 0 100%);
    background-color: #c4c7ce;
    background-image:
        /* trackpad */
        linear-gradient(90deg, transparent 42%, #aeb1b9 42%, #aeb1b9 58%, transparent 58%),
        linear-gradient(#b4b7be, #dcdee3);
    background-size: 100% 9px, 100% 100%;
    background-position: 0 100%, 0 0;
    background-repeat: no-repeat;

    /* rows of keys */
    &::before {
        content: '';
        position: absolute;
        top: 4px;
        left: 13%;
        right: 13%;
        height: 18px;
        border-radius: 2px;
        background-color: #2a2c32;
        background-image:
            repeating-linear-gradient(90deg, transparent 0px, transparent 9px, #c4c7ce 9px, #c4c7ce 10px),
            repeating-linear-gradient(0deg, transparent 0px, transparent 5px, #c4c7ce 5px, #c4c7ce 6px);
    }
`;

// The laptop is a computer too: its power button does what the tower's does.
const PowerKey = styled.button<{ $running: boolean }>`
    position: absolute;
    top: 5px;
    right: 5%;
    width: 16px;
    height: 16px;
    padding: 0;
    border: 2px solid #8b8e95;
    border-radius: 50%;
    background-color: ${({ $running }) => ($running ? "#36e0ff" : "#2a2c32")};
    box-shadow: ${({ $running }) => ($running ? "0 0 8px #36e0ff" : "none")};
    cursor: pointer;

    &:hover {
        border-color: #ffffff;
    }
`;

const LIGHTS: Record<Power, string | null> = {
    [POWER_OFF]: null,
    [POWER_BOOTING]: "#ffb300",
    [POWER_ON]: "#3dff7a",
    [POWER_SHUTTING_DOWN]: "#ffb300",
    [POWER_CRASHED]: "#ff3b30",
};

const FrontEdge = styled.div<{ $power: Power }>`
    position: relative;

    /* Status light */
    &::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 50%;
        width: 18px;
        height: 2px;
        margin-left: -9px;
        border-radius: 1px;
        background-color: ${({ $power }) => LIGHTS[$power] ?? "#4a4d55"};
        box-shadow: ${({ $power }) => (LIGHTS[$power] ? `0 0 5px ${LIGHTS[$power]}` : "none")};
    }

    width: ${LID_WIDTH + DECK_OVERHANG * 2}px;
    height: 6px;
    border-radius: 0 0 8px 8px;
    background-image: linear-gradient(#9b9ea6, #6f727a);
    box-shadow: 0 5px 6px rgba(0, 0, 0, 0.45);
`;

// An aluminium riser that lifts the laptop to eye level.
const Riser = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    ${dimmedInTheDark(0.55)}
`;

const RiserPlate = styled.div`
    width: ${LID_WIDTH}px;
    height: 7px;
    border-radius: 2px 2px 4px 4px;
    background-image: linear-gradient(#f0f1f3, #a9acb3);
`;

const RiserNeck = styled.div`
    width: 70px;
    height: 62px;
    background-image: linear-gradient(90deg, #8b8e95, #e2e4e8 45%, #8b8e95);
`;

const RiserFoot = styled.div`
    width: 230px;
    height: 10px;
    border-radius: 8px 8px 3px 3px;
    background-image: linear-gradient(#e2e4e8, #8b8e95);
    box-shadow: 0 5px 6px rgba(0, 0, 0, 0.45);
`;

// A laptop on the desk. It is a computer of its own, so the setup works with
// it alone, without a tower; its screen is one more screen. With the stand, it
// sits higher, which also moves where the cursor reaches it.
export default function Laptop() {
    const onStand = useAppSelector(state => state.items.laptopStand);
    const power = useAppSelector(state => state.power);
    const dispatch = useAppDispatch();

    return (
        <Root data-laptop data-stand={onStand}>
            <Display id={LAPTOP_ID} width={SCREEN.width} height={SCREEN.height} on variant="laptop" />
            <Body>
                <Deck>
                    <PowerKey
                        type="button"
                        $running={power !== POWER_OFF}
                        title="Laptop power button"
                        aria-label="Laptop power button"
                        data-laptop-power
                        onClick={() => dispatch(pressPower(Date.now(), "laptop"))}
                    />
                </Deck>
                <FrontEdge $power={power} />
            </Body>
            {onStand && (
                <Riser>
                    <RiserPlate />
                    <RiserNeck />
                    <RiserFoot />
                </Riser>
            )}
        </Root>
    );
}
