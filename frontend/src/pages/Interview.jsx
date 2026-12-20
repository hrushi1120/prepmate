import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API, getToken, getUser, clearAuth } from "../auth";
import "../App.css";

const ROLES = [
  "MERN Developer",
  "Frontend Developer",
  "Backend Developer",
  "Java Developer",
  "Python Developer",
];

function scoreClass(score) {
  if (score >= 8) return "good";
  if (score >= 5) return "ok";
  return "low";
}

function Interview() {
  const navigate = useNavigate();
  const user = getUser();

  const [role, setRole] = useState(ROLES[0]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const logout = () => {
    clearAuth();
    navigate("/login");
  };

  const post = async (path, body) => {
    const res = await fetch(`${API}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(body),
    });
    if (res.status === 401) {
      clearAuth();
      navigate("/login");
      throw new Error("Unauthorized");
    }
    return res.json();
  };

  const getQuestion = async () => {
    setLoading(true);
    setFeedback(null);
    setAnswer("");
    try {
      const data = await post("/api/question", { role });
      setQuestion(data.question || "No question received.");
    } catch {
      setQuestion("Could not reach the server. Is the backend running?");
    }
    setLoading(false);
  };

  const getFeedback = async () => {
    setLoading(true);
    try {
      const data = await post("/api/feedback", { role, question, answer });
      setFeedback(data);
    } catch {
      setFeedback({ error: "Could not get feedback." });
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>PrepMate</h1>
        <p>Your AI partner for interview practice</p>
        {user && (
          <p className="userbar">
            Hi, {user.name} ·{" "}
            <button className="linkbtn" onClick={logout}>
              Logout
            </button>
          </p>
        )}
      </header>

      <div className="card">
        <p className="label">Choose a role</p>
        <div className="row">
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <button onClick={getQuestion} disabled={loading}>
            Get Question
          </button>
        </div>
      </div>

      {question && (
        <div className="card">
          <p className="label">Question</p>
          <p className="question">{question}</p>
          <textarea
            rows={5}
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button onClick={getFeedback} disabled={loading || !answer.trim()}>
            Submit Answer
          </button>
        </div>
      )}

      {loading && <p className="thinking">Thinking...</p>}

      {feedback && !feedback.error && (
        <div className="card">
          <span className={`score ${scoreClass(feedback.score)}`}>
            {feedback.score}/10
          </span>
          <p className="fb"><b>Strength:</b> {feedback.strength}</p>
          <p className="fb"><b>Improve:</b> {feedback.improvement}</p>
          <p className="fb"><b>Better answer:</b> {feedback.better_answer}</p>
        </div>
      )}
      {feedback?.error && <p className="error">{feedback.error}</p>}
    </div>
  );
}

export default Interview;