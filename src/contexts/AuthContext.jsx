import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('2master_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signIn = (email, password) => {
    const users = JSON.parse(localStorage.getItem('2master_users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userSession = { ...foundUser };
      delete userSession.password;
      setUser(userSession);
      localStorage.setItem('2master_user', JSON.stringify(userSession));
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const signUp = (userData) => {
    const users = JSON.parse(localStorage.getItem('2master_users') || '[]');
    
    if (users.find(u => u.email === userData.email)) {
      return { success: false, error: 'Email already exists' };
    }

    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${userData.name}`
    };

    users.push(newUser);
    localStorage.setItem('2master_users', JSON.stringify(users));

    const userSession = { ...newUser };
    delete userSession.password;
    setUser(userSession);
    localStorage.setItem('2master_user', JSON.stringify(userSession));

    return { success: true };
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('2master_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};