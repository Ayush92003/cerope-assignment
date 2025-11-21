export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  gender?: "male" | "female" | "other";
  country?: string;
  city?: string;
  phoneNumber?: string;
  dateOfBirth?: Date | string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  getUser: () => Promise<void>;
  updateUser: (userData: Partial<User>) => Promise<void>;
}

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SetupFormData {
  firstName: string;
  lastName: string;
  profilePic: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other";
  phoneNumber: string;
  country: string;
  city: string;
}
