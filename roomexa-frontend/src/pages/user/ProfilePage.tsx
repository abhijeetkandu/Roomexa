import { Card, Input, Button } from '../../components/common';
import { useAuthStore } from '../../store/authStore';

const ProfilePage = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <div style={{ maxWidth: 800 }}>
      <h1 style={{ fontSize: '28px', marginBottom: 24 }}>My Profile</h1>
      
      <Card variant="elevated">
        <Card.Body size="lg">
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 32 }}>
            <div style={{ 
              width: 80, height: 80, borderRadius: '50%', 
              backgroundColor: 'var(--emerald-100)', color: 'var(--emerald-700)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '32px', fontWeight: 'bold'
            }}>
              {user?.firstName?.charAt(0) || user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <h2 style={{ fontSize: '24px', margin: '0 0 4px 0' }}>{user?.firstName} {user?.lastName}</h2>
              <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>{user?.email}</p>
            </div>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', gap: 16 }}>
              <Input label="First Name" defaultValue={user?.firstName} disabled />
              <Input label="Last Name" defaultValue={user?.lastName} disabled />
            </div>
            <Input label="Email Address" defaultValue={user?.email} disabled />
            
            <div style={{ marginTop: 16 }}>
              <Button type="button" disabled>Update Profile</Button>
              <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: 8 }}>
                Profile updates are currently disabled in this version.
              </p>
            </div>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ProfilePage;
