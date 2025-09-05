import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const GatePass = () => { 
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: "",
    enrollmentNumber: "",
    mobileNumber: "",
    studentEmail: "",
    parentMobileNumber: "",
    purpose: "",
    date: "",
    time: "",
  });

  // 🔹 new states for error/success messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const now = new Date();
    setFormData((prev) => ({
      ...prev,
      date: now.toISOString().split("T")[0],
      time: now.toTimeString().split(" ")[0].substring(0, 5),
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const today = new Date().toISOString().split("T")[0];
    const allPasses = JSON.parse(localStorage.getItem("gatePasses") || "[]");

    // 🔹 check if this enrollmentNumber already submitted today
    const alreadySubmitted = allPasses.some(
      (p) => p.enrollmentNumber === formData.enrollmentNumber && p.date === today
    );

    if (alreadySubmitted) {
      setError("You cannot submit more than one gate pass request per day.");
      setSuccess("");
      return;
    }

    // save to localStorage
    allPasses.push(formData);
    localStorage.setItem("gatePasses", JSON.stringify(allPasses));
    localStorage.setItem("selectedStudent", JSON.stringify(formData));

    setError("");
    setSuccess("Form submitted successfully!");

    // Send email via FormSubmit
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));

    try {
      await fetch("https://formsubmit.co/ajax/pankajpatel221175@acropolis.in", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      navigate("/thank");
    } catch (err) {
      alert("Failed to send email.");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white p-6">
      <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-10 max-w-6xl w-full shadow-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold">Acropolis Institute</h1>
          <p className="text-xl mt-2 text-blue-200 font-medium">
            Next-Gen Student Gate Pass System
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="text"
            name="enrollmentNumber"
            placeholder="Enrollment Number"
            value={formData.enrollmentNumber}
            onChange={handleChange}
            required
          />
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="number"
            name="mobileNumber"
            placeholder="Mobile Number"
            value={formData.mobileNumber}
            onChange={handleChange}
            required
          />
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="email"
            name="studentEmail"
            placeholder="Student Email ID"
            value={formData.studentEmail}
            onChange={handleChange}
            required
          />
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="number"
            name="parentMobileNumber"
            placeholder="Parent's Mobile Number"
            value={formData.parentMobileNumber}
            onChange={handleChange}
            required
          />
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="text"
            name="purpose"
            placeholder="Purpose of Leaving"
            value={formData.purpose}
            onChange={handleChange}
            required
          />
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="date"
            name="date"
            value={formData.date}
            readOnly
            required
          />
          <input
            className="bg-white/10 p-4 rounded-xl border border-white/20 placeholder-white w-full"
            type="time"
            name="time"
            value={formData.time}
            readOnly
            required
          />

          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50"
            >
              Request Gate Pass
            </button>
          </div>
        </form>

        {/* 🔹 messages */}
        {error && <p className="text-white p-auto text-xl boarder-2 bg-red-400 mt-4">{error}</p>}
        {success && <p className="text-white text-xl  boarder-2 bg-greem-400 mt-4">{success}</p>}
      </div>
    </div>
  );
};
export default GatePass;
