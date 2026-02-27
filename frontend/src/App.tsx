import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginScreen from './components/LoginScreen';
import Layout from './components/Layout';

function AppContent() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Layout /> : <LoginScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
