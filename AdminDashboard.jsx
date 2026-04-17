import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from "recharts";

function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get("http://127.0.0.1:8000/analytics");
    setData(res.data);
  };

  if (!data) return <p>Loading...</p>;

  const chartData = [
    { name: "Users", value: data.users },
    { name: "Doubts", value: data.doubts },
  ];

  const pieData = [
    { name: "Pending", value: data.pending || 0 },
    { name: "Resolved", value: data.resolved || 0 },
  ];

  const COLORS = ["#f59e0b", "#10b981"];

  return (
    <div style={styles.page}>
      <h2>📊 Admin Dashboard</h2>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Total Users</h3>
          <h1>{data.users}</h1>
        </div>

        <div style={styles.card}>
          <h3>Total Doubts</h3>
          <h1>{data.doubts}</h1>
        </div>
      </div>

      <div style={styles.charts}>
        <BarChart width={300} height={250} data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#3b82f6" />
        </BarChart>

        <PieChart width={300} height={250}>
          <Pie
            data={pieData}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
    background: "#0f172a",
    color: "white",
    minHeight: "100vh",
  },

  grid: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "12px",
    flex: 1,
    textAlign: "center",
  },

  charts: {
    display: "flex",
    gap: "30px",
    marginTop: "30px",
  },
};

export default AdminDashboard;