import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Spinner from "../components/ui/Spinner";

export default function GuestRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <Spinner label="Checking session..." />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
