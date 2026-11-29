# my-desk-in-react-redux
My desk in react redux is a funny showcase to show how components interact with each others with a proper react-redux setup.

-> -> -> [Demo](https://mbfassnacht.github.io/my-desk-in-react-redux/)

Want to work on it? See [For developers](#for-developers).

## SEE REDUX AT WORK
The desk is made to learn React and Redux, so it shows what Redux does:
- **Connections**: every device is connected to a box on the wall that stands for the store. The "Redux" button in the top right switches between cables (drawn behind the devices), wireless (nothing drawn, you only see the actions travel) and off.
- **Actions you can watch**: when a device dispatches an action, a purple dot travels from it to the store. Then blue dots travel from the store to every device that re-renders, which are exactly the ones that read a part of the state that changed. Press a key with the note open and with it closed, and compare.
- **Action log**: switch it on from the same button. For every action it shows the type and payload, who dispatched it, which devices re-rendered and which parts of the state changed. Actions from the timers middleware and the menu show up too.

## WHAT YOU CAN DO
- **Tower**: press the power button to boot the computer, press it again to shut down. A laptop is a computer too: it has its own power button, so with a laptop on the desk you don't need the tower.
- **Monitor**: has its own power button. The computer keeps running while the monitor is off.
- **Desk shop** (button in the top right): put your desk together and share how it looks.
  - **Desk**: normal or standing, three widths (120, 160 or 200 cm) and six colours.
  - **Screens**: none to three. For each one choose the size (S / M / L), its own stand or a monitor arm, and whether it stands upright.
  - **Devices**: add or remove every device, a laptop and a stand for it. The setup needs a tower or a laptop to run.
  - **Decoration**: a plant, a cactus, books and a photo frame.
  - **Keyboard**: mechanical, slim or retro, with an English, German, French or Spanish layout.
- **Screens**: each one runs its own app. Drag them wherever you like: the cursor moves between them the way they stand on the desk, also onto an upright one, and the keyboard types into the screen the cursor is on.
- **Share** (button in the top right): download a picture of your desk, or copy a link that rebuilds it (desk type, items, screen sizes and where everything stands).
- **Remembered**: the desk is saved in your browser's local storage, so when you come back everything is as you left it: the arrangement, the note, open apps, scores, even a game in progress. "Start over with a fresh desk" in the menu clears it.
- **Mouse**: drag it around its pad to move the on-screen cursor. The left button clicks whatever the cursor points at, the right button changes the wallpaper on the desktop.
- **Keyboard**: click the keys or type on your real keyboard.
- **Desktop apps**: Notes, Bug Hunt (mouse game), Type Rush (typing game) and Camera (shows your webcam, with your permission).
- **Speakers**: every sound plays through them. Each has a volume knob for its own channel.
- **Camera**: the lens follows your cursor and the light turns on while the Camera app is open.
- **Lamp and mug**: the lamp lights the room, and everything on the desk throws its shadow away from it: drag the lamp to the other end and the shadows turn. Three sips of coffee make the cursor shake for a while. Move the mug gently: dragged around too fast it falls over, and with coffee in the keyboard nothing types until you wipe it up. That is one device changing how another behaves, with a single action.
- **Rearrange**: drag any device by the grip in its top left corner.
- **Phones and small windows**: the desk never falls apart and the page never scrolls. When the window is too narrow or too low for the scene, the whole scene is drawn smaller until it fits. On a touch screen the screens are touch screens (tap what you want to click; tap a dark monitor to switch it on), and touching the desk's keyboard brings up the phone's own keyboard. Turn the phone sideways or pinch to zoom for a closer look.
- **Easter eggs**: there are a few. Try typing a word for a celebration, a famous cheat code with the arrow keys, leaving the computer idle, or being rough with the power button.

## FOR DEVELOPERS
### Run it locally
You need [Node.js](https://nodejs.org) 24 (the version the deployment uses) and [pnpm](https://pnpm.io) 10. If you don't have pnpm, `corepack enable` gives you the version this project pins in `package.json`.

```bash
git clone git@github.com:mbfassnacht/my-desk-in-react-redux.git
cd my-desk-in-react-redux
pnpm install
pnpm start
```

Then open http://localhost:3000/my-desk-in-react-redux/. The page reloads as you edit.

### Commands
```bash
# Start the development server
pnpm start

# Type-check, then build the production version into build/
pnpm build

# Serve the production build locally, to check it before deploying
pnpm preview

# Type-check only
pnpm typecheck

# Run the unit tests once
pnpm test

# Re-run the unit tests on every change
pnpm test:watch
```

### Tests
The tests are in `src/js/reducers/index.test.ts` and run with [Vitest](https://vitest.dev). They cover the logic that has no user interface: the reducer, share links, what is saved to local storage, and the Redux inspector. There are no component tests.

### Deployment
Every push to `master` runs `.github/workflows/deploy.yml`: it type-checks, tests and builds, then publishes `build/` to the `gh-pages` branch, which GitHub Pages serves as the demo. Pull requests run the same checks without deploying.

The app is served from `/my-desk-in-react-redux/`. That path is set as `base` in `vite.config.ts`; change it there if you host it somewhere else.

### While developing
- The desk is saved in local storage under the key `my-desk-in-react-redux`. Use "Start over with a fresh desk" in the desk shop, or delete that key, to get back to a new desk.
- Switch on the action log (the "Redux" button) to see every action and what it changed.

## HOW IT IS WIRED
Built with React, Redux Toolkit, TypeScript, styled-components and Vite.

Every device is a functional component that only dispatches actions or reads the store, they never talk to each other directly.
- `src/js/reducers` holds all the state, including the apps and games. It is pure: random numbers come from a seed stored in the state.
- `src/js/middleware/timers.ts` owns everything that happens later (boot, shutdown, game clock, screensaver).
- `src/js/audio` subscribes to the store and plays each new sound.
- `src/js/share` builds and reads share links, and renders the picture of the desk.
- `src/js/inspector` works out, for each action, who dispatched it and which devices re-render (`inspect.ts`), and keeps the action log. It is fed by `src/js/middleware/inspector.ts`.
- `src/js/persistence` saves the state to local storage and checks it field by field when reading it back.
- `src/js/components/desk/scale.ts` explains the scaling on small screens. Anything that measures positions on the page has to divide by that scale.
- `src/js/components` has one folder per device. Styles live next to the component as styled-components; the desk passes the state of the room (dark, party mode, desk type) to all of them through the styled-components theme.

### Adding a device
1. Add its key to `ItemKey` in `src/js/types.ts` and to the end of `ITEMS` in `src/js/constants/desk.ts`. The order of that list is part of the share link format, so only ever add at the end.
2. Write the component in its own folder under `src/js/components`, reading the store with `useAppSelector` and dispatching with `useAppDispatch` from `src/js/store/hooks.ts`.
3. Render it in `src/js/components/desk/Desk.tsx`, wrapped in a `DeskItem` so it can be dragged.
4. If it does something, add an action type in `src/js/constants/action-types.ts`, an action creator in `src/js/actions/index.ts` and a case in `src/js/reducers/index.ts`. Anything that happens later belongs in `src/js/middleware/timers.ts`.
5. If it reads the store, tell the inspector so its cable and re-renders show up: add it to `DEVICE_ITEMS` and `readByNode` in `src/js/inspector/inspect.ts`, and put a matching `data-node` attribute on its root element.
6. Add a test for its logic in `src/js/reducers/index.test.ts`.

The desk shop switch, saving to local storage and share links pick a new item up from `ITEMS` without further changes.
