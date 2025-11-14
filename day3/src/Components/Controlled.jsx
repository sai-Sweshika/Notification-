import React, { useState } from "react";

const formBox = {
  background: "#f88c8cff",
  padding: "10px",
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  minWidth: 260,
};

function Controlled() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${name}\nEmail: ${email}`);
    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} style={formBox}>
      <h4>Controlled Form</h4>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required/>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
      <button type="submit">Submit</button>
    </form>
  );
}

export default Controlled;
