import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

// The UI needs the Tauri bridge (window, tray, storage). Opened at the dev
// server's URL in an ordinary browser it would crash on startup and leave a
// blank page, so say where it actually runs instead.
if (!("__TAURI_INTERNALS__" in window)) {
  root.render(
    <div className="flex h-screen items-center justify-center bg-slate-50 p-6">
      <div className="max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-base font-medium text-slate-900">Cadence runs in its desktop app</p>
        <p className="mt-2 text-sm text-slate-600">
          This is the dev server for the menu bar popover. Open Cadence from the menu bar (started by{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-[13px]">pnpm tauri dev</code>) to use it.
        </p>
      </div>
    </div>,
  );
} else {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
