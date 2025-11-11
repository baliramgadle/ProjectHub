import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ==== OPTION A: LOCAL VALIDATION (for testing) ====
      if (email === "2928214@tcs.com" && password === "Tcs#1234") {
        localStorage.setItem("auth", "true");
        navigate("/projects");
        return;
      }

      // ==== OPTION B: BACKEND LOGIN (Spring Boot + JWT) ====
      // const response = await axios.post("http://localhost:8080/api/auth/login", {
      //   email,
      //   password,
      // });
      // localStorage.setItem("token", response.data.token);
      // navigate("/projects");

      setError("Invalid credentials");
    } catch (err) {
      setError("Login failed. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="app-title">Project_Hub</h1>
        <p className="login-subtitle">Login to your account</p>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

      </div>
    </div>
  );
}
