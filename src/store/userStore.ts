import { create } from 'zustand';
import type { User, UserUpdate } from '@/types/users';
import { api } from '../services/api';

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  selectedUserId: string | null;
  
  fetchUsers: () => Promise<void>;
  setSelectedUser: (id: string | null) => void;
  updateUser: (update: UserUpdate) => Promise<void>;
  clearError: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  loading: false,
  error: null,
  selectedUserId: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    
    try {
      const users = await api.fetchUsers();
      set({ users, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Unknown error',
        loading: false 
      });
    }
  },

  setSelectedUser: (id: any) => {
    set({ selectedUserId: id });
  },

  updateUser: async (update : UserUpdate) => {
    const { users } = get();
    
    // Optimistic update
    const userIndex = users.findIndex(u => u.id === update.id);
    if (userIndex === -1) return;
    
    const previousUser = users[userIndex];
    const optimisticUser = { ...previousUser, ...update.data };
    
    const updatedUsers = [...users];
    updatedUsers[userIndex] = optimisticUser;
    set({ users: updatedUsers, error: null });
    
    try {
      const updatedUser = await api.updateUser(update);
      
      // Confirm update with server response
      const confirmedUsers = [...get().users];
      const confirmIndex = confirmedUsers.findIndex(u => u.id === update.id);
      if (confirmIndex !== -1) {
        confirmedUsers[confirmIndex] = updatedUser;
        set({ users: confirmedUsers });
      }
    } catch (error) {
      // Rollback on error
      const rolledBackUsers = [...get().users];
      const rollbackIndex = rolledBackUsers.findIndex(u => u.id === update.id);
      if (rollbackIndex !== -1) {
        rolledBackUsers[rollbackIndex] = previousUser;
        set({ 
          users: rolledBackUsers,
          error: error instanceof Error ? error.message : 'Update failed'
        });
      }
    }
  },

  clearError: () => set({ error: null }),
}));