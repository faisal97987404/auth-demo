import { useState } from "react";

export default function Vars() {
  const [api, setApi] = useState("http://localhost:4000");
  const [name, setName] = useState("MOTD");
  const [value, setValue] = useState("Welcome!");
  const [result, setResult] = useState("");

  async function setVar() {
    const resp = await fetch(api + "/api/vars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "set", name, value, app: "default" })
    });
    const data = await resp.json();
    setResult(JSON.stringify(data));
  }

  async function getVar() {
    const resp = await fetch(api + "/api/vars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "get", name, app: "default" })
    });
    const data = await resp.json();
    setResult(JSON.stringify(data));
  }

  return (
    <div>
      <nav>
        <div className="nav-inner">
          <div className="brand">Auth Admin</div>
          <div className="right">
            <a href="/">Home</a>
            <a href="/users">Users</a>
            <a href="/keys">Keys</a>
            <a href="/settings">Settings</a>
          </div>
        </div>
      </nav>
      <div className="container">
        <div className="card">
          <h2>Variables</h2>
          <div className="row">
            <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
            <input className="input" placeholder="Value" value={value} onChange={e=>setValue(e.target.value)} />
            <button className="btn" onClick={setVar}>Set</button>
            <button className="btn" onClick={getVar}>Get</button>
          </div>
          <div className="space" />
          <div className="card"><pre>{result}</pre></div>
        </div>
      </div>
    </div>
  );
}
