import { Outlet, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import './layout.css';

const AdminLayout = () => {
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          Roomexa Admin
        </div>
        <nav className="sidebar-nav">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/hotels">Hotels</Link>
          <Link to="/admin/rooms">Rooms</Link>
          <Link to="/admin/bookings">Bookings</Link>
          <Link to="/admin/payments">Payments</Link>
        </nav>
      </aside>
      <div className="admin-main-wrapper">
        <header className="admin-header">
          <button onClick={logout} className="logout-btn">Logout</button>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
