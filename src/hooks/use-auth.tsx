"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { onAuthUserChanged } from "@/services/auth";
import type { User } from "firebase/auth";
import { Loader2 } from "lucide-react";

export type UserRole = "guest" | "host" | "admin";

interface AuthContextType {
  user: User | null;
  role: UserRole;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: "guest",
  loading: true,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>("guest");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthUserChanged((user) => {
      setUser(user);
      // In a real app, you'd fetch the user's role from your database (e.g., Firestore)
      // For this prototype, we'll simulate it.
      if (user) {
        // Let's pretend some users are hosts or admins for demonstration
        if (user.email?.includes("host")) {
          setRole("host");
        } else if (user.email?.includes("admin")) {
          setRole("admin");
        } else {
          setRole("guest");
        }
      } else {
        setRole("guest");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading, role }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
