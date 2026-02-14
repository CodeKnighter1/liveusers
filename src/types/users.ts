export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  jobTitle: string;
  department: string;
  phone: string;
  city: string;
  country: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
}

export interface UserUpdate {
  id: string;
  data: Partial<Omit<User, 'id'>>;
}