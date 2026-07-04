import { useEffect, useState } from 'react';
import { Card, Button, Spinner, EmptyState, BookingStatusBadge } from '../../components/common';
import { useAuthStore } from '../../store/authStore';
import { getBookingsByUser } from '../../api/booking.api';
import type { BookingResponse } from '../../types/booking.types';

const MyBookingsPage = () => {
  const user = useAuthStore((state) => state.user);
  const [bookings, setBookings] = useState<BookingResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        if (!user) return;
        const data = await getBookingsByUser(user.id || 0);
        // Sort newest first
        const sorted = data.sort((a, b) => new Date(b.checkInDate).getTime() - new Date(a.checkInDate).getTime());
        setBookings(sorted);
      } catch (error) {
        console.error('Failed to fetch bookings', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user]);

  if (loading) return <Spinner mode="fullscreen" label="Loading your bookings..." />;

  return (
    <div style={{ maxWidth: 1000 }}>
      <h1 style={{ fontSize: '28px', marginBottom: 24 }}>My Bookings</h1>

      {bookings.length === 0 ? (
        <EmptyState 
          title="No bookings found" 
          description="Looks like you haven't booked any rooms yet."
          action={<Button as="a" href="/hotels">Find a Hotel</Button>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {bookings.map(booking => (
            <Card key={booking.id} variant="elevated" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <div style={{ padding: 24, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <h3 style={{ fontSize: '20px', margin: '0 0 4px 0' }}>{booking.hotelName}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '14px' }}>Room {booking.roomNumber}</p>
                  </div>
                  <BookingStatusBadge status={booking.bookingStatus} />
                </div>
                
                <div style={{ display: 'flex', gap: 32, marginTop: 16, fontSize: '14px' }}>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: 4 }}>Check-in</span>
                    <strong>{new Date(booking.checkInDate).toLocaleDateString()}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: 4 }}>Check-out</span>
                    <strong>{new Date(booking.checkOutDate).toLocaleDateString()}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: 4 }}>Total Amount</span>
                    <strong style={{ color: 'var(--color-primary)' }}>${booking.totalAmount}</strong>
                  </div>
                </div>
              </div>
              <div style={{ padding: 24, borderLeft: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: 12, minWidth: 160 }}>
                <Button as="a" href={`/my/bookings/${booking.id}`} variant="secondary" fullWidth>View Details</Button>
                {booking.bookingStatus === 'CONFIRMED' && (
                  <Button as="a" href={`/payments/${booking.id}`} fullWidth>Pay Now</Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
