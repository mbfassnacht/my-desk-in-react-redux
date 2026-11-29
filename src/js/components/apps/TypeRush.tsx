import styled from "styled-components";
import { startTypeRush } from "../../actions/index";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { Field, Game, Message, StartButton, Status } from "./Game.styles";

const Word = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    /* Smaller on a narrow (upright) screen, so the longest word still fits. */
    font-size: min(30px, 13cqw);
    font-weight: bold;
    letter-spacing: min(4px, 1.5cqw);
    color: #a9b2a2;
`;

const Typed = styled.span`
    color: #1f9d55;
`;

export default function TypeRush() {
    const game = useAppSelector(state => state.typeRush);
    const dispatch = useAppDispatch();
    const over = game.status === "over";

    return (
        <Game>
            <Status>
                <span>Words {game.score}</span>
                <span>Time {game.timeLeft}s</span>
                <span>Best {game.best}</span>
            </Status>
            <Field>
                {game.status === "playing" ? (
                    <Word data-word={game.word}>
                        <Typed>{game.typed}</Typed>
                        <span>{game.word.slice(game.typed.length)}</span>
                    </Word>
                ) : (
                    <Message>
                        <p>{over ? `Time is up! You typed ${game.score} words.` : "Type each word as fast as you can."}</p>
                        <StartButton data-clickable data-start onClick={() => dispatch(startTypeRush())}>
                            {over ? "Play again" : "Start"} (or press return)
                        </StartButton>
                    </Message>
                )}
            </Field>
        </Game>
    );
}
