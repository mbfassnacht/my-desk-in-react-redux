import styled from "styled-components";

const Ribbon = styled.a`
    position: absolute;
    top: 34px;
    left: -52px;
    z-index: 1000;
    width: 210px;
    padding: 6px 0;
    transform: rotate(-45deg);
    background-color: #007200;
    border-top: 1px dashed rgba(255, 255, 255, 0.6);
    border-bottom: 1px dashed rgba(255, 255, 255, 0.6);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
    color: #ffffff;
    font-size: 13px;
    font-weight: bold;
    text-align: center;
    text-decoration: none;

    &:hover {
        background-color: #008f00;
    }

    /* Smaller on a phone, where the buttons in the other corner need the room. */
    @media (max-width: 700px) {
        top: 20px;
        left: -66px;
        font-size: 10px;
        padding: 3px 0;
    }
`;

export default function ForkRibbon() {
    return <Ribbon href="https://github.com/mbfassnacht/my-desk-in-react-redux">Fork me on GitHub</Ribbon>;
}
