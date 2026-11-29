import styled from "styled-components";
import { toggleMonitor } from "../../actions/index";
import { POWER_OFF } from "../../constants/power";
import { getPictureSize } from "../../constants/monitors";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import Display from "../display/Display";
import powerButton from "../../../svg/powerButton.svg";
import { castShadow, dimmedInTheDark } from "../theme";

// The bezel adds 10px on each side of the picture.
const BEZEL = 20;
const METAL = "linear-gradient(90deg, #7d8087, #d6d8dd 45%, #8b8e95)";
const DARK_METAL = "linear-gradient(90deg, #2c2e33, #6b6e75 45%, #2c2e33)";

const Root = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

// The chin under the screen, with the brand, status light and power button.
// Size, mount and rotation are chosen in the desk shop.
const Chin = styled.div`
    position: relative;
    height: 28px;
    width: 100%;
    border-radius: 0 0 12px 12px;
    background-color: #18181b;
    background-image: linear-gradient(#232327, #121214);
    box-shadow: 0 0 0 1px #33333a, ${castShadow(0.6, 10, 14, 0.35)};

    &::before {
        content: 'DESKVIEW';
        position: absolute;
        left: 14px;
        top: 8px;
        font-size: 9px;
        letter-spacing: 4px;
        color: #6d6d75;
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

/* Its own stand: a column on a foot. */
const Stand = styled.div`
    ${dimmedInTheDark(0.6)}
`;

const Column = styled.div`
    width: 40px;
    height: 34px;
    margin: 0 auto;
    background-image: ${METAL};
`;

const Foot = styled.div`
    width: 180px;
    height: 12px;
    margin: 0 auto;
    border-radius: 10px 10px 3px 3px;
    background-image: linear-gradient(#e2e4e8, #8b8e95);
    box-shadow: ${castShadow(1, 5, 7)};
    transition: box-shadow 0.4s;
`;

/* A monitor arm: a pole clamped to the desk, with a jointed arm that holds the
   screen well above it. */
const Arm = styled.div`
    position: relative;
    width: 150px;
    height: 104px;
    ${dimmedInTheDark(0.6)}
`;

const ArmPole = styled.div`
    position: absolute;
    left: 96px;
    top: 26px;
    bottom: 10px;
    width: 14px;
    border-radius: 4px 4px 0 0;
    background-image: ${DARK_METAL};
`;

// From the back of the screen (top middle) out and down to the top of the pole.
const ArmReach = styled.div`
    position: absolute;
    left: 71px;
    top: 0;
    width: 12px;
    height: 46px;
    border-radius: 6px;
    background-image: ${DARK_METAL};
    transform-origin: top center;
    transform: rotate(-48deg);
`;

const ArmJoint = styled.div<{ $left: number; $top: number }>`
    position: absolute;
    left: ${({ $left }) => $left}px;
    top: ${({ $top }) => $top}px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #17181b;
    box-shadow: inset 0 0 0 4px #4a4d55;
`;

const ArmClamp = styled.div`
    position: absolute;
    left: 78px;
    bottom: 0;
    width: 50px;
    height: 12px;
    border-radius: 3px;
    background-image: linear-gradient(#4a4d55, #17181b);
    box-shadow: ${castShadow(1, 5, 7)};
    transition: box-shadow 0.4s;
`;

export default function Monitor({ id }: { id: number }) {
    const hasSignal = useAppSelector(state => state.power !== POWER_OFF);
    const monitor = useAppSelector(state => state.monitors.find(candidate => candidate.id === id));
    const dispatch = useAppDispatch();

    if (!monitor) {
        return null;
    }

    const picture = getPictureSize(monitor);
    const statusColor = !monitor.on ? null : hasSignal ? "#4d8dff" : "#ff3b30";

    return (
        <Root data-monitor data-mount={monitor.mount} data-rotated={monitor.rotated}>
            <div style={{ width: picture.width + BEZEL }}>
                <Display
                    id={id}
                    width={picture.width}
                    height={picture.height}
                    on={monitor.on}
                    variant="monitor"
                    onWake={() => dispatch(toggleMonitor(id))}
                />
                <Chin>
                    <StatusLight $color={statusColor} />
                    <PowerButton data-monitor-power onClick={() => dispatch(toggleMonitor(id))}>
                        <img src={powerButton} alt="Monitor power button" />
                    </PowerButton>
                </Chin>
            </div>
            {monitor.mount === "arm" ? (
                <Arm>
                    <ArmReach />
                    <ArmPole />
                    <ArmJoint $left={65} $top={-6} />
                    <ArmJoint $left={93} $top={20} />
                    <ArmClamp />
                </Arm>
            ) : (
                <Stand>
                    <Column />
                    <Foot />
                </Stand>
            )}
        </Root>
    );
}
