import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input, Button, Card } from '../../components/common';
import { login } from '../../api/auth.api';
import { useAuthStore } from '../../store/authStore';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login({ email, password });
      // Decode JWT for email, dummy ID since backend doesn't provide user details
      const user = {
        id: 0,
        email,
        firstName: 'User',
        lastName: '',
        role: response.role as 'USER' | 'ADMIN',
      };
      setAuth(response.token, user);
      navigate(user.role === 'ADMIN' ? '/admin/dashboard' : '/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '80px auto' }}>
      <Card variant="elevated">
        <Card.Body size="lg">
          <div style={{ marginBottom: 24, textAlign: 'center' }}>
            <Card.Title>Welcome Back</Card.Title>
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            {error && <p style={{ color: 'var(--color-danger)', fontSize: '14px', margin: 0 }}>{error}</p>}
            <Button type="submit" fullWidth loading={loading} style={{ marginTop: 8 }}>
              Sign In
            </Button>
          </form>
          <div style={{ textAlign: 'center', marginTop: 24, fontSize: '14px', color: 'var(--color-text-secondary)' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>Create one</Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default LoginPage;
