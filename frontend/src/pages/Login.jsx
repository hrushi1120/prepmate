import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API, saveAuth } from "../auth";
import "../App.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
      } else {
        saveAuth(data.token, data.user);
        navigate("/");
      }
    } catch {
      setError("Could not reach the server. Is the backend running?");
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>PrepMate</h1>
        <p>Log in to practice interviews</p>
      </header>

      <form className="card auth-form" onSubmit={handleSubmit}>
        <p className="label">Email</p>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <p className="label">Password</p>
        <input
          type="password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </button>
        {error && <p className="error">{error}</p>}
        <p className="switch">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;