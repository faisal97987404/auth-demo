import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [api, setApi] = useState("http://localhost:4000"); // point to server

  async function load() {
    const resp = await fetch(api + "/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "list-users" })
    });
    const data = await resp.json();
    if (data.blob) {
      const payload = JSON.parse(atob(data.blob));
      setUsers(payload.users || []);
    }
  }

  useEffect(() => { load(); }, []);

  async function act(action, username, extra={}) {
    await fetch(api + "/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, username, ...extra })
    });
    await load();
  }

  return (
    <div>
      <nav>
        <div className="nav-inner">
          <div className="brand">Auth Admin</div>
          <div className="right">
            <a href="/">Home</a>
            <a href="/keys">Keys</a>
            <a href="/vars">Variables</a>
            <a href="/settings">Settings</a>
          </div>
        </div>
      </nav>
      <div className="container">
        <div className="card">
          <h2>Users</h2>
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>HWID</th>
                <th>Status</th>
                <th>Subs</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.username}</td>
                  <td>{u.hwid || "-"}</td>
                  <td>{u.banned ? "Banned" : (u.flagged ? "Flagged" : "Active")}</td>
                  <td>{(u.subscriptions||[]).map(s=>`${s.name} (${new Date(s.expiry).toLocaleDateString()})`).join(", ")}</td>
                  <td className="row">
                    <button className="btn red" onClick={()=>act("ban", u.username, { reason: "rule", expiry: null })}>Ban</button>
                    <button className="btn" onClick={()=>act("unban", u.username)}>Unban</button>
                    <button className="btn yellow" onClick={()=>act("flag", u.username, { flag: !u.flagged })}>{u.flagged ? "Unflag" : "Flag"}</button>
                    <button className="btn" onClick={()=>act("reset-hwid", u.username)}>Reset HWID</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
