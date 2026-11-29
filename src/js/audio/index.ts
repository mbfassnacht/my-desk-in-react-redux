import type { Store } from "@reduxjs/toolkit";
import { MAX_VOLUME } from "../constants/apps";
import type { DeskState, SoundName, Volume } from "../types";

// [frequency, start offset (s), duration (s), wave, peak gain]
type Note = [number, number, number, OscillatorType, number];

const SOUNDS: Record<SoundName, Note[]> = {
    key: [[1400, 0, 0.03, "square", 0.12]],
    click: [[700, 0, 0.04, "square", 0.16]],
    beep: [[880, 0, 0.14, "square", 0.16]],
    chime: [
        [523, 0, 0.5, "triangle", 0.3],
        [659, 0.12, 0.5, "triangle", 0.3],
        [784, 0.24, 0.5, "triangle", 0.3],
        [1047, 0.36, 0.8, "triangle", 0.3],
    ],
    shutdown: [
        [784, 0, 0.25, "triangle", 0.3],
        [587, 0.15, 0.25, "triangle", 0.3],
        [392, 0.3, 0.6, "triangle", 0.3],
    ],
    error: [
        [150, 0, 0.35, "sawtooth", 0.25],
        [110, 0.12, 0.4, "sawtooth", 0.25],
    ],
    score: [
        [880, 0, 0.08, "triangle", 0.3],
        [1320, 0.07, 0.14, "triangle", 0.3],
    ],
    gameover: [
        [660, 0, 0.18, "triangle", 0.3],
        [494, 0.16, 0.18, "triangle", 0.3],
        [330, 0.32, 0.45, "triangle", 0.3],
    ],
    fanfare: [
        [523, 0, 0.1, "square", 0.16],
        [523, 0.12, 0.1, "square", 0.16],
        [523, 0.24, 0.1, "square", 0.16],
        [698, 0.36, 0.25, "square", 0.16],
        [880, 0.6, 0.5, "square", 0.16],
    ],
};

const PARTY_NOTES = [262, 330, 392, 523, 392, 330, 294, 392];
const PARTY_STEP_MS = 190;

let context: AudioContext | null = null;
let leftGain: GainNode | null = null;
let rightGain: GainNode | null = null;

function ensureContext() {
    if (context) {
        return context;
    }
    const AudioContextClass = window.AudioContext
        || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) {
        return null;
    }
    context = new AudioContextClass();
    // One gain per speaker, merged into the left and right output channels.
    const merger = context.createChannelMerger(2);
    leftGain = context.createGain();
    rightGain = context.createGain();
    leftGain.connect(merger, 0, 0);
    rightGain.connect(merger, 0, 1);
    merger.connect(context.destination);
    return context;
}

function playNotes(notes: Note[], volume: Volume) {
    const audio = ensureContext();
    if (!audio || !leftGain || !rightGain) {
        return;
    }
    const left = leftGain;
    const right = rightGain;
    if (audio.state === "suspended") {
        audio.resume();
    }
    left.gain.value = volume.left / MAX_VOLUME;
    right.gain.value = volume.right / MAX_VOLUME;

    notes.forEach(([frequency, offset, duration, wave, peak]) => {
        const start = audio.currentTime + offset;
        const oscillator = audio.createOscillator();
        const envelope = audio.createGain();
        oscillator.type = wave;
        oscillator.frequency.value = frequency;
        envelope.gain.setValueAtTime(0.0001, start);
        envelope.gain.exponentialRampToValueAtTime(peak, start + 0.008);
        envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(envelope);
        envelope.connect(left);
        envelope.connect(right);
        oscillator.start(start);
        oscillator.stop(start + duration + 0.02);
    });
}

// A speaker that has been taken off the desk is silent.
function speakerVolume(state: DeskState): Volume {
    return {
        left: state.items.speakerLeft ? state.volume.left : 0,
        right: state.items.speakerRight ? state.volume.right : 0,
    };
}

// Plays every new sound that appears in the store, through the two speakers.
export default function attachAudio(store: Store<DeskState>) {
    let lastSoundId = store.getState().sound.id;
    let partyTimer: ReturnType<typeof setInterval> | null = null;
    let partyStep = 0;

    store.subscribe(() => {
        const state = store.getState();

        if (state.sound.id !== lastSoundId) {
            lastSoundId = state.sound.id;
            if (state.sound.name) {
                playNotes(SOUNDS[state.sound.name], speakerVolume(state));
            }
        }

        if (state.partyMode && !partyTimer) {
            partyTimer = setInterval(() => {
                const frequency = PARTY_NOTES[partyStep % PARTY_NOTES.length];
                partyStep += 1;
                playNotes([[frequency, 0, 0.16, "square", 0.1]], speakerVolume(store.getState()));
            }, PARTY_STEP_MS);
        } else if (!state.partyMode && partyTimer) {
            clearInterval(partyTimer);
            partyTimer = null;
        }
    });
}
