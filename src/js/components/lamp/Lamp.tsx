import styled, { css } from "styled-components";
import { toggleLamp } from "../../actions/index";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { dimmedInTheDark } from "../theme";

const Root = styled.div<{ $on: boolean }>`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 80px;
    margin: 20px 10px 5px 10px;
    cursor: pointer;
    ${dimmedInTheDark(0.5)}

    /* The cone of light under the shade. */
    ${({ $on }) => $on && css`
        &::after {
            content: '';
            position: absolute;
            top: 42px;
            left: 50%;
            width: 60px;
            height: 0;
            margin-left: -70px;
            border-left: 40px solid transparent;
            border-right: 40px solid transparent;
            border-bottom: 112px solid rgba(255, 236, 150, 0.2);
            pointer-events: none;
        }
    `}
`;

const Shade = styled.div`
    width: 30px;
    height: 0;
    border-left: 20px solid transparent;
    border-right: 20px solid transparent;
    border-bottom: 42px solid #e4572e;
    filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.3));
`;

const Bulb = styled.div<{ $on: boolean }>`
    width: 24px;
    height: 12px;
    border-radius: 0 0 12px 12px;
    background-color: ${({ $on }) => ($on ? "#fff3b0" : "#8b8e95")};
    box-shadow: ${({ $on }) => ($on ? "0 6px 30px 14px rgba(255, 226, 122, 0.75)" : "none")};
`;

const Arm = styled.div`
    width: 6px;
    height: 90px;
    background-image: linear-gradient(90deg, #9c7a2e, #f0d27a 50%, #9c7a2e);
`;

const Base = styled.div`
    width: 60px;
    height: 10px;
    border-radius: 8px 8px 2px 2px;
    background-image: linear-gradient(#f0d27a, #9c7a2e);
    box-shadow: 0 5px 6px rgba(0, 0, 0, 0.4);
`;

export default function Lamp() {
    const lampOn = useAppSelector(state => state.lampOn);
    const dispatch = useAppDispatch();

    return (
        <Root
            $on={lampOn}
            data-node="lamp"
            title={lampOn ? "Switch the lamp off" : "Switch the lamp on"}
            onClick={() => dispatch(toggleLamp())}
        >
            <Shade />
            <Bulb $on={lampOn} />
            <Arm />
            <Base />
        </Root>
    );
}
