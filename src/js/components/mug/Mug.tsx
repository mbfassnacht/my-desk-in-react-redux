import styled, { keyframes } from "styled-components";
import { sipCoffee, wipeSpill } from "../../actions/index";
import { MUG_SIPS } from "../../constants/apps";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { castShadow, dimmedInTheDark } from "../theme";

const rise = keyframes`
    from { transform: translateY(8px); opacity: 0; }
    40% { opacity: 1; }
    to { transform: translateY(-8px); opacity: 0; }
`;

// A glass mug on a cork coaster, so the coffee level stays visible.
const spread = keyframes`
    from { transform: scale(0.1); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
`;

const Root = styled.div`
    position: relative;
    margin: 20px 34px 24px 14px;
    cursor: pointer;
    ${dimmedInTheDark(0.5)}
`;

const Steam = styled.div`
    display: flex;
    justify-content: space-around;
    width: 42px;
    height: 22px;
`;

const Wisp = styled.span`
    width: 4px;
    height: 16px;
    border-radius: 4px;
    background-color: rgba(255, 255, 255, 0.75);
    animation: ${rise} 1.6s ease-in infinite;

    &:last-child {
        animation-delay: -0.8s;
    }
`;

// The coffee that left the mug when it fell over, running off towards the keyboard.
const Puddle = styled.div`
    position: absolute;
    left: 30px;
    bottom: -14px;
    width: 120px;
    height: 34px;
    border-radius: 48% 52% 55% 45% / 60% 50% 50% 40%;
    background-color: #5a3216;
    background-image: radial-gradient(ellipse at 30% 35%, rgba(255, 255, 255, 0.28) 0%, transparent 45%);
    box-shadow: 34px 10px 0 -9px #5a3216, 62px -6px 0 -11px #5a3216, inset 0 -3px 4px rgba(0, 0, 0, 0.25);
    opacity: 0.92;
    transform-origin: left center;
    animation: ${spread} 0.5s ease-out;
`;

// Falls onto its side when the coffee is spilled.
const Cup = styled.div<{ $tipped: boolean }>`
    transform-origin: bottom right;
    transform: ${({ $tipped }) => ($tipped ? "rotate(88deg) translate(-4px, 6px)" : "none")};
    transition: transform 0.25s ease-in;
    position: relative;
    display: flex;
    align-items: flex-end;
    box-sizing: border-box;
    width: 42px;
    height: 46px;
    border: 3px solid rgba(255, 255, 255, 0.9);
    border-top-width: 1px;
    border-radius: 2px 2px 9px 9px;
    background-color: rgba(255, 255, 255, 0.28);
    box-shadow: ${castShadow(0.7, 5, 6, 0.35)};

    /* Coaster */
    &::before {
        content: '';
        position: absolute;
        bottom: -9px;
        left: -12px;
        width: 60px;
        height: 6px;
        border-radius: 3px;
        background-color: #d7b98a;
        box-shadow: 0 2px 3px rgba(0, 0, 0, 0.35);
    }

    /* Highlight on the glass */
    &::after {
        content: '';
        position: absolute;
        top: 4px;
        left: 4px;
        width: 4px;
        height: 28px;
        border-radius: 2px;
        background-color: rgba(255, 255, 255, 0.55);
    }
`;

const Coffee = styled.div<{ $empty: boolean }>`
    box-sizing: border-box;
    width: 100%;
    border-radius: 0 0 6px 6px;
    background-color: #5a3216;
    background-image: linear-gradient(90deg, #4a2810, #6f4020 50%, #4a2810);
    border-top: ${({ $empty }) => ($empty ? 0 : "3px solid #c69c6d")};
    transition: height 0.3s;
`;

const MugHandle = styled.div`
    position: absolute;
    top: 7px;
    right: -17px;
    box-sizing: border-box;
    width: 15px;
    height: 22px;
    border: 4px solid rgba(255, 255, 255, 0.9);
    border-left: 0;
    border-radius: 0 12px 12px 0;
`;

export default function Mug() {
    const coffee = useAppSelector(state => state.coffee);
    const spilled = useAppSelector(state => state.spill);
    const dispatch = useAppDispatch();
    const hasCoffee = coffee > 0;
    const hint = spilled ? "Wipe up the coffee" : hasCoffee ? "Take a sip (and move it gently)" : "Refill the mug";

    return (
        <Root
            data-node="mug"
            data-mug
            data-spilled={spilled}
            title={hint}
            onClick={() => dispatch(spilled ? wipeSpill("mug") : sipCoffee())}
        >
            <Steam>
                {hasCoffee && <Wisp />}
                {hasCoffee && <Wisp />}
            </Steam>
            {spilled && <Puddle data-puddle />}
            <Cup $tipped={spilled}>
                <Coffee $empty={!hasCoffee} style={{ height: `${(coffee / MUG_SIPS) * 100}%` }} />
                <MugHandle />
            </Cup>
        </Root>
    );
}
