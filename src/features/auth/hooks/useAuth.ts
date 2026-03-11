import { useCallback } from "react";

import { useAppSelector } from "@/src/core/store/hooks";
import type { LoginRequest } from "../types/auth.types";

type UseAuthResult = {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuth = (): UseAuthResult => {
  const auth = useAppSelector((state) => state.auth);

  const isAuthenticated =
    Boolean(auth.session) && auth.status === "authenticated";
  const isLoading = auth.status === "checking" || auth.status === "loading";

  const login = useCallback(async (_payload: LoginRequest): Promise<void> => {
    void _payload;
    return Promise.resolve();
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    return Promise.resolve();
  }, []);

  return {
    isAuthenticated,
    isLoading,
    login,
    logout,
  };
};
