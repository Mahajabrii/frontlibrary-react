import { Link, useLocation } from "react-router-dom";
import "../styles/topbar.css";
import logo from "../assets/logo.png";

function TopBar() {
  const location = useLocation();

  return (
    <div className="topbar">
      {/* LEFT */}
      <div className="topbar-left">
        <img src={logo} alt="Booksy" className="topbar-logo" />
        
      </div>

      {/* CENTER */}
      <div className="topbar-nav">
        <Link
          to="/user/home"
          className={location.pathname.includes("/home") ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/user/emprunts"
          className={location.pathname.includes("/emprunts") ? "active" : ""}
        >
          My Emprunts
        </Link>
      </div>

      {/* RIGHT */}
      <div className="topbar-right">
        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default TopBar;
