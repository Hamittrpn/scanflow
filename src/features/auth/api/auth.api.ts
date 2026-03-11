import type { LoginRequest, UserSession } from "../types/auth.types";

export const authApi = {
  login: async (_payload: LoginRequest): Promise<UserSession> => {
    throw new Error("Auth API login is not implemented yet.");
  },

  logout: async (): Promise<void> => {
    throw new Error("Auth API logout is not implemented yet.");
  },
};
