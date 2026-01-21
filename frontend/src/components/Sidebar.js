import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/tasks', icon: 'bi-list-check', label: 'Tasks' },
    { path: '/profile', icon: 'bi-person', label: 'Profile' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <i className="bi bi-lightning-charge-fill"></i> TaskFlow
      </div>
      <ul className="sidebar-nav">
        {navItems.map((item) => (
          <li key={item.path} className="sidebar-nav-item">
            <Link
              to={item.path}
              className={`sidebar-nav-link ${
                location.pathname === item.path ? 'active' : ''
              }`}
            >
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
        <li className="sidebar-nav-item mt-5">
          <button
            onClick={handleLogout}
            className="sidebar-nav-link btn btn-link"
            style={{ border: 'none', width: '100%', textAlign: 'left' }}
          >
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;