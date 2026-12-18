export default function Navbar({ onLogout }) {
  return (
    <header className="topbar">
      <div>
        <strong>Smart Study Planner</strong>
        <span className="topbar-date">{new Date().toLocaleDateString(undefined, {
          weekday: 'long', month: 'short', day: 'numeric',
        })}</span>
      </div>
      <button className="logout-button" type="button" onClick={onLogout}>Logout</button>
    </header>
  );
}
