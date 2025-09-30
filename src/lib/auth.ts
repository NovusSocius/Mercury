import { mockUsers, User } from './mockData';

export type UserRole = 'admin' | 'fleet_manager' | 'driver' | 'customer' | 'maintenance' | 'finance';

export interface AuthUser {
  userId: string;
  username: string;
  role: UserRole;
  name: string;
  contact: string;
  fleetId?: string;
  driverId?: string;
}

// Mock authentication
export const login = (username: string, password: string): AuthUser | null => {
  const user = mockUsers.find(u => u.username === username && u.password === password);
  if (user) {
    const authUser: AuthUser = {
      userId: user.userId,
      username: user.username,
      role: user.role,
      name: user.name,
      contact: user.contact,
      fleetId: user.fleetId,
      driverId: user.driverId,
    };
    localStorage.setItem('mercury_user', JSON.stringify(authUser));
    return authUser;
  }
  return null;
};

export const logout = () => {
  localStorage.removeItem('mercury_user');
};

export const getCurrentUser = (): AuthUser | null => {
  const userStr = localStorage.getItem('mercury_user');
  if (userStr) {
    return JSON.parse(userStr);
  }
  return null;
};

export const hasRole = (allowedRoles: UserRole[]): boolean => {
  const user = getCurrentUser();
  if (!user) return false;
  return allowedRoles.includes(user.role);
};
