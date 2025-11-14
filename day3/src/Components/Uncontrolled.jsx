import React, { useRef } from "react";

const formBox = {
  background: "#f88c8cff",
  padding: "10px",
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  minWidth: 260,
};

function Uncontrolled() {
  const usernameRef = useRef();
  const passwordRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const u = usernameRef.current?.value || "";
    const p = passwordRef.current?.value || "";
    alert(`Username: ${u}\nPassword: ${p}`);
    if (usernameRef.current) usernameRef.current.value = "";
    if (passwordRef.current) passwordRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit} style={formBox}>
      <h4>Uncontrolled Form</h4>
      <input placeholder="Username" ref={usernameRef} required/>
      <input placeholder="Password" type="password" ref={passwordRef} required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default Uncontrolled;
