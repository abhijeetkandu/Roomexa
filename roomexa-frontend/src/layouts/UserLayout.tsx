import { Outlet, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import './layout.css';

const UserLayout = () => {
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="layout-container">
      <header className="user-header">
        <nav className="navbar">
          <Link to="/" className="logo">Roomexa</Link>
          <div className="nav-links">
            <Link to="/my/dashboard">Dashboard</Link>
            <Link to="/my/profile">Profile</Link>
            <Link to="/my/bookings">My Bookings</Link>
            <Link to="/my/reviews">Reviews</Link>
            <Link to="/my/settings">Settings</Link>
            <button onClick={logout} className="logout-btn">Logout</button>
          </div>
        </nav>
      </header>
      <main className="main-content user-main">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default UserLayout;
