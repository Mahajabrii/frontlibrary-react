import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "../styles/adminSidebar.css";

function AdminSidebar() {
  return (
    <div className="sidebar d-flex flex-column">
      <div className="sidebar-logo text-center p-3">
        <img src={logo} alt="Booksy" className="logo-img" />
      </div>

      <ul className="nav flex-column px-3">
        <li><Link className="nav-link" to="/admin/dashboard">📊 Dashboard</Link></li>
        <li><Link className="nav-link" to="/admin/users">👥 Users</Link></li>
        <li><Link className="nav-link" to="/admin/books">📚 Books</Link></li>
        <li><Link className="nav-link" to="/admin/categories">🏷 Categories</Link></li>
        <li><Link className="nav-link" to="/admin/emprunts">🔁 Emprunts</Link></li>
      </ul>

      <button
        className="btn btn-danger m-3 mt-auto"
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default AdminSidebar;
