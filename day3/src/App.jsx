import React, { useState } from "react";
import { ThemeProvider, useTheme } from "./Components/User";
import Controlled from "./Components/Controlled";
import Uncontrolled from "./Components/Uncontrolled";
import Notificatios from "./Components/Notificatios";
import ErrorBoundary from "./Components/ErrorBoundary";
import Crasher from "./Components/Crasher";

export default function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <ThemeProvider>
      <InnerApp showModal={showModal} setShowModal={setShowModal} />
    </ThemeProvider>
  );
}

function InnerApp({ showModal, setShowModal }) {
  const { theme, toggleTheme } = useTheme();

  const appStyle = {
    background: theme === "light" ? "#f5f5f5" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={appStyle}>
      <h2>Notification & User Settings App</h2>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button onClick={toggleTheme}>Toggle Theme ({theme})</button>
        <button onClick={() => setShowModal(true)}>Show Notification</button>
      </div>

      <Notificatios open={showModal} onClose={() => setShowModal(false)} />

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Controlled />
        <Uncontrolled />
      </div>

      <div style={{ marginTop: "20px" }}>
        <ErrorBoundary>
          <Crasher />
        </ErrorBoundary>
      </div>
    </div>
  );
}

