import styled from "styled-components";

// Shared by the two games.

export const Game = styled.div`
    display: flex;
    flex-direction: column;
    height: 100%;
`;

export const Status = styled.div`
    display: flex;
    justify-content: space-around;
    height: 16px;
    line-height: 16px;
    font-size: 11px;
    background-color: #23262e;
    color: #ffd35c;
`;

export const Field = styled.div`
    position: relative;
    flex: 1;
    min-height: 0;
    background-color: #e9f7df;
    background-image: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.7) 0%, transparent 70%);
    color: #23262e;
`;

export const Message = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    text-align: center;

    p {
        margin: 0 10px 12px 10px;
    }
`;

export const StartButton = styled.span`
    padding: 6px 14px;
    border: 1px solid #a67d12;
    border-radius: 12px;
    background-color: #ffd35c;
    box-shadow: 0 2px 0 #a67d12;
    font-weight: bold;

    &.is-hovered {
        background-color: #ffe596;
    }
`;
