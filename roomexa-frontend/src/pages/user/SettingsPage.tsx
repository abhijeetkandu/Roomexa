import { Card } from '../../components/common';

const SettingsPage = () => {
  return (
    <div style={{ maxWidth: 800 }}>
      <h1 style={{ fontSize: '28px', marginBottom: 24 }}>Account Settings</h1>
      
      <Card variant="elevated">
        <Card.Body>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <h3 style={{ fontSize: '18px', marginBottom: 8 }}>Notifications</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: 12 }}>Manage your email and SMS notifications.</p>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '14px' }}>
                <input type="checkbox" defaultChecked /> Receive promotional emails
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '14px', marginTop: 8 }}>
                <input type="checkbox" defaultChecked /> Receive booking updates via SMS
              </label>
            </div>
            
            <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)' }} />
            
            <div>
              <h3 style={{ fontSize: '18px', marginBottom: 8 }}>Security</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>Update your password and manage active sessions.</p>
              {/* Placeholder for future implementation */}
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default SettingsPage;
