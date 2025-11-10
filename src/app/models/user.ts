export interface User {
  id: number;
  firstName: string;
  lastName: string | null;
  email: string;
  phone: string;
  description: string | null;
  dateOfBirth: string | null;
  ipAddress: string | null;
  gender: string;
  userType: 'super-admin' | 'admin' | 'seller' | 'member';
  status: 'Active' | 'Inactive';
  emailVerifiedAt: string;
  lastLogin: string | null;
  created_at: string;
  updated_at: string;
  token: string;
  hasSubscription: boolean;
  user_permissions: any[];
  user_roles: any[];
  permissions: any[];
  subscription: any;
}
