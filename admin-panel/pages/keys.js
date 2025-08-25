import { useState } from "react";

export default function Keys() {
  const [api, setApi] = useState("http://localhost:4000");
  const [count, setCount] = useState(5);
  const [subscription, setSub] = useState("30d");
  const [keys, setKeys] = useState([]);

  async function createKeys() {
    const resp = await fetch(api + "/api/key/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ count, subscription, createdBy: "admin" })
    });
    const data = await resp.json();
    setKeys(data.keys || []);
  }

  return (
    <div>
      <nav>
        <div className="nav-inner">
          <div className="brand">Auth Admin</div>
          <div className="right">
            <a href="/">Home</a>
            <a href="/users">Users</a>
            <a href="/vars">Variables</a>
            <a href="/settings">Settings</a>
          </div>
        </div>
      </nav>
      <div className="container">
        <div className="card">
          <h2>License Keys</h2>
          <div className="row">
            <input className="input" type="number" min="1" value={count} onChange={e=>setCount(parseInt(e.target.value||"1",10))} />
            <select className="input" value={subscription} onChange={e=>setSub(e.target.value)}>
              <option value="7d">7d</option>
              <option value="30d">30d</option>
              <option value="lifetime">lifetime</option>
            </select>
            <button className="btn" onClick={createKeys}>Create</button>
          </div>
          <div className="space" />
          {keys.length>0 && (
            <div className="card">
              <h3>Generated</h3>
              <ul>
                {keys.map((k,i)=><li key={i}>{k.key} — {k.subscription}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
