import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const ROLES = {
  ADMIN: 'admin',
  OPERATOR: 'operator',
  ACCOUNTANT: 'accountant',
};

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Администратор (ИТ-специалист)',
  [ROLES.OPERATOR]: 'Оператор учета (МОЛ / Комиссия)',
  [ROLES.ACCOUNTANT]: 'Бухгалтер',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ccea_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('ccea_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ccea_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
