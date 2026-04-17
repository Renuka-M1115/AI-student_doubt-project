import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "10px", background: "#222", color: "white" }}>
      <Link to="/">Student</Link>
      <Link to="/teacher">Teacher</Link>
      <Link to="/analytics">Analytics</Link>
    </div>
  );
}