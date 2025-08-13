export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  phoneNumber?: string;
  linkedinLink?: string;
  position?: string;
  language?: string;
  notifications?: boolean;
  profileImage?: string;
  twoFactorEnabled?: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}