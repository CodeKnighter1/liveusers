import { useUserStore } from '@/store/userStore';

export const UserDetail = () => {
  const { users, selectedUserId, updateUser, error, clearError } = useUserStore();

  const selectedUser = users.find(u => u.id === selectedUserId);

  if (!selectedUser) {
    return (
      <div style={{ padding: '2rem', flex: 1 }}>
        <p>Select a user to view details</p>
      </div>
    );
  }

  const handleStatusToggle = () => {
    const newStatus = selectedUser.status === 'active' ? 'inactive' : 'active';
    updateUser({
      id: selectedUser.id,
      data: { status: newStatus }
    });
  };

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      {error && (
        <div style={{ 
          padding: '1rem', 
          marginBottom: '1rem', 
          backgroundColor: '#ffebee', 
          color: '#c62828',
          borderRadius: '4px',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <span>{error}</span>
          <button onClick={clearError}>×</button>
        </div>
      )}
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <img 
          src={selectedUser.avatar} 
          alt={`${selectedUser.firstName} ${selectedUser.lastName}`}
          style={{ width: '80px', height: '80px', borderRadius: '50%' }}
        />
        <div>
          <h1 style={{ margin: 0 }}>
            {selectedUser.firstName} {selectedUser.lastName}
          </h1>
          <p style={{ margin: '0.25rem 0', color: '#666' }}>
            {selectedUser.jobTitle} • {selectedUser.department}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        <InfoRow label="Email" value={selectedUser.email} />
        <InfoRow label="Phone" value={selectedUser.phone} />
        <InfoRow label="Location" value={`${selectedUser.city}, ${selectedUser.country}`} />
        <InfoRow label="Join Date" value={new Date(selectedUser.joinDate).toLocaleDateString()} />
        <InfoRow label="Last Login" value={new Date(selectedUser.lastLogin).toLocaleDateString()} />
        
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <strong>Status:</strong>
          <span style={{ 
            padding: '0.25rem 0.75rem',
            borderRadius: '12px',
            fontSize: '0.875rem',
            backgroundColor: selectedUser.status === 'active' ? '#4caf50' : '#ff9800',
            color: 'white'
          }}>
            {selectedUser.status}
          </span>
          <button 
            onClick={handleStatusToggle}
            style={{ marginLeft: '1rem', padding: '0.5rem 1rem', cursor: 'pointer' }}
          >
            Toggle Status
          </button>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <div>
    <strong>{label}:</strong> {value}
  </div>
);