import styled from "styled-components";
import { startBugHunt, squashBug } from "../../actions/index";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { Field, Game, Message, StartButton, Status } from "./Game.styles";

const BUG_SIZE = 28;

const Bug = styled.span`
    position: absolute;
    width: ${BUG_SIZE}px;
    height: ${BUG_SIZE}px;
    font-size: 22px;
    line-height: ${BUG_SIZE}px;
    text-align: center;
    border-radius: 50%;

    &.is-hovered {
        background-color: rgba(229, 72, 77, 0.3);
        box-shadow: 0 0 0 2px #e5484d;
    }
`;

export default function BugHunt() {
    const game = useAppSelector(state => state.bugHunt);
    const dispatch = useAppDispatch();
    const over = game.status === "over";

    return (
        <Game>
            <Status>
                <span>Score {game.score}</span>
                <span>Time {game.timeLeft}s</span>
                <span>Best {game.best}</span>
            </Status>
            <Field>
                {game.status === "playing" ? (
                    <Bug
                        data-clickable
                        data-bug
                        onClick={() => dispatch(squashBug())}
                        style={{
                            left: `calc(${game.bug.x} * (100% - ${BUG_SIZE}px))`,
                            top: `calc(${game.bug.y} * (100% - ${BUG_SIZE}px))`,
                        }}
                    >
                        🐞
                    </Bug>
                ) : (
                    <Message>
                        <p>{over ? `Time is up! You squashed ${game.score}.` : "Point at the bugs and left click to squash them."}</p>
                        <StartButton data-clickable data-start onClick={() => dispatch(startBugHunt())}>
                            {over ? "Play again" : "Start"}
                        </StartButton>
                    </Message>
                )}
            </Field>
        </Game>
    );
}
