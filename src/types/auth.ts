export interface UserProfile {
  id?: number | string;
  name?: string;
  email?: string;
  avatar?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user?: UserProfile;
}