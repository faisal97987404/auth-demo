export default function Settings() {
  return (
    <div>
      <nav>
        <div className="nav-inner">
          <div className="brand">Auth Admin</div>
          <div className="right">
            <a href="/">Home</a>
            <a href="/users">Users</a>
            <a href="/keys">Keys</a>
            <a href="/vars">Variables</a>
          </div>
        </div>
      </nav>
      <div className="container">
        <div className="card">
          <h2>Settings</h2>
          <p>Set .env on the server for version, MOTD, update URL, and app credentials.</p>
        </div>
      </div>
    </div>
  );
}
