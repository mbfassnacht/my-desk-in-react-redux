import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useAppSelector } from "../../store/hooks";

const Viewfinder = styled.div`
    height: 100%;
    background-color: #000000;
    color: #ffffff;
`;

const Video = styled.video`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scaleX(-1);
`;

const Notice = styled.p`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    margin: 0;
    padding: 10px;
`;

// Shows the visitor's webcam while it is on a screen, and lets go of it afterwards.
function CameraFeed() {
    const video = useRef<HTMLVideoElement>(null);
    const [status, setStatus] = useState<"starting" | "live" | "unavailable">("starting");

    useEffect(() => {
        let stream: MediaStream | null = null;
        let closed = false;

        if (!navigator.mediaDevices?.getUserMedia) {
            setStatus("unavailable");
            return;
        }

        navigator.mediaDevices.getUserMedia({ video: true, audio: false }).then(granted => {
            // The app was closed while the browser was still asking.
            if (closed) {
                granted.getTracks().forEach(track => track.stop());
                return;
            }
            stream = granted;
            if (video.current) {
                video.current.srcObject = granted;
            }
            setStatus("live");
        }).catch(() => {
            if (!closed) {
                setStatus("unavailable");
            }
        });

        return () => {
            closed = true;
            stream?.getTracks().forEach(track => track.stop());
        };
    }, []);

    return (
        <Viewfinder>
            <Video ref={video} autoPlay muted playsInline />
            {status === "starting" && <Notice>Waiting for the camera...</Notice>}
            {status === "unavailable" && (
                <Notice>No camera signal. Allow camera access in your browser and reopen the app.</Notice>
            )}
        </Viewfinder>
    );
}

// Without the camera on the desk there is nothing to show, and the webcam is not asked for.
export default function CameraApp() {
    const hasCamera = useAppSelector(state => state.items.camera);

    if (!hasCamera) {
        return (
            <Viewfinder>
                <Notice>No camera connected. Add one from the desk setup menu.</Notice>
            </Viewfinder>
        );
    }
    return <CameraFeed />;
}
