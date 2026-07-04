import { Outlet, Link } from 'react-router-dom';
import './layout.css';

const PublicLayout = () => {
  return (
    <div className="layout-container">
      <header className="public-header">
        <nav className="navbar">
          <div className="logo">Roomexa</div>
          <div className="nav-links">
            <Link to="/hotels">Hotels</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        </nav>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="public-footer">
        <div className="footer-content">
          <p>&copy; 2026 Roomexa. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
