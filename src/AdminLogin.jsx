import { useState } from "react";
import axios from "axios";
import "./App.css";
function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login Failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <img
          src="/IMG_20230328_130945.jpg"
          alt="Om Sonone"
          className="login-img"
        />

        <h1>Om Sonone Portfolio</h1>
        <p>Admin Login Panel</p>

        <form onSubmit={login}>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
        </form>

      </div>
    </div>
  );
}

export default AdminLogin;