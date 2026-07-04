import { useEffect, useState } from 'react';
import { Card, Button, Spinner, EmptyState, StarRating, Input } from '../../components/common';
import { getAllHotels, searchHotelsByCity } from '../../api/hotel.api';
import type { HotelResponse } from '../../types/hotel.types';

const HotelListPage = () => {
  const [hotels, setHotels] = useState<HotelResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchCity, setSearchCity] = useState('');

  const fetchHotels = async (city?: string) => {
    setLoading(true);
    try {
      if (city) {
        const res = await searchHotelsByCity(city, 0, 50);
        setHotels(res.content);
      } else {
        const data = await getAllHotels();
        setHotels(data);
      }
    } catch (error) {
      console.error("Failed to fetch hotels", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHotels(searchCity);
  };

  return (
    <div style={{ maxWidth: 1200, margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: '32px' }}>Explore Hotels</h1>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, width: 300 }}>
          <Input 
            placeholder="Search by city..." 
            value={searchCity} 
            onChange={(e) => setSearchCity(e.target.value)} 
          />
          <Button type="submit">Search</Button>
        </form>
      </div>

      {loading ? (
        <Spinner mode="inline" label="Loading hotels..." />
      ) : hotels.length === 0 ? (
        <EmptyState title="No hotels found" description="Try a different city or browse all." action={
          <Button onClick={() => { setSearchCity(''); fetchHotels(); }}>Clear Search</Button>
        } />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32 }}>
          {hotels.map(hotel => (
            <Card key={hotel.id} hoverable>
              {/* Dummy image since backend uploads might be empty */}
              <Card.Image src="https://images.unsplash.com/photo-1551882547-ff40c0d5f248?auto=format&fit=crop&w=600&q=80" alt={hotel.name} />
              <Card.Body>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Card.Title>{hotel.name}</Card.Title>
                  <StarRating value={hotel.starRating} showValue={false} />
                </div>
                <Card.Subtitle>{hotel.city}, {hotel.country}</Card.Subtitle>
                <div style={{ marginTop: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  <Card.Description>
                    {hotel.description}
                  </Card.Description>
                </div>
                <div style={{ marginTop: 24 }}>
                  <Button as="a" href={`/hotels/${hotel.id}`} fullWidth>View Hotel</Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default HotelListPage;
