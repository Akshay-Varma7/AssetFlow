export interface AuthFormData {
  username: string;
  email: string;
  password: string;
}

export type LoginFormData = Omit<AuthFormData, 'email'>;

export interface ApiMessageResponse {
  message: string;
}
