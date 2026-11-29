import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
    // The app is served from https://<host>/my-desk-in-react-redux/ on GitHub Pages.
    base: "/my-desk-in-react-redux/",
    plugins: [react()],
    build: {
        outDir: "build",
    },
    server: {
        port: 3000,
    },
    test: {
        environment: "node",
    },
});
