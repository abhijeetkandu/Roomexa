import { Card, Button } from '../../components/common';

const AboutPage = () => {
  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '24px', textAlign: 'center' }}>About Roomexa</h1>
      <Card variant="elevated">
        <Card.Image src="https://images.unsplash.com/photo-1542314831-c6a4d14d8373?auto=format&fit=crop&q=80&w=1200" alt="Luxury Hotel" />
        <Card.Body size="lg">
          <p style={{ fontSize: '18px', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}>
            Roomexa is your premium destination for discovering and booking the world's most exquisite hotel rooms. 
            We believe that every journey should begin with an extraordinary place to stay. 
            Our curated selection of hotels ensures that whether you are traveling for business or leisure, 
            you will find the perfect accommodation to suit your needs.
          </p>
          <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
            <Button as="a" href="/hotels" size="lg">Explore Hotels</Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AboutPage;
