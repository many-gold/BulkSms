// src/auth/PublicRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>; // wait until user state is loaded

  if (user) return <Navigate to="/dashboard" replace />; // redirect logged-in users

  return children;
};

export default PublicRoute;
