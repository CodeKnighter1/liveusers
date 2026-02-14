import { faker } from '@faker-js/faker';
import type { User } from '@/types/users';

const TOTAL_USERS = 10000;

export const generateMockUsers = (): User[] => {
  const users: User[] = [];
  
  for (let i = 0; i < TOTAL_USERS; i++) {
    users.push({
      id: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      avatar: faker.image.avatar(),
      jobTitle: faker.person.jobTitle(),
      department: faker.commerce.department(),
      phone: faker.phone.number(),
      city: faker.location.city(),
      country: faker.location.country(),
      joinDate: faker.date.past({ years: 5 }).toISOString(),
      status: faker.helpers.arrayElement(['active', 'inactive', 'pending'] as const),
      lastLogin: faker.date.recent({ days: 30 }).toISOString(),
    });
  }
  
  return users;
};

export const mockUsers = generateMockUsers();