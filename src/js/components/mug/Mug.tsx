import styled, { keyframes } from "styled-components";
import { sipCoffee } from "../../actions/index";
import { MUG_SIPS } from "../../constants/apps";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { dimmedInTheDark } from "../theme";

const rise = keyframes`
    from { transform: translateY(8px); opacity: 0; }
    40% { opacity: 1; }
    to { transform: translateY(-8px); opacity: 0; }
`;

// A glass mug on a cork coaster, so the coffee level stays visible.
const Root = styled.div`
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

const Cup = styled.div`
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
    box-shadow: 0 5px 6px rgba(0, 0, 0, 0.35);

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
    const dispatch = useAppDispatch();
    const hasCoffee = coffee > 0;

    return (
        <Root data-node="mug" title={hasCoffee ? "Take a sip" : "Refill the mug"} onClick={() => dispatch(sipCoffee())}>
            <Steam>
                {hasCoffee && <Wisp />}
                {hasCoffee && <Wisp />}
            </Steam>
            <Cup>
                <Coffee $empty={!hasCoffee} style={{ height: `${(coffee / MUG_SIPS) * 100}%` }} />
                <MugHandle />
            </Cup>
        </Root>
    );
}
