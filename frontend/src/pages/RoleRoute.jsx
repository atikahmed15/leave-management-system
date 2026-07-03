import { Navigate } from "react-router-dom";

function RoleRoute({ children, allowedRole }) {
  const role = localStorage.getItem("role");

  if (!role) {
    return <Navigate to="/" />;
  }

  return role === allowedRole ? children : <Navigate to="/" />;
}

export default RoleRoute;