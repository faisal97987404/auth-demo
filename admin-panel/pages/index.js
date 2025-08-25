export default function Home() {
  return (
    <div>
      <nav>
        <div className="nav-inner">
          <div className="brand">Auth Admin</div>
          <div className="right">
            <a href="/login">Login</a>
            <a href="/users">Users</a>
            <a href="/keys">Keys</a>
            <a href="/vars">Variables</a>
            <a href="/settings">Settings</a>
          </div>
        </div>
      </nav>
      <div className="container">
        <div className="card">
          <h2>Welcome</h2>
          <p>Use the navigation above to manage users, keys, and variables.</p>
        </div>
      </div>
    </div>
  );
}
