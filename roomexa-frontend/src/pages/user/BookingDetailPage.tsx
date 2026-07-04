import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Button, Spinner, EmptyState, BookingStatusBadge } from '../../components/common';
import { getBookingById } from '../../api/booking.api';
import { getPaymentByBooking } from '../../api/payment.api';
import type { BookingResponse } from '../../types/booking.types';
import type { PaymentResponse } from '../../types/payment.types';
import { PaymentStatusBadge } from '../../components/common/Badge/Badge';

const BookingDetailPage = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState<BookingResponse | null>(null);
  const [payment, setPayment] = useState<PaymentResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchBookingDetails = async () => {
      try {
        const bookingData = await getBookingById(Number(id));
        setBooking(bookingData);
        
        try {
          const paymentData = await getPaymentByBooking(Number(id));
          setPayment(paymentData);
        } catch (paymentErr) {
          console.log('No payment found for this booking');
        }
      } catch (error) {
        console.error('Failed to fetch booking details', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookingDetails();
  }, [id]);

  if (loading) return <Spinner mode="fullscreen" label="Loading booking details..." />;
  if (!booking) return <EmptyState title="Booking not found" description="The booking you are looking for does not exist." />;

  return (
    <div style={{ maxWidth: 800 }}>
      <div style={{ marginBottom: 24 }}>
        <Link to="/my/bookings" style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>← Back to Bookings</Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: '28px', margin: 0 }}>Booking #{booking.id}</h1>
        <BookingStatusBadge status={booking.bookingStatus} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Card variant="elevated">
          <Card.Header title="Hotel Information" />
          <Card.Body>
            <h2 style={{ fontSize: '20px', marginBottom: 8 }}>{booking.hotelName}</h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>Room {booking.roomNumber}</p>
          </Card.Body>
        </Card>

        <Card variant="elevated">
          <Card.Header title="Stay Details" />
          <Card.Body>
            <div style={{ display: 'flex', gap: 40 }}>
              <div>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Check-in</span>
                <div style={{ fontSize: '16px', fontWeight: 500, marginTop: 4 }}>{new Date(booking.checkInDate).toLocaleDateString()}</div>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Check-out</span>
                <div style={{ fontSize: '16px', fontWeight: 500, marginTop: 4 }}>{new Date(booking.checkOutDate).toLocaleDateString()}</div>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Guests</span>
                <div style={{ fontSize: '16px', fontWeight: 500, marginTop: 4 }}>{booking.totalGuests}</div>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card variant="elevated">
          <Card.Header title="Payment Information" />
          <Card.Body>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Total Amount</span>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-primary)' }}>${booking.totalAmount}</span>
            </div>
            
            {payment ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: 'var(--color-bg-subtle)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <div style={{ fontWeight: 500, marginBottom: 4 }}>Payment {payment.transactionId}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>via {payment.paymentMethod.replace('_', ' ')} on {new Date(payment.paymentDate).toLocaleDateString()}</div>
                </div>
                <PaymentStatusBadge status={payment.paymentStatus} />
              </div>
            ) : (
              <div>
                <div style={{ padding: 16, backgroundColor: 'var(--color-warning-light)', color: '#92400e', borderRadius: 'var(--radius-md)', marginBottom: 16, fontSize: '14px' }}>
                  Payment is pending for this booking. Please complete your payment to secure your reservation.
                </div>
                <Button as="a" href={`/payments/${booking.id}`} fullWidth>Proceed to Payment</Button>
              </div>
            )}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default BookingDetailPage;
