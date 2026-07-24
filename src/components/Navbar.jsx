import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar" id="main-nav">
      <div className="wrap navbar-inner">
        <Link to="/" className="navbar-brand" id="brand-link">
          <span className="brand-dot"></span>
          Pathwork
        </Link>
        <ul className="navbar-links">
          <li>
            <Link
              to="/"
              className={location.pathname === '/' ? 'active' : ''}
              id="nav-courses"
            >
              Courses
            </Link>
          </li>
          <li>
            <Link
              to="/paths"
              className={location.pathname === '/paths' ? 'active' : ''}
              id="nav-paths"
            >
              Paths
            </Link>
          </li>
          <li>
            <Link
              to="/community"
              className={location.pathname === '/community' ? 'active' : ''}
              id="nav-community"
            >
              Community
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
