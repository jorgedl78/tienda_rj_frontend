import { createContext, useState } from "react";

// 1. Crear el contexto
export const AuthContext = createContext();

// 2. Crear el proveedor
export function AuthProvider({ children }) {
  // Estado del usuario con manejo seguro de localStorage
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (e) {
      console.warn("LocalStorage user corrupto, se resetea:", e);
      localStorage.removeItem("user"); // elimina el valor corrupto
      return null;
    }
  });

  // Función de login: recibe los datos del usuario y los guarda
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Función de logout: borra al usuario del estado y del localStorage
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // 3. Proveer estado y funciones a todos los hijos
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
