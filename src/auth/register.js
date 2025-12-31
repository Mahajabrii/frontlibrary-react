import { useState } from "react";
import api from "../api/axios";
import logo from "../assets/logo.png";
import bookLaptop from "../assets/books-laptop.png";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await api.post("/User/AddUser", {
        name,
        email,
        passwordHash: password,
        roleId: 2, // USER
      });

      setSuccess("Account created successfully. Redirecting to login...");
      setName("");
      setEmail("");
      setPassword("");

      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch {
      setError("Registration failed. Email may already exist.");
    }
  };

  return (
    <div style={styles.page}>
      {/* LEFT SIDE */}
      <div style={styles.left}>
        <img src={bookLaptop} alt="Library" style={styles.image} />
        <h1 style={styles.welcome}>Join Booksy</h1>
        <p style={styles.subtitle}>
          Create your account and start borrowing books easily
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <form onSubmit={handleRegister} style={styles.card}>
          <img src={logo} alt="Booksy" style={styles.logo} />

          <h2 style={styles.title}>Create Account</h2>

          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}

          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="email"
            placeholder="Email address"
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
            Register
          </button>

          <p style={styles.loginLink}>
            Already have an account? <a href="/">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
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
    width: "360px",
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

  loginLink: {
    marginTop: "16px",
    fontSize: "14px",
  },

  error: {
    color: "#dc2626",
    marginBottom: "10px",
    fontSize: "14px",
  },

  success: {
    color: "#16a34a",
    marginBottom: "10px",
    fontSize: "14px",
  },
};
