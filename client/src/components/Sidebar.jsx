import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">S<span>Study</span></div>
      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/sessions">My Sessions</NavLink>
        <NavLink to="/sessions/add">Add Session</NavLink>
      </nav>
    </aside>
  );
}
