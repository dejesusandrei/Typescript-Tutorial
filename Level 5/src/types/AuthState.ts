import type { User } from '../types/User'

export type AuthState = {
  user: User | null;
  isLoading: boolean;
  error: string | null;
};

export type AuthAction =
  | { type: "AUTH_START" }
  | { type: "AUTH_SUCCESS"; payload: User }
  | { type: "AUTH_ERROR"; payload: string }
  | { type: "LOGOUT" };