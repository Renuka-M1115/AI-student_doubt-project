import React, { useState, useEffect } from "react";
import axios from "axios";
import ChatBox from "./ChatBox";

function StudentDashboard() {
  const [question, setQuestion] = useState("");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [doubts, setDoubts] = useState([]);

  const token = localStorage.getItem("token");

  const fetchDoubts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/doubts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoubts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDoubts();
  }, []);

  const submitDoubt = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/submit_doubt",
        { question, subject, topic },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setQuestion("");
      setSubject("");
      setTopic("");
      fetchDoubts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.page}>
      
      <div style={styles.header}>
        <h2>🎓 Student Dashboard</h2>
        <p>Ask doubts & track answers</p>
      </div>

      <div style={styles.card}>
        <h3>➕ Ask a Doubt</h3>

        <input
          style={styles.input}
          placeholder="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <button style={styles.btn} onClick={submitDoubt}>
          Submit
        </button>
      </div>

      <h3 style={{ marginTop: "20px" }}>📋 My Doubts</h3>

      {doubts.map((d) => (
        <div key={d.id} style={styles.card}>
          <p><b>Q:</b> {d.question}</p>
          <p><b>Subject:</b> {d.subject}</p>
          <p><b>Topic:</b> {d.topic}</p>

          <span style={{
            ...styles.badge,
            background: d.is_resolved ? "#dcfce7" : "#fee2e2",
            color: d.is_resolved ? "#166534" : "#991b1b",
          }}>
            {d.is_resolved ? "Resolved" : "Pending"}
          </span>
        </div>
      ))}

      {/* ✅ CHAT FIXED */}
      <div style={{ marginTop: "30px" }}>
        <ChatBox />
      </div>
    </div>
  );
}

/* STYLES */
const styles = {
  page: {
    padding: "20px",
    background: "#f4f6fb",
    minHeight: "100vh",
    fontFamily: "Segoe UI",
  },
  header: {
    background: "linear-gradient(90deg,#6366f1,#3b82f6)",
    color: "white",
    padding: "20px",
    borderRadius: "12px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginTop: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  btn: {
    background: "#3b82f6",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px",
  },
  badge: {
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },
};

export default StudentDashboard;