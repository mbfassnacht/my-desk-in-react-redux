import styled from "styled-components";
import { removeMonitor, resizeMonitor, toggleMonitor } from "../../actions/index";
import { POWER_OFF } from "../../constants/power";
import { MONITOR_SIZES, MONITOR_SIZE_ORDER } from "../../constants/monitors";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import Display from "../display/Display";
import powerButton from "../../../svg/powerButton.svg";
import { dimmedInTheDark } from "../theme";

// The bezel adds 10px on each side of the picture.
const BEZEL = 20;

const Root = styled.div``;

// The chin under the screen, with the size buttons, brand, status light and power button.
const Chin = styled.div`
    position: relative;
    height: 28px;
    width: 100%;
    border-radius: 0 0 12px 12px;
    background-color: #18181b;
    background-image: linear-gradient(#232327, #121214);
    box-shadow: 0 0 0 1px #33333a, 0 10px 14px rgba(0, 0, 0, 0.35);

    &::before {
        content: 'DESKVIEW';
        position: absolute;
        left: 0;
        right: 0;
        top: 8px;
        text-align: center;
        font-size: 9px;
        letter-spacing: 4px;
        color: #6d6d75;
    }
`;

const ChinButtons = styled.div`
    position: absolute;
    left: 12px;
    top: 6px;
    display: flex;
`;

const ChinButton = styled.span<{ $current?: boolean; $remove?: boolean }>`
    width: 16px;
    height: 16px;
    margin-right: 3px;
    margin-left: ${({ $remove }) => ($remove ? "5px" : 0)};
    border-radius: 4px;
    background-color: ${({ $current }) => ($current ? "#4d8dff" : "#2c2c31")};
    color: ${({ $current }) => ($current ? "#ffffff" : "#8a8a93")};
    font-size: ${({ $remove }) => ($remove ? "13px" : "9px")};
    font-weight: bold;
    line-height: 16px;
    text-align: center;
    cursor: pointer;
    user-select: none;

    &:hover {
        background-color: ${({ $current, $remove }) => ($remove ? "#e5484d" : $current ? "#4d8dff" : "#3d3d45")};
        color: #ffffff;
    }
`;

const StatusLight = styled.div<{ $color: string | null }>`
    position: absolute;
    right: 38px;
    top: 12px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: ${({ $color }) => $color ?? "#2c2c31"};
    box-shadow: ${({ $color }) => ($color ? `0 0 6px ${$color}` : "none")};
`;

const PowerButton = styled.div`
    position: absolute;
    right: 14px;
    top: 7px;
    width: 14px;
    height: 14px;
    cursor: pointer;
    opacity: 0.8;

    &:hover {
        opacity: 1;
    }

    img {
        display: block;
        width: 100%;
        height: 100%;
    }
`;

const Stand = styled.div`
    ${dimmedInTheDark(0.6)}
`;

const Column = styled.div`
    width: 40px;
    height: 34px;
    margin: 0 auto;
    background-image: linear-gradient(90deg, #7d8087, #d6d8dd 45%, #8b8e95);
`;

const Foot = styled.div`
    width: 180px;
    height: 12px;
    margin: 0 auto;
    border-radius: 10px 10px 3px 3px;
    background-image: linear-gradient(#e2e4e8, #8b8e95);
    box-shadow: 0 5px 6px rgba(0, 0, 0, 0.45);
`;

export default function Monitor({ id }: { id: number }) {
    const hasSignal = useAppSelector(state => state.power !== POWER_OFF);
    const monitor = useAppSelector(state => state.monitors.find(candidate => candidate.id === id));
    const dispatch = useAppDispatch();

    if (!monitor) {
        return null;
    }

    const size = MONITOR_SIZES[monitor.size];
    const statusColor = !monitor.on ? null : hasSignal ? "#4d8dff" : "#ff3b30";

    return (
        <Root style={{ width: size.width + BEZEL }}>
            <Display id={id} width={size.width} height={size.height} on={monitor.on} variant="monitor" />
            <Chin>
                <ChinButtons>
                    {MONITOR_SIZE_ORDER.map(option => (
                        <ChinButton
                            key={option}
                            $current={option === monitor.size}
                            title={`Make this screen ${option}`}
                            data-size={option}
                            onClick={() => dispatch(resizeMonitor(id, option))}
                        >
                            {MONITOR_SIZES[option].label}
                        </ChinButton>
                    ))}
                    <ChinButton $remove title="Remove this screen" data-remove onClick={() => dispatch(removeMonitor(id))}>
                        ×
                    </ChinButton>
                </ChinButtons>
                <StatusLight $color={statusColor} />
                <PowerButton data-monitor-power onClick={() => dispatch(toggleMonitor(id))}>
                    <img src={powerButton} alt="Monitor power button" />
                </PowerButton>
            </Chin>
            <Stand>
                <Column />
                <Foot />
            </Stand>
        </Root>
    );
}
