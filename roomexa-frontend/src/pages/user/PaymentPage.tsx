import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Spinner, Input } from '../../components/common';
import { getBookingById } from '../../api/booking.api';
import { createPayment } from '../../api/payment.api';
import type { BookingResponse } from '../../types/booking.types';

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<BookingResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!bookingId) return;
    const fetchBooking = async () => {
      try {
        const data = await getBookingById(Number(bookingId));
        setBooking(data);
      } catch (err) {
        console.error('Failed to fetch booking', err);
        setError('Failed to load booking details.');
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!booking) return;
    
    setError('');
    setProcessing(true);
    
    try {
      await createPayment({
        bookingId: booking.id,
        amount: booking.totalAmount,
        paymentMethod: 'CREDIT_CARD',
      });
      // After successful payment, redirect back to booking details
      navigate(`/my/bookings/${booking.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Payment processing failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <Spinner mode="fullscreen" label="Securely loading payment gateway..." />;
  if (!booking) return <div>Booking not found.</div>;

  return (
    <div style={{ maxWidth: 500, margin: '60px auto' }}>
      <Card variant="elevated">
        <Card.Header title="Complete Payment" />
        <Card.Body>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Amount Due for Booking #{booking.id}</p>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-primary)' }}>${booking.totalAmount}</div>
          </div>

          <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input label="Cardholder Name" required defaultValue={booking.customerName} />
            <Input label="Card Number" placeholder="0000 0000 0000 0000" required />
            <div style={{ display: 'flex', gap: 16 }}>
              <Input label="Expiry Date" placeholder="MM/YY" required />
              <Input label="CVV" placeholder="123" type="password" required />
            </div>
            
            {error && <p style={{ color: 'var(--color-danger)', fontSize: '14px' }}>{error}</p>}
            
            <Button type="submit" size="lg" fullWidth loading={processing} style={{ marginTop: 16 }}>
              Pay ${booking.totalAmount}
            </Button>
            <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--color-text-muted)', marginTop: 8 }}>
              🔒 Secured via Roomexa Payments Mock Gateway
            </p>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default PaymentPage;
