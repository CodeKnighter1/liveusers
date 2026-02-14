import React, { useCallback } from 'react';
import { type User } from '@/types/users';
import { useUserStore } from '@/store/userStore';
import { useOptimisticUpdate } from '@/hooks/useOptimisticUpdate';
import { EditUserForm } from './EditUserForm';

interface UserModalProps {
  user: User;
  onClose: () => void;
}

export const UserModal: React.FC<UserModalProps> = ({ user, onClose }) => {
  const updateUser = useUserStore((state) => state.updateUser);

  const handleUpdate = useCallback(
    async (updatedData: Partial<User>) => {
      await updateUser({
        id: user.id,
        data: updatedData,
      });
    },
    [user.id, updateUser]
  );

  const { isSaving, error, executeUpdate, clearError } = useOptimisticUpdate({
    onUpdate: handleUpdate,
    onSuccess: () => {
      // Success handled by optimistic update in store
    },
    onError: (err) => {
      console.error('Failed to update user:', err);
    },
  });

  const handleSubmit = useCallback(
    (updatedData: Partial<User>) => {
      executeUpdate(updatedData);
    },
    [executeUpdate]
  );

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget && !isSaving) {
        onClose();
      }
    },
    [onClose, isSaving]
  );

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        }}
      >
        <div
          style={{
            padding: '1.5rem',
            borderBottom: '1px solid #e0e0e0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            backgroundColor: 'white',
            zIndex: 1,
          }}
        >
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Edit User</h2>
          <button
            onClick={onClose}
            disabled={isSaving}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: isSaving ? 'not-allowed' : 'pointer',
              color: '#666',
              padding: '0.5rem',
              opacity: isSaving ? 0.5 : 1,
            }}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          {error && (
            <div
              style={{
                padding: '1rem',
                marginBottom: '1.5rem',
                backgroundColor: '#ffebee',
                color: '#c62828',
                borderRadius: '6px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>{error}</span>
              <button
                onClick={clearError}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.25rem',
                  cursor: 'pointer',
                  color: '#c62828',
                }}
              >
                ×
              </button>
            </div>
          )}

          <EditUserForm
            user={user}
            onSubmit={handleSubmit}
            onCancel={onClose}
            isSaving={isSaving}
          />
        </div>
      </div>
    </div>
  );
};