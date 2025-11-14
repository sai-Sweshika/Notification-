import React, { useEffect } from "react";
import ReactDOM from "react-dom";

const modalBackdrop = {
  position: "fixed",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(0,0,0,0.4)",
  zIndex: 9999,
};

const modalBox = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  minWidth: 280,
};

function NotificationModal({ open, onClose, children }) {
  useEffect(() => {
    if (!open) return;
    console.log("Notification opened");
    const t = setTimeout(onClose, 5000);
    return () => clearTimeout(t);
  }, [open, onClose]);

  if (!open) return null;

  return ReactDOM.createPortal(
    <div style={modalBackdrop}>
      <div style={modalBox}>
        <div>{children ?? <p>Your notification bar is empty</p>}</div>
        <div style={{ textAlign: "right", marginTop: 12 }}>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default NotificationModal;
