
declare module 'shell/auth' {
  export type UserRole = 'admin' | 'user';

  export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  }

  export interface AuthStore {
    user: AuthUser | null;
    login: (email: string, password: string) => boolean;
    logout: () => void;
  }

  export const useAuthStore: <T>(
    selector: (state: AuthStore) => T
  ) => T;
}
