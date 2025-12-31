import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function UserSidebar() {
  return (
    <div className="sidebar d-flex flex-column">
      <div className="sidebar-logo text-center p-3">
        <img src={logo} alt="Booksy" className="logo-img" />
      </div>

      <ul className="nav flex-column px-3">
        <li className="nav-item">
          <Link className="nav-link" to="/user/home">🏠 Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/user/emprunts">📖 My Emprunts</Link>
        </li>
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

export default UserSidebar;
