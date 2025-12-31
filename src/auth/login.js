import { useState } from "react";
import api from "../api/axios";
import { jwtDecode } from "jwt-decode";
import logo from "../assets/logo.png";
import bookLaptop from "../assets/books-laptop.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/Login/Login", {
        email,
        password,
      });

      const token = res.data.token;
      localStorage.setItem("token", token);

      const decoded = jwtDecode(token);
      const role =
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

      if (!role) throw new Error("Role missing");

      if (role === "Admin") {
        window.location.href = "/admin/dashboard";
      } else {
        window.location.href = "/user/home";
      }
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={styles.page}>
      {/* LEFT SIDE */}
      <div style={styles.left}>
        <img src={bookLaptop} alt="Library" style={styles.image} />
        <h1 style={styles.welcome}>Welcome to Booksy</h1>
        <p style={styles.subtitle}>
          Manage books, users and borrowing easily
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <form onSubmit={handleLogin} style={styles.card}>
          <img src={logo} alt="Booksy" style={styles.logo} />

          <h2 style={styles.title}>Sign In</h2>

          {error && <p style={styles.error}>{error}</p>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Login
          </button>

          <p style={styles.register}>
            No account? <a href="/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
const styles = {
  page: {
    display: "flex",
    height: "100vh",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  /* LEFT SIDE */
  left: {
    flex: 1,
    background: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
    textAlign: "center",
  },

  image: {
    width: "320px",
    marginBottom: "30px",
  },

  welcome: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#0369a1",
  },

  subtitle: {
    marginTop: "10px",
    color: "#075985",
    maxWidth: "360px",
  },

  /* RIGHT SIDE */
  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8fafc",
  },

  card: {
    background: "white",
    padding: "40px",
    width: "340px",
    borderRadius: "16px",
    boxShadow: "0 20px 50px rgba(2,132,199,0.15)",
    textAlign: "center",
  },

  logo: {
    width: "120px",
    marginBottom: "10px",
  },

  title: {
    marginBottom: "20px",
    fontWeight: "700",
    color: "#0f172a",
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg, #38bdf8, #0284c7)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
  },

  register: {
    marginTop: "16px",
    fontSize: "14px",
  },

  error: {
    color: "#dc2626",
    marginBottom: "10px",
    fontSize: "14px",
  },
};
