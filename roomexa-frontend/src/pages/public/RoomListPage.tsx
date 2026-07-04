import { useEffect, useState } from 'react';
import { Card, Button, Spinner, EmptyState, RoomStatusBadge } from '../../components/common';
import { getAvailableRooms } from '../../api/room.api';
import type { RoomSearchResponse } from '../../types/room.types';

const RoomListPage = () => {
  const [rooms, setRooms] = useState<RoomSearchResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const data = await getAvailableRooms();
        setRooms(data);
      } catch (error) {
        console.error("Failed to fetch available rooms", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  return (
    <div style={{ maxWidth: 1200, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: 32 }}>Available Rooms Everywhere</h1>

      {loading ? (
        <Spinner mode="inline" label="Loading rooms..." />
      ) : rooms.length === 0 ? (
        <EmptyState title="No rooms available right now" description="Try again later." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32 }}>
          {rooms.map(room => (
            <Card key={room.id} hoverable>
              <Card.Image src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" alt={room.roomType} />
              <Card.Body>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Card.Title>{room.roomType}</Card.Title>
                  <RoomStatusBadge status={room.roomStatus} />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <Card.Subtitle>{room.hotelName} • Room {room.roomNumber}</Card.Subtitle>
                </div>
                <div style={{ display: 'flex', gap: 16, color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: 24 }}>
                  <span>👥 {room.capacity} Guests</span>
                  <span>🏢 Floor {room.floor}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                    ${room.pricePerNight} <span style={{ fontSize: '14px', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>/ night</span>
                  </div>
                  <Button as="a" href={`/rooms/${room.id}/book`}>Book Now</Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoomListPage;
