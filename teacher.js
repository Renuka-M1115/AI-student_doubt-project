import React, { useEffect, useState } from "react";
import axios from "axios";

function TeacherDashboard() {
  const [doubts, setDoubts] = useState([]);
  const [answers, setAnswers] = useState({});

  const fetchPending = async () => {
    const res = await axios.get("http://127.0.0.1:8000/pending_doubts");
    setDoubts(res.data);
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const submitAnswer = async (id) => {
    await axios.post("http://127.0.0.1:8000/answer_doubt", {
      doubt_id: id,
      answer: answers[id],
    });

    fetchPending();
  };

  return (
    <div>
      <h2>👩‍🏫 Teacher Dashboard</h2>

      {doubts.map((d) => (
        <div key={d.id}>
          <p><b>Q:</b> {d.question}</p>

          <input
            placeholder="Write answer"
            onChange={(e) =>
              setAnswers({ ...answers, [d.id]: e.target.value })
            }
          />

          <button onClick={() => submitAnswer(d.id)}>Submit Answer</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default TeacherDashboard;