import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { ResumeProvider } from "./context/ResumeContext";
import { SettingsProvider } from "./context/SettingsContext";
import { AuthProvider } from "./context/AuthContext";
ReactDOM.createRoot(
    document.getElementById("root")!
).render(

    <React.StrictMode>

        <BrowserRouter>

    <AuthProvider>

        <ResumeProvider>

            <SettingsProvider>

                <App/>

            </SettingsProvider>

        </ResumeProvider>

    </AuthProvider>

</BrowserRouter>

    </React.StrictMode>

);