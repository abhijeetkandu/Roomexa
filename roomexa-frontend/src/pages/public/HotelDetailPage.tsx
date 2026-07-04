import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Button, Spinner, EmptyState, StarRating, RoomStatusBadge } from '../../components/common';
import { getHotelById } from '../../api/hotel.api';
import { getHotelRooms } from '../../api/room.api';
import type { HotelResponse } from '../../types/hotel.types';
import type { RoomSearchResponse } from '../../types/room.types';

const HotelDetailPage = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState<HotelResponse | null>(null);
  const [rooms, setRooms] = useState<RoomSearchResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      try {
        const [hotelData, roomsData] = await Promise.all([
          getHotelById(Number(id)),
          getHotelRooms(Number(id))
        ]);
        setHotel(hotelData);
        setRooms(roomsData);
      } catch (error) {
        console.error("Failed to fetch hotel details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <Spinner mode="fullscreen" label="Loading hotel details..." />;
  if (!hotel) return <EmptyState title="Hotel not found" description="The hotel you're looking for doesn't exist." />;

  return (
    <div style={{ maxWidth: 1200, margin: '40px auto', padding: '0 20px' }}>
      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '36px', marginBottom: 8 }}>{hotel.name}</h1>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <StarRating value={hotel.starRating} />
            <span style={{ color: 'var(--color-text-secondary)' }}>{hotel.address}, {hotel.city}, {hotel.country}</span>
          </div>
        </div>
      </div>

      {/* Main Image */}
      <div style={{ width: '100%', height: 400, borderRadius: 'var(--radius-xl)', overflow: 'hidden', marginBottom: 40 }}>
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80" 
          alt={hotel.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      {/* Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 40 }}>
        <div>
          <h2 style={{ fontSize: '24px', marginBottom: 16 }}>About this hotel</h2>
          <p style={{ lineHeight: 1.8, color: 'var(--color-text-secondary)', marginBottom: 32 }}>
            {hotel.description}
          </p>

          <h2 style={{ fontSize: '24px', marginBottom: 24 }}>Available Rooms</h2>
          {rooms.length === 0 ? (
            <EmptyState size="sm" title="No rooms available" description="This hotel currently has no rooms listed." />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {rooms.map(room => (
                <Card key={room.id} variant="outlined" style={{ display: 'flex', flexDirection: 'row' }}>
                  <div style={{ width: 200, flexShrink: 0 }}>
                    <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=300&q=80" alt={room.roomType} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <Card.Body style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Card.Title>Room {room.roomNumber} - {room.roomType}</Card.Title>
                        <RoomStatusBadge status={room.roomStatus} />
                      </div>
                      <Card.Subtitle style={{ marginTop: 8 }}>Capacity: {room.capacity} Guests • Floor: {room.floor}</Card.Subtitle>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                        ${room.pricePerNight} <span style={{ fontSize: '14px', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>/ night</span>
                      </div>
                      {room.roomStatus === 'AVAILABLE' ? (
                        <Button as="a" href={`/rooms/${room.id}/book`}>Book Now</Button>
                      ) : (
                        <Button disabled>Not Available</Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <Card variant="elevated">
            <Card.Body>
              <h3 style={{ fontSize: '18px', marginBottom: 16 }}>Property Details</h3>
              <ul className="hotel-details-list" style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <li><strong>Check-in:</strong> {hotel.checkInTime}</li>
                <li><strong>Check-out:</strong> {hotel.checkOutTime}</li>
                <li><strong>Phone:</strong> {hotel.phone}</li>
                <li><strong>Email:</strong> {hotel.email}</li>
              </ul>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HotelDetailPage;
