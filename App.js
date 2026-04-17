import React, { useState, useEffect } from "react";
import axios from "axios";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // LOAD SESSION
  useEffect(() => {
    const t = localStorage.getItem("token");
    const u = localStorage.getItem("user");

    if (t) setToken(t);
    if (u) setUser(JSON.parse(u));
  }, []);

  // LOGIN
  const login = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/login", {
        username,
        password,
      });

      const userData = {
        username,
        role: res.data.role,
      };

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(userData));

      setToken(res.data.access_token);
      setUser(userData);

      toast.success("Login successful 🚀");
    } catch (err) {
      toast.error("Invalid credentials");
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
    toast.info("Logged out");
  };

  // LOGIN PAGE (MODERN UI)
  if (!token) {
    return (
      <div style={loginPage}>
        <ToastContainer />

        <div style={loginBox}>
          <h2>🚀 Smart AI System</h2>
          <p>Login to continue</p>

          <input
            style={input}
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={input}
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={btn} onClick={login}>
            Login
          </button>
        </div>
      </div>
    );
  }

  const role = user?.role;

  return (
    <div>
      <ToastContainer />

      {/* TOP BAR */}
      <div style={topBar}>
        <h3>
          {role === "teacher"
            ? "👨‍🏫 Teacher Dashboard"
            : "🎓 Student Dashboard"}
        </h3>

        <button style={logoutBtn} onClick={logout}>
          Logout
        </button>
      </div>

      {/* ROLE ROUTING (FIXED) */}
      {role === "teacher" ? (
        <TeacherDashboard />
      ) : (
        <StudentDashboard />
      )}
    </div>
  );
}

/* 🎨 LOGIN UI */
const loginPage = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#4f46e5,#06b6d4)",
};

const loginBox = {
  background: "white",
  padding: "40px",
  borderRadius: "12px",
  width: "300px",
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const btn = {
  marginTop: "15px",
  width: "100%",
  padding: "10px",
  background: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

/* TOP BAR */
const topBar = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 20px",
  background: "#111827",
  color: "white",
};

const logoutBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
};

export default App;