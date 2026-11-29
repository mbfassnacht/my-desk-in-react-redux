import { useSyncExternalStore } from "react";
import styled from "styled-components";
import { toggleLog } from "../../actions/index";
import { getNodeLabel } from "../../inspector/inspect";
import { clearLog, getLogEntries, subscribeToLog } from "../../inspector/log";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

const Panel = styled.div`
    position: fixed;
    left: 14px;
    bottom: 14px;
    z-index: 1001;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 400px;
    max-width: calc(100vw - 28px);
    max-height: 46vh;
    border-radius: 14px;
    background-color: rgba(20, 23, 29, 0.96);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45), inset 0 0 0 2px #2d323d;
    color: #e8eaf0;
    font-family: Menlo, Consolas, monospace;
    font-size: 11px;
`;

const Header = styled.div`
    display: flex;
    align-items: center;
    padding: 10px 12px 8px 14px;
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
    font-size: 13px;
    font-weight: bold;
`;

const Title = styled.span`
    flex: 1;
`;

const HeaderButton = styled.button`
    margin-left: 6px;
    padding: 3px 9px;
    border: 0;
    border-radius: 9px;
    background-color: #2d323d;
    color: #c5cad6;
    font: inherit;
    font-weight: normal;
    cursor: pointer;

    &:hover {
        background-color: #3a404d;
        color: #ffffff;
    }
`;

const Legend = styled.p`
    margin: 0;
    padding: 0 14px 8px 14px;
    color: #8d94a3;
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
`;

const List = styled.ol`
    flex: 1;
    min-height: 0;
    margin: 0;
    padding: 0 8px 8px 8px;
    overflow-y: auto;
    list-style: none;
`;

const Entry = styled.li`
    padding: 6px 8px;
    border-top: 1px solid #2d323d;
    line-height: 1.5;
    word-break: break-word;
`;

const Type = styled.span`
    color: #b98cff;
    font-weight: bold;
`;

const Count = styled.span`
    margin-left: 6px;
    padding: 0 5px;
    border-radius: 7px;
    background-color: #2d323d;
    color: #ffd35c;
`;

const Payload = styled.span`
    margin-left: 8px;
    color: #9aa3b5;
`;

const Receivers = styled.span`
    color: #61dafb;
`;

const Dim = styled.span`
    color: #8d94a3;
`;

const Empty = styled.p`
    margin: 0;
    padding: 4px 14px 14px 14px;
    color: #8d94a3;
`;

// Every action that went through the store, newest first: who dispatched it,
// which components re-rendered, and which parts of the state it changed.
export default function ActionLog() {
    const open = useAppSelector(state => state.inspector.log);
    const entries = useSyncExternalStore(subscribeToLog, getLogEntries);
    const dispatch = useAppDispatch();

    if (!open) {
        return null;
    }

    return (
        <Panel data-action-log>
            <Header>
                <Title>Redux action log</Title>
                <HeaderButton type="button" onClick={clearLog}>Clear</HeaderButton>
                <HeaderButton type="button" aria-label="Close the action log" onClick={() => dispatch(toggleLog())}>×</HeaderButton>
            </Header>
            <Legend>
                dispatched by → store → <Receivers>components that re-render</Receivers>
            </Legend>
            {entries.length === 0 && <Empty>Nothing yet. Press a key, move the mouse or flip a switch.</Empty>}
            <List>
                {entries.slice().reverse().map(entry => (
                    <Entry key={entry.id} data-log-entry={entry.type}>
                        <div>
                            <Type>{entry.type}</Type>
                            {entry.count > 1 && <Count>×{entry.count}</Count>}
                            {entry.payload && <Payload>{entry.payload}</Payload>}
                        </div>
                        <div>
                            {getNodeLabel(entry.source)} <Dim>→ store →</Dim>{" "}
                            {entry.receivers.length > 0
                                ? <Receivers>{entry.receivers.map(getNodeLabel).join(", ")}</Receivers>
                                : <Dim>no device re-renders</Dim>}
                        </div>
                        <Dim>
                            {entry.changed.length > 0 ? `state changed: ${entry.changed.join(", ")}` : "state unchanged"}
                        </Dim>
                    </Entry>
                ))}
            </List>
        </Panel>
    );
}
