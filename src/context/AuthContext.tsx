import { userAgent } from "next/server";
import { createContext, ReactNode, useState } from "react";
import { destroyCookie, setCookie } from "nookies";
import Router from "next/router";
import { apiClient } from "@/services/apiClient";

interface AuthContextData {
  user: UserProps;
  isAuthenticated: boolean;
  signIn: (credentials: SignProps) => Promise<void>;
}

interface UserProps {
  id: string;
  name: string;
  email: string;
  endereco?: string;
  subscription?: SubscriptionProps | null;
}

interface SubscriptionProps {
  id: string;
  status: string;
}

interface SignProps {
  email: string;
  password: string;
}

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthContext = createContext({} as AuthContextData);
export function signOut() {
  try {
    destroyCookie(null, "@barber.token", { path: "/" });
    Router.push("/");
  } catch (error) {
    console.error("Error signing out:", error);
  }
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserProps>();
  const isAuthenticated = !!user;

  async function signIn({ email, password }: SignProps) {
    try {
      const response = await apiClient.post("/auth", {
        email,
        password,
      });
      const { id, name, subscriptions, endereco, token } = response.data;

      setCookie(null, "@barber.token", token, {
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      });
      setUser({
        id,
        name,
        email,
        endereco,
        subscription: subscriptions,
      });

      apiClient.defaults.headers["Authorization"] = `Bearer ${token}`;
    } catch (error) {
      console.error("Error during sign-in:", error);
      throw new Error("Failed to sign in");
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signIn }}>
      {children}
    </AuthContext.Provider>
  );
}
