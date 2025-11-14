import React, { useState } from "react";

export default function Crasher() {
  const [crash, setCrash] = useState(false);
  if (crash) throw new Error("Manual crash");
  return <button onClick={() => setCrash(true)}>Crash App</button>;
}
