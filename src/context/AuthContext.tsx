import { useState, type ReactNode } from "react";
import { AuthContext, type User } from "./AuthContextDef";

function AuthProvider({ children }: { children: ReactNode }) {
  const currentUserEmail = localStorage.getItem("currentUserEmail");
  const [user, setUser] = useState<User | null>(
    currentUserEmail ? { email: currentUserEmail, password: "" } : null,
  );

  function signUp(email: string, password: string) {
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u) => u.email === email)) {
      return { success: false, error: "Email already exist" };
    }

    const newUser: User = { email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUserEmail", email);

    setUser({ email, password });

    return { success: true };
  }

  function login(email: string, password: string) {
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!user) {
      return { success: false, error: "Invalid email or password" };
    }

    localStorage.setItem("currentUserEmail", email);
    setUser({ email, password });

    return { success: true };
  }

  function logout() {
    localStorage.removeItem("currentUserEmail");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


export default AuthProvider;
