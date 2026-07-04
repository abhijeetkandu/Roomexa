import { useEffect, useState } from 'react';
import { Card, Button, Spinner, BookingStatusBadge } from '../../components/common';
import { useAuthStore } from '../../store/authStore';
import { getBookingsByUser } from '../../api/booking.api';
import type { BookingResponse } from '../../types/booking.types';
import { Link } from 'react-router-dom';

const UserDashboardPage = () => {
  const user = useAuthStore((state) => state.user);
  const [recentBookings, setRecentBookings] = useState<BookingResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (!user) return;
        // Mocking user ID to 0 as per backend limitation discussed in plan
        const bookings = await getBookingsByUser(user.id || 0);
        // Sort by check-in date descending and take top 3
        const sorted = bookings.sort((a, b) => new Date(b.checkInDate).getTime() - new Date(a.checkInDate).getTime());
        setRecentBookings(sorted.slice(0, 3));
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [user]);

  if (loading) return <Spinner mode="fullscreen" label="Loading dashboard..." />;

  return (
    <div>
      <h1 style={{ fontSize: '28px', marginBottom: 24 }}>Welcome back, {user?.firstName || 'User'}!</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, marginBottom: 40 }}>
        <Card variant="elevated">
          <Card.Body>
            <h3 style={{ fontSize: '18px', color: 'var(--color-text-secondary)', marginBottom: 8 }}>Total Bookings</h3>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-primary)' }}>{recentBookings.length > 0 ? 'Active' : '0'}</div>
          </Card.Body>
        </Card>
        <Card variant="elevated">
          <Card.Body>
            <h3 style={{ fontSize: '18px', color: 'var(--color-text-secondary)', marginBottom: 8 }}>Loyalty Status</h3>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#f59e0b' }}>Gold Member</div>
          </Card.Body>
        </Card>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: '22px' }}>Recent Bookings</h2>
        <Link to="/my/bookings" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>View All</Link>
      </div>

      {recentBookings.length === 0 ? (
        <Card variant="outlined">
          <Card.Body style={{ textAlign: 'center', padding: '40px 20px' }}>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 16 }}>You don't have any bookings yet.</p>
            <Button as="a" href="/hotels">Explore Hotels</Button>
          </Card.Body>
        </Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {recentBookings.map(booking => (
            <Card key={booking.id} variant="outlined" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <div style={{ padding: 24, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <h3 style={{ fontSize: '18px', margin: 0 }}>{booking.hotelName}</h3>
                  <BookingStatusBadge status={booking.bookingStatus} />
                </div>
                <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '14px' }}>
                  Room {booking.roomNumber} • {new Date(booking.checkInDate).toLocaleDateString()} to {new Date(booking.checkOutDate).toLocaleDateString()}
                </p>
              </div>
              <div style={{ padding: 24, borderLeft: '1px solid var(--color-border)' }}>
                <Button as="a" href={`/my/bookings/${booking.id}`} variant="secondary">Details</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboardPage;
