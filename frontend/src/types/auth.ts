export interface AuthFormData {
  username: string;
  email: string;
  password: string;
}

export type LoginFormData = Omit<AuthFormData, 'email'>;

export interface ApiMessageResponse {
  message: string;
}

export interface UserData {
  username: string;
  roles: readonly string[];
  userId: number;
}

export interface MeResponse {
  userData: UserData;
}
