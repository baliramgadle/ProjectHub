import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const isLoggedIn =
    localStorage.getItem("auth") === "true" ||
    localStorage.getItem("token") != null;

  return isLoggedIn ? children : <Navigate to="/" replace />;
}
