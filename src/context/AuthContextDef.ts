import { createContext } from "react";

export type User = { email: string; password: string };

type AuthResult = { success: boolean; error?: string };

export type AuthContextType = {
  user: User | null;
  signUp: (email: string, password: string) => AuthResult;
  login: (email: string, password: string) => AuthResult;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);
