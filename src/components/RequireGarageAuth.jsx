import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getGarageToken } from '../lib/auth';

export default function RequireGarageAuth({ children }) {
  const token = getGarageToken();
  const location = useLocation();
  
  if (!token) {
    // Détecter le type depuis l'URL pour rediriger vers la bonne page de login
    const path = location.pathname;
    let loginPath = '/garagiste/login';
    if (path.includes('/moto/')) {
      loginPath = '/moto/login';
    } else if (path.includes('/vulcanisateur/')) {
      loginPath = '/vulcanisateur/login';
    }
    return <Navigate to={loginPath} replace />;
  }
  return children;
}
