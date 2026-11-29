import styled, { keyframes } from "styled-components";
import { useAppSelector } from "../../store/hooks";

const blink = keyframes`
    to { visibility: hidden; }
`;

// Ruled paper. A short note starts at the top; a long one keeps its last lines in view.
const Paper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    box-sizing: border-box;
    height: 100%;
    padding: 5px 6px;
    overflow: hidden;
    background-color: #fffdf3;
    background-image: repeating-linear-gradient(transparent 0px, transparent 14px, #dfe6f5 14px, #dfe6f5 15px);
    line-height: 15px;
    color: #23262e;
`;

const Text = styled.div`
    flex-shrink: 0;
    margin-bottom: auto;
    white-space: pre-wrap;
    word-break: break-all;
`;

const Caret = styled.span`
    display: inline-block;
    width: 6px;
    height: 12px;
    vertical-align: text-bottom;
    background-color: #2f6fd0;
    animation: ${blink} 1s steps(2, start) infinite;
`;

export default function Notes() {
    const text = useAppSelector(state => state.editorText);

    return (
        <Paper>
            <Text data-note>
                {text}<Caret />
            </Text>
        </Paper>
    );
}
