import { Input, Button, Card } from '../../components/common';

const ContactPage = () => {
  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '24px', textAlign: 'center' }}>Contact Us</h1>
      <Card variant="elevated">
        <Card.Body size="lg">
          <p style={{ marginBottom: '24px', color: 'var(--color-text-secondary)' }}>
            Have a question or need assistance? Fill out the form below and our team will get back to you shortly.
          </p>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 16 }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ display: 'flex', gap: 16 }}>
              <Input label="First Name" required />
              <Input label="Last Name" required />
            </div>
            <Input label="Email Address" type="email" required />
            <Input as="textarea" label="Message" required rows={5} />
            <Button type="submit" fullWidth style={{ marginTop: 16 }}>Send Message</Button>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ContactPage;
