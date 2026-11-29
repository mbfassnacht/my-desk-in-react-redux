import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "./js/store/index";
import Desk from "./js/components/desk/Desk";
import DeskMenu from "./js/components/deskMenu/DeskMenu";
import ForkRibbon from "./js/components/ForkRibbon";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Provider store={store}>
            <ForkRibbon />
            <DeskMenu />
            <Desk />
        </Provider>
    </StrictMode>
);
