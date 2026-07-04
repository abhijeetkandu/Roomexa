import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import UserLayout from '../layouts/UserLayout';
import AdminLayout from '../layouts/AdminLayout';
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';

import HomePage from '../pages/public/HomePage';
import HotelListPage from '../pages/public/HotelListPage';
import HotelDetailPage from '../pages/public/HotelDetailPage';
import RoomListPage from '../pages/public/RoomListPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';

const RoomDetailPage = () => <div>Room Detail</div>;

import UserDashboardPage from '../pages/user/UserDashboardPage';
import ProfilePage from '../pages/user/ProfilePage';
import MyBookingsPage from '../pages/user/MyBookingsPage';
import BookingDetailPage from '../pages/user/BookingDetailPage';
import BookingPage from '../pages/user/BookingPage';
import PaymentPage from '../pages/user/PaymentPage';
import MyReviewsPage from '../pages/user/MyReviewsPage';
import SettingsPage from '../pages/user/SettingsPage';

// Placeholders for Admin Pages
const DashboardPage = () => <div>Dashboard</div>;
const ManageHotelsPage = () => <div>Manage Hotels</div>;
const HotelFormPage = () => <div>Hotel Form</div>;
const ManageRoomsPage = () => <div>Manage Rooms</div>;
const RoomFormPage = () => <div>Room Form</div>;
const ManageBookingsPage = () => <div>Manage Bookings</div>;
const ManagePaymentsPage = () => <div>Manage Payments</div>;

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/hotels" element={<HotelListPage />} />
        <Route path="/hotels/:id" element={<HotelDetailPage />} />
        <Route path="/rooms" element={<RoomListPage />} />
        <Route path="/rooms/:id" element={<RoomDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* User Routes */}
      <Route element={<PrivateRoute />}>
        <Route element={<UserLayout />}>
          <Route path="/my/dashboard" element={<UserDashboardPage />} />
          <Route path="/my/profile" element={<ProfilePage />} />
          <Route path="/my/bookings" element={<MyBookingsPage />} />
          <Route path="/my/bookings/:id" element={<BookingDetailPage />} />
          <Route path="/my/reviews" element={<MyReviewsPage />} />
          <Route path="/my/settings" element={<SettingsPage />} />
          <Route path="/rooms/:id/book" element={<BookingPage />} />
          <Route path="/payments/:bookingId" element={<PaymentPage />} />
        </Route>
      </Route>

      {/* Admin Routes */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<DashboardPage />} />
          <Route path="/admin/hotels" element={<ManageHotelsPage />} />
          <Route path="/admin/hotels/new" element={<HotelFormPage />} />
          <Route path="/admin/hotels/:id/edit" element={<HotelFormPage />} />
          <Route path="/admin/rooms" element={<ManageRoomsPage />} />
          <Route path="/admin/rooms/new" element={<RoomFormPage />} />
          <Route path="/admin/rooms/:id/edit" element={<RoomFormPage />} />
          <Route path="/admin/bookings" element={<ManageBookingsPage />} />
          <Route path="/admin/payments" element={<ManagePaymentsPage />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRouter;
