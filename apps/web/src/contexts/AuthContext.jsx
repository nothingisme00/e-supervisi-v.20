import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Default admin account - akan tersimpan di localStorage
const DEFAULT_ADMIN = {
  id: '1',
  nik: '0000000000000001',
  name: 'Administrator',
  email: 'admin@esupervisi.com',
  password: 'admin123', // Default password
  role: 'admin',
  status: 'active',
};

// Initialize users from localStorage or with default admin
const initializeUsers = () => {
  const savedUsers = localStorage.getItem('esupervisi_users');
  if (savedUsers) {
    try {
      return JSON.parse(savedUsers);
    } catch {
      // If corrupted, reset with default admin
    }
  }
  // First time: create with default admin
  const users = [DEFAULT_ADMIN];
  localStorage.setItem('esupervisi_users', JSON.stringify(users));
  return users;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('esupervisi_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        localStorage.removeItem('esupervisi_user');
        return null;
      }
    }
    return null;
  });
  
  const [users, setUsers] = useState(initializeUsers);
  const [loading] = useState(false);

  // Login function
  const login = async (role, nik, password) => {
    // Find user by NIK
    const foundUser = users.find(u => u.nik === nik);
    
    if (!foundUser) {
      return { success: false, error: 'NIK tidak ditemukan' };
    }
    
    if (foundUser.password !== password) {
      return { success: false, error: 'Password salah' };
    }
    
    if (foundUser.role !== role) {
      return { success: false, error: `Anda tidak memiliki akses sebagai ${role}` };
    }
    
    if (foundUser.status !== 'active') {
      return { success: false, error: 'Akun tidak aktif' };
    }
    
    // Login success - don't store password in session
    const sessionUser = {
      id: foundUser.id,
      nik: foundUser.nik,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
      status: foundUser.status,
    };
    
    setUser(sessionUser);
    localStorage.setItem('esupervisi_user', JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('esupervisi_user');
  };

  // Get all users (for admin)
  const getUsers = () => {
    return users.map(u => ({
      id: u.id,
      nik: u.nik,
      name: u.name,
      email: u.email,
      password: u.password, // Include password for admin view
      role: u.role,
      status: u.status,
      level: u.level,
      kelas: u.kelas,
      subject: u.subject,
    }));
  };

  // Create user (admin only)
  const createUser = (userData) => {
    // Check if NIK already exists
    if (users.find(u => u.nik === userData.nik)) {
      return { success: false, error: 'NIK sudah terdaftar' };
    }
    
    const newUser = {
      id: String(Date.now()),
      nik: userData.nik,
      name: userData.name,
      email: userData.email || '',
      password: userData.password || 'password123', // Default password
      role: userData.role,
      status: userData.status || 'active',
      level: userData.level || '',
      kelas: userData.kelas || '',
      subject: userData.subject || '',
    };
    
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('esupervisi_users', JSON.stringify(updatedUsers));
    
    return { success: true, user: newUser };
  };

  // Update user
  const updateUser = (id, userData) => {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
      return { success: false, error: 'User tidak ditemukan' };
    }
    
    // Check if NIK is being changed and already exists
    if (userData.nik && userData.nik !== users[index].nik) {
      if (users.find(u => u.nik === userData.nik)) {
        return { success: false, error: 'NIK sudah terdaftar' };
      }
    }
    
    const updatedUser = { ...users[index], ...userData };
    const updatedUsers = [...users];
    updatedUsers[index] = updatedUser;
    
    setUsers(updatedUsers);
    localStorage.setItem('esupervisi_users', JSON.stringify(updatedUsers));
    
    return { success: true, user: updatedUser };
  };

  // Delete user
  const deleteUser = (id) => {
    const updatedUsers = users.filter(u => u.id !== id);
    setUsers(updatedUsers);
    localStorage.setItem('esupervisi_users', JSON.stringify(updatedUsers));
    return { success: true };
  };

  // Reset password
  const resetPassword = (id, newPassword) => {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
      return { success: false, error: 'User tidak ditemukan' };
    }
    
    const updatedUsers = [...users];
    updatedUsers[index] = { ...users[index], password: newPassword };
    
    setUsers(updatedUsers);
    localStorage.setItem('esupervisi_users', JSON.stringify(updatedUsers));
    
    return { success: true };
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
