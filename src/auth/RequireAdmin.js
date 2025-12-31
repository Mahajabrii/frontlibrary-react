import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function RequireAdmin({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" />;
  }

  const decoded = jwtDecode(token);
  const role =
    decoded.role ||
    decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

  if (role !== "Admin") {
    return <Navigate to="/user/home" />;
  }

  return children;
}

export default RequireAdmin;
