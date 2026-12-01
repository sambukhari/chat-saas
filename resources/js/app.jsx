import "../css/app.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../css/react.css";
import "./bootstrap";
import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import WorkspaceLayout from "./Layouts/WorkspaceLayout";

const pages = import.meta.glob("./Pages/**/*.jsx");

createInertiaApp({
    title: (title) => `${title || "Workspace"} · Ezead`,
    resolve: async (name) => {
        const load = pages[`./Pages/${name}.jsx`];
        if (!load) throw new Error(`Unknown Inertia page: ${name}`);
        const page = await load();
        if (!name.startsWith("Auth/") && name !== "Welcome") {
            page.default.layout ??= (page) => (
                <WorkspaceLayout>{page}</WorkspaceLayout>
            );
        }
        return page;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: "#0a8275", showSpinner: false },
});
