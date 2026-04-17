import { useEffect, useState } from "react";
import axios from "axios";

export default function Analytics() {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const res1 = await axios.get("/analytics/total_doubts");
      const res2 = await axios.get("/analytics/status");

      setData({
        total: res1.data.total_doubts,
        status: res2.data
      });
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Analytics Dashboard</h2>

      <p>Total Doubts: {data.total}</p>
      <p>Resolved: {data.status?.resolved}</p>
      <p>Unresolved: {data.status?.unresolved}</p>
    </div>
  );
}