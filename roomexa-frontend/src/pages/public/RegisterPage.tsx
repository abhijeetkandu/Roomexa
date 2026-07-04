import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input, Button, Card } from '../../components/common';
import { register } from '../../api/auth.api';
import { useAuthStore } from '../../store/authStore';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await register(formData);
      const user = {
        id: 0,
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        role: response.role as 'USER' | 'ADMIN',
      };
      setAuth(response.token, user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '60px auto' }}>
      <Card variant="elevated">
        <Card.Body size="lg">
          <div style={{ marginBottom: 24, textAlign: 'center' }}>
            <Card.Title>Create an Account</Card.Title>
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 16 }}>
              <Input label="First Name" id="firstName" required value={formData.firstName} onChange={handleChange} />
              <Input label="Last Name" id="lastName" required value={formData.lastName} onChange={handleChange} />
            </div>
            <Input label="Email Address" id="email" type="email" required value={formData.email} onChange={handleChange} />
            <Input label="Phone Number" id="phone" type="tel" required value={formData.phone} onChange={handleChange} />
            <Input label="Password" id="password" type="password" required value={formData.password} onChange={handleChange} />
            
            {error && <p style={{ color: 'var(--color-danger)', fontSize: '14px', margin: 0 }}>{error}</p>}
            
            <Button type="submit" fullWidth loading={loading} style={{ marginTop: 8 }}>
              Create Account
            </Button>
          </form>
          <div style={{ textAlign: 'center', marginTop: 24, fontSize: '14px', color: 'var(--color-text-secondary)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>Sign In</Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default RegisterPage;
