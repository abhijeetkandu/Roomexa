import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Spinner, Input } from '../../components/common';
import { getRoomById } from '../../api/room.api';
import { createBooking } from '../../api/booking.api';
import { useAuthStore } from '../../store/authStore';
import type { RoomResponse } from '../../types/room.types';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  
  const [room, setRoom] = useState<RoomResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // Form state
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    if (!id) return;
    const fetchRoom = async () => {
      try {
        const data = await getRoomById(Number(id));
        setRoom(data);
      } catch (err) {
        console.error('Failed to fetch room', err);
        setError('Failed to load room details.');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!room || !user) return;
    
    setError('');
    setSubmitting(true);
    
    try {
      const response = await createBooking({
        roomId: room.id,
        userId: user.id || 0, // Fallback as per plan
        checkInDate: checkInDate + 'T14:00:00', // appending arbitrary time for demo purposes if backend expects LocalDateTime, or just date string
        checkOutDate: checkOutDate + 'T11:00:00',
        totalGuests: guests,
      });
      navigate(`/my/bookings/${response.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create booking. Room might be unavailable for these dates.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner mode="fullscreen" label="Loading room details..." />;
  if (!room) return <div>Room not found.</div>;

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: 24 }}>Complete Your Booking</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: 32 }}>
        <div>
          <Card variant="elevated">
            <Card.Header title="Guest & Stay Details" />
            <Card.Body>
              <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Input 
                  label="Check-in Date" 
                  type="date" 
                  required 
                  value={checkInDate} 
                  onChange={(e) => setCheckInDate(e.target.value)} 
                />
                <Input 
                  label="Check-out Date" 
                  type="date" 
                  required 
                  value={checkOutDate} 
                  onChange={(e) => setCheckOutDate(e.target.value)} 
                />
                <Input 
                  label="Number of Guests" 
                  type="number" 
                  min={1} 
                  max={room.capacity}
                  required 
                  value={guests} 
                  onChange={(e) => setGuests(Number(e.target.value))} 
                />
                
                {error && <div style={{ color: 'var(--color-danger)', fontSize: '14px', padding: '12px', backgroundColor: 'var(--color-danger-light)', borderRadius: 'var(--radius-sm)' }}>{error}</div>}
                
                <Button type="submit" size="lg" loading={submitting} style={{ marginTop: 16 }}>Confirm Booking</Button>
              </form>
            </Card.Body>
          </Card>
        </div>
        
        <div>
          <Card variant="outlined" style={{ position: 'sticky', top: 24 }}>
            <Card.Image src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" alt="Room" />
            <Card.Body>
              <h3 style={{ fontSize: '18px', marginBottom: 4 }}>{room.hotelName}</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: 16 }}>Room {room.roomNumber} - {room.roomType}</p>
              
              <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '16px 0' }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Price per night</span>
                <span>${room.pricePerNight}</span>
              </div>
              
              {checkInDate && checkOutDate && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>Nights</span>
                  <span>{Math.max(1, Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 3600 * 24)))}</span>
                </div>
              )}

              <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '16px 0' }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px' }}>
                <span>Total</span>
                <span style={{ color: 'var(--color-primary)' }}>
                  ${checkInDate && checkOutDate 
                    ? room.pricePerNight * Math.max(1, Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 3600 * 24)))
                    : room.pricePerNight}
                </span>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
