import React, { useState } from "react";
import { Link, useNavigate } from "react-router";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      username === "pankajpatel221175@acropolis.in" &&
      password === "acro@123"
    ) {
      navigate("/hod");
      return;
    }

    const users = JSON.parse(localStorage.getItem("students") || "[]");
    const found = users.find(
      (u) =>
        (u.enrollment === username || u.email === username) &&
        u.password === password
    );

    if (found) {
      localStorage.setItem("currentStudent", JSON.stringify(found));
      navigate("/main");
    } else {
      alert("❌ Invalid credentials. Please check or create an account.");
    }
  };

  return (
    <div
      className="text-white flex items-center justify-center min-h-screen p-6"
      style={{
        background:
          "radial-gradient(circle at top left, #0f0c29, #302b63, #24243e)",
      }}
    >
      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-6 border border-white/20">
        <div className="text-center">
          <h2 className="text-4xl font-bold glow-text">🔐 Login</h2>
          <p className="text-blue-200 mt-1">Gate Pass Management</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="👤 Email or Enrollment"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white focus:outline-none"
          />
          <input
            type="password"
            placeholder="🔒 Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white focus:outline-none"
          />
          <button className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50" type="submit">
            Login
          </button>
        </form>
        <p className="text-center text-white text-sm mt-4">
          Don’t have an account?
          <Link to="/signup" className="text-cyan-300 hover:underline">
            Create your account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
