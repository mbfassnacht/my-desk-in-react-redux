# my-desk-in-react-redux
My desk in react redux is a funny showcase to show how components interact with each others with a proper react-redux setup.

## WHAT YOU CAN DO
- **Tower**: press the power button to boot the computer, press it again to shut down.
- **Monitor**: has its own power button. The computer keeps running while the monitor is off.
- **Desk setup menu** (top right): add or remove every item on the desk, choose between one and three screens (or none), and switch between a normal desk and a standing desk.
- **Keyboard and laptop**: in the same menu, pick the type of keyboard (mechanical, slim or retro) and its language (English, German, French or Spanish layout), add a laptop, and put the laptop on a stand. The laptop's screen is one more screen of the computer.
- **Screens**: each one has S / M / L buttons and a remove button on its chin, and runs its own app. Drag them wherever you like: the cursor moves between them the way they stand on the desk, and the keyboard types into the screen the cursor is on.
- **Share** (button in the top right): download a picture of your desk, or copy a link that rebuilds it (desk type, items, screen sizes and where everything stands).
- **Remembered**: the desk is saved in your browser's local storage, so when you come back everything is as you left it: the arrangement, the note, open apps, scores, even a game in progress. "Start over with a fresh desk" in the menu clears it.
- **Mouse**: drag it around its pad to move the on-screen cursor. The left button clicks whatever the cursor points at, the right button changes the wallpaper on the desktop.
- **Keyboard**: click the keys or type on your real keyboard.
- **Desktop apps**: Notes, Bug Hunt (mouse game), Type Rush (typing game) and Camera (shows your webcam, with your permission).
- **Speakers**: every sound plays through them. Each has a volume knob for its own channel.
- **Camera**: the lens follows your cursor and the light turns on while the Camera app is open.
- **Lamp and mug**: the lamp lights the room. Three sips of coffee make the cursor shake for a while.
- **Rearrange**: drag any device by the grip in its top left corner.
- **Easter eggs**: there are a few. Try typing a word for a celebration, a famous cheat code with the arrow keys, leaving the computer idle, or being rough with the power button.

## HOW IT IS WIRED
Built with React, Redux Toolkit, TypeScript, styled-components and Vite.

Every device is a functional component that only dispatches actions or reads the store, they never talk to each other directly.
- `src/js/reducers` holds all the state, including the apps and games. It is pure: random numbers come from a seed stored in the state.
- `src/js/middleware/timers.ts` owns everything that happens later (boot, shutdown, game clock, screensaver).
- `src/js/audio` subscribes to the store and plays each new sound.
- `src/js/share` builds and reads share links, and renders the picture of the desk.
- `src/js/persistence` saves the state to local storage and checks it field by field when reading it back.
- `src/js/components` has one folder per device. Styles live next to the component as styled-components; the desk passes the state of the room (dark, party mode, desk type) to all of them through the styled-components theme.
