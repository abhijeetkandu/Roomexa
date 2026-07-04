import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button, Spinner, EmptyState, StarRating } from '../../components/common';
import { getAllHotels } from '../../api/hotel.api';
import { getAvailableRooms } from '../../api/room.api';
import type { HotelResponse } from '../../types/hotel.types';


const HomePage = () => {
  const [hotels, setHotels] = useState<HotelResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [hotelsData] = await Promise.all([
          getAllHotels(),
          getAvailableRooms() // Keep this if prefetching, or remove it entirely if unused. Let's just remove rooms since it's unused.
        ]);
        setHotels(hotelsData.slice(0, 3)); // Featured top 3
      } catch (error) {
        console.error("Failed to fetch homepage data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Spinner mode="fullscreen" label="Loading Roomexa..." />;

  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, var(--emerald-800) 0%, var(--emerald-600) 100%)',
        color: 'white',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '24px', color: 'white' }}>Find Your Perfect Stay</h1>
          <p style={{ fontSize: '20px', marginBottom: '40px', opacity: 0.9 }}>
            Experience luxury and comfort at our handpicked hotels worldwide.
          </p>
          <Button as="a" href="/hotels" size="lg" variant="secondary">Browse All Hotels</Button>
        </div>
      </section>

      {/* Featured Hotels */}
      <section style={{ maxWidth: 1200, margin: '60px auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h2 style={{ fontSize: '28px' }}>Featured Hotels</h2>
          <Link to="/hotels" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>View all →</Link>
        </div>
        
        {hotels.length === 0 ? (
          <EmptyState title="No hotels found" description="Check back later for amazing places to stay." />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32 }}>
            {hotels.map(hotel => (
              <Card key={hotel.id} hoverable>
                <Card.Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt={hotel.name} />
                <Card.Body>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Card.Title>{hotel.name}</Card.Title>
                    <StarRating value={hotel.starRating} showValue={false} />
                  </div>
                  <Card.Subtitle>{hotel.city}, {hotel.country}</Card.Subtitle>
                  <div style={{ marginTop: 16 }}>
                    <Button as="a" href={`/hotels/${hotel.id}`} variant="outline-primary" fullWidth>View Details</Button>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
