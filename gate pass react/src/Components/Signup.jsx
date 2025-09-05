import React, { useState } from "react";
import { Link, useNavigate } from "react-router";

const Signup = () => {
  const [fullName, setFullName] = useState();
  const [enrollment, setEnrollment] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const student = { name: fullName, enrollment, email, password };

    let students = JSON.parse(localStorage.getItem("students") || "[]");
    const exists = students.some(
      (s) => s.enrollment === student.enrollment || s.email === student.email
    );

    if (exists) {
      alert("Student already registered.");
    } else {
      students.push(student);
      localStorage.setItem("students", JSON.stringify(students));
      alert("Registered successfully! Now login.");
      navigate("/");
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
        <h2 className="text-3xl font-bold text-center glow-text">
          Create Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder=" Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white focus:outline-none"
          />
          <input
            type="text"
            placeholder=" Enrollment / ID"
            value={enrollment}
            onChange={(e) => setEnrollment(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white focus:outline-none"
          />
          <input
            type="email"
            placeholder=" Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white focus:outline-none"
          />
          <input
            type="password"
            placeholder=" Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white focus:outline-none"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50"
          >
            Register
          </button>
        </form>
        <p className="text-center text-white text-sm mt-4">
          Already have an account?
          <Link to="/" className="text-cyan-300 hover:underline">
            Go back to login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
