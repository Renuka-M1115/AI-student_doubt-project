import React, { useEffect, useState } from "react";
import axios from "axios";
import ChatBox from "./ChatBox";

function TeacherDashboard() {
  const [doubts, setDoubts] = useState([]);
  const [answer, setAnswer] = useState({});
  const [filter, setFilter] = useState("all");
  const [showChat, setShowChat] = useState(false);

  const token = localStorage.getItem("token");

  const fetchDoubts = async () => {
    const res = await axios.get("http://127.0.0.1:8000/doubts", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setDoubts(res.data);
  };

  useEffect(() => {
    fetchDoubts();
  }, []);

  const resolveDoubt = async (id) => {
    await axios.post(
      "http://127.0.0.1:8000/resolve_doubt",
      { doubt_id: id, answer: answer[id] },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchDoubts();
    toast("Resolved successfully ✅");
  };

  const toast = (msg) => {
    const t = document.createElement("div");
    t.innerText = msg;
    t.style = `
      position: fixed; top: 20px; right: 20px;
      background: #111827; color: white;
      padding: 12px 18px; border-radius: 10px;
      z-index: 9999;
    `;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
  };

  const filtered = doubts.filter((d) => {
    if (filter === "pending") return !d.is_resolved;
    if (filter === "resolved") return d.is_resolved;
    return true;
  });

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h2>👨‍🏫 Teacher Dashboard</h2>
          <p>Manage & resolve student doubts</p>
        </div>

        <button style={styles.chatBtn} onClick={() => setShowChat(true)}>
          💬 Chat
        </button>
      </div>

      {/* FILTER */}
      <div style={styles.filters}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("resolved")}>Resolved</button>
      </div>

      {/* LIST */}
      {filtered.map((d) => (
        <div key={d.id} style={styles.card}>
          <p><b>Q:</b> {d.question}</p>

          <input
            style={styles.input}
            placeholder="Write answer..."
            onChange={(e) =>
              setAnswer({ ...answer, [d.id]: e.target.value })
            }
          />

          <button style={styles.primaryBtn} onClick={() => resolveDoubt(d.id)}>
            Resolve
          </button>
        </div>
      ))}

      {/* CHAT POPUP */}
      {showChat && (
        <div style={styles.modal}>
          <div style={styles.modalBox}>
            <button style={styles.closeBtn} onClick={() => setShowChat(false)}>✖</button>
            <ChatBox />
          </div>
        </div>
      )}

    </div>
  );
}

const styles = {
  page: { padding: 20, background: "#f1f5f9", minHeight: "100vh" },

  header: {
    display: "flex",
    justifyContent: "space-between",
    background: "linear-gradient(90deg,#111827,#374151)",
    color: "white",
    padding: 20,
    borderRadius: 12
  },

  card: {
    background: "white",
    padding: 15,
    marginTop: 10,
    borderRadius: 10
  },

  input: {
    width: "100%",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    border: "1px solid #ddd"
  },

  primaryBtn: {
    marginTop: 10,
    background: "#10b981",
    color: "white",
    padding: 10,
    border: "none",
    borderRadius: 8
  },

  chatBtn: {
    background: "white",
    color: "#111827",
    border: "none",
    padding: "10px 15px",
    borderRadius: 8
  },

  filters: {
    margin: 10,
    display: "flex",
    gap: 10
  },

  modal: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  modalBox: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    width: 400
  },

  closeBtn: {
    float: "right",
    border: "none",
    background: "red",
    color: "white",
    padding: "5px 10px",
    borderRadius: 5
  }
};

export default TeacherDashboard;