import type { User, UserUpdate } from '@/types/users';
import { mockUsers } from './mockData';

const SIMULATED_LATENCY = { min: 300, max: 1000 };
const FAILURE_RATE = 0.2; // 20% failure rate for more realistic testing

const delay = () => {
  const ms = Math.random() * (SIMULATED_LATENCY.max - SIMULATED_LATENCY.min) + SIMULATED_LATENCY.min;
  return new Promise(resolve => setTimeout(resolve, ms));
};

const shouldFail = () => Math.random() < FAILURE_RATE;

export interface ApiErrorType extends Error {
  statusCode: number;
}

export const createApiError = (message: string, statusCode: number): ApiErrorType => {
  const error = new Error(message) as ApiErrorType;
  error.statusCode = statusCode;
  error.name = 'ApiError';
  return error;
};

export const api = {
  async fetchUsers(): Promise<User[]> {
    await delay();
    
    if (shouldFail()) {
      throw createApiError('Failed to fetch users', 500);
    }
    
    return [...mockUsers];
  },

  async updateUser({ id, data }: UserUpdate): Promise<User> {
    await delay();
    
    if (shouldFail()) {
      throw createApiError('Network error: Failed to update user. Please try again.', 500);
    }
    
    const userIndex = mockUsers.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      throw createApiError('User not found', 404);
    }
    
    const updatedUser = { ...mockUsers[userIndex], ...data };
    mockUsers[userIndex] = updatedUser;
    
    return updatedUser;
  },

  async getUserById(id: string): Promise<User | null> {
    await delay();
    
    if (shouldFail()) {
      throw createApiError('Failed to fetch user', 500);
    }
    
    return mockUsers.find(u => u.id === id) || null;
  }
};