import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="sidebar-title">
        My Task Manager
      </h2>

      <p className="sidebar-subtitle">
        Manage your daily activities
      </p>

      <nav className="sidebar-menu">

        <NavLink to="/" end>
          <span>📊</span> Dashboard
        </NavLink>

        <NavLink to="/tasks">
          <span>📋</span> My Tasks
        </NavLink>

        <NavLink to="/categories">
          <span>🏷️</span> Categories
        </NavLink>

        <NavLink to="/calendar">
          <span>📅</span> Calendar
        </NavLink>

        <NavLink to="/profile">
          <span>👤</span> My Profile
        </NavLink>

        <NavLink to="/settings">
          <span>⚙️</span> Settings
        </NavLink>

      </nav>

    </div>
  )
}

export default Sidebar