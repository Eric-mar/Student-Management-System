import { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  isRegistered: boolean;
  registerStudent: (student: any) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    const students = JSON.parse(localStorage.getItem("students") || "[]");
    setIsRegistered(students.length > 0);
  }, []);

  const registerStudent = (student: any) => {
    const existing = JSON.parse(localStorage.getItem("students") || "[]");

    const updated = [...existing, student];

    localStorage.setItem("students", JSON.stringify(updated));

    setIsRegistered(true);
  };


  const logout = () => {
    localStorage.removeItem("students");
    setIsRegistered(false);
  };

  return (
    <AuthContext.Provider value={{ isRegistered, registerStudent, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};