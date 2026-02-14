import { useUserStore } from '@/store/userStore';

interface User {
    id: string;
    firstName: string;
    lastName: string;
    jobTitle: string;
}

export const UserList = () => {
  const { users, loading, selectedUserId, setSelectedUser } = useUserStore();

  if (loading) {
    return <div style={{ padding: '1rem' }}>Loading users...</div>;
  }

  return (
    <div style={{ 
      height: '100vh', 
      overflowY: 'auto', 
      borderRight: '1px solid #ccc',
      width: '300px'
    }}>
      <h2 style={{ padding: '1rem', margin: 0, position: 'sticky', top: 0, background: 'white' }}>
        Users ({users.length.toLocaleString()})
      </h2>
      {users.map((user: User) => (
        <div
          key={user.id}
          onClick={() => setSelectedUser(user.id)}
          style={{
            padding: '0.75rem 1rem',
            cursor: 'pointer',
            backgroundColor: selectedUserId === user.id ? '#e3f2fd' : 'transparent',
            borderBottom: '1px solid #eee',
          }}
        >
          <div style={{ fontWeight: 500 }}>
            {user.firstName} {user.lastName}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#666' }}>
            {user.jobTitle}
          </div>
        </div>
      ))}
    </div>
  );
};