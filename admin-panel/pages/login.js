import { useState } from "react";

export default function LoginPage() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  function go() {
    if (u === "admin" && p === "admin123") {
      localStorage.setItem("admin", "true");
      location.href = "/users";
    } else {
      alert("Invalid admin login");
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 420, margin: "64px auto" }}>
        <h2>Admin Login</h2>
        <div className="space" />
        <input className="input" placeholder="Username" onChange={e=>setU(e.target.value)} />
        <div className="space" />
        <input className="input" placeholder="Password" type="password" onChange={e=>setP(e.target.value)} />
        <div className="space" />
        <button className="btn" onClick={go}>Login</button>
      </div>
    </div>
  );
}
