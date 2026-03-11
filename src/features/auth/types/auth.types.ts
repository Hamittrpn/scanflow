export type AuthStatus =
  | "checking"
  | "loading"
  | "authenticated"
  | "unauthenticated";

export type LoginRequest = {
  email: string;
  password: string;
};

export type UserSession = {
  userId: string;
  accessToken: string;
};

export type AuthState = {
  status: AuthStatus;
  session: UserSession | null;
};
