import React, { useCallback, useEffect } from 'react';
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

  // Modal ochilganda skrolni bloklash
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const handleUpdate = useCallback(async (updatedData: Partial<User>) => {
    await updateUser({ id: user.id, data: updatedData });
  }, [user.id, updateUser]);

  const { isSaving, error, executeUpdate, clearError } = useOptimisticUpdate({
    onUpdate: handleUpdate,
    onSuccess: onClose, // Muvaffaqiyatli saqlangach modalni yopamiz
    onError: (err) => console.error('Failed to update user:', err),
  });

  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !isSaving) onClose();
  }, [onClose, isSaving]);

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
    >
      <div className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl shadow-slate-900/20 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-300">
        
        {/* Header Section */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-white sticky top-0 z-10">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Edit Profile
            </h2>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">
              Update member information
            </p>
          </div>
          
          <button
            onClick={onClose}
            disabled={isSaving}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
          >
            <svg className="w-6 h-6 transition-transform group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Section */}
        <div className="px-8 py-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-between animate-in shake-1">
              <div className="flex items-center gap-3 text-red-700">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-bold">{error}</span>
              </div>
              <button onClick={clearError} className="text-red-400 hover:text-red-700 font-bold text-xl px-2">×</button>
            </div>
          )}

          <EditUserForm
            user={user}
            onSubmit={executeUpdate}
            onCancel={onClose}
            isSaving={isSaving}
          />
        </div>

        {/* Loading Overlay (Saving holati uchun) */}
        {isSaving && (
          <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] flex items-center justify-center z-20" />
        )}
      </div>
    </div>
  );
};