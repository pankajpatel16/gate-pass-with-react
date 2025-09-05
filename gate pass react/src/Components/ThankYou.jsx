import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";

const ThankYou = () => {
  const [student, setStudent] = useState(null);
  const [allRequests, setAllRequests] = useState([]);

  useEffect(() => {
    const selected = JSON.parse(
      localStorage.getItem("selectedStudent") || "{}"
    );
    const all = JSON.parse(localStorage.getItem("gatePasses") || "[]");
    setStudent(selected);
    setAllRequests(all);
  }, []);

  return (
    <div className="text-white p-10 min-h-screen space-y-12 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Gate Pass Submitted</h1>
        <p className="text-lg text-blue-200 mt-2">
          Your request has been recorded.
        </p>
      </div>

      {/* Student Summary */}
      <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-6 max-w-3xl mx-auto shadow-2xl">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Your Request Summary
        </h2>
        <div className="space-y-2 text-lg">
          {!student?.studentName && !student?.["Student Name"] ? (
            <p className="text-red-400">No request found.</p>
          ) : (
            <>
              <p>
                <strong>Name:</strong>{" "}
                <span
                  className="text-cyan-300 underline cursor-pointer"
                  onClick={() => window.open("/profile", "_blank")}
                >
                  {student.studentName || student["Student Name"]}
                </span>
              </p>
              <p>
                <strong>Enrollment:</strong>{" "}
                {student.enrollmentNumber || student["Enrollment Number"]}
              </p>
              <p>
                <strong>Mobile:</strong>{" "}
                {student.mobileNumber || student["Mobile Number"]}
              </p>
              <p>
                <strong>Email:</strong>{" "}
                {student.studentEmail || student["Student Email"]}
              </p>
              <p>
                <strong>Parent Mobile:</strong>{" "}
                {student.parentMobileNumber || student["Parent Mobile Number"]}
              </p>
              <p>
                <strong>Purpose:</strong>{" "}
                {student.purpose || student["Purpose"]}
              </p>
              <p>
                <strong>Date:</strong> {student.date || student["Date"]}
              </p>
              <p>
                <strong>Time:</strong> {student.time || student["Time"]}
              </p>
            </>
          )}
        </div>
        <Link to="/">
          <button className=" mt-4 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50">
            go to login
          </button>
        </Link>
      </div>

      {/* All Requests Table */}
      <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-6 max-w-6xl mx-auto shadow-2xl">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          All Submitted Requests
        </h2>
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full text-sm text-white border-collapse">
            <thead className="bg-blue-800 text-blue-100">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Enrollment</th>
                <th className="p-3">Mobile</th>
                <th className="p-3">Email</th>
                <th className="p-3">Purpose</th>
                <th className="p-3">Date</th>
                <th className="p-3">Time</th>
              </tr>
            </thead>
            <tbody className="bg-white/10 text-center">
              {allRequests.length === 0 ? (
                <tr>
                  <td className="p-2 text-red-300" colSpan="7">
                    No previous requests found.
                  </td>
                </tr>
              ) : (
                allRequests.map((entry, idx) => (
                  <tr key={idx}>
                    <td className="p-2">
                      {entry.studentName || entry["Student Name"]}
                    </td>
                    <td className="p-2">
                      {entry.enrollmentNumber || entry["Enrollment Number"]}
                    </td>
                    <td className="p-2">
                      {entry.mobileNumber || entry["Mobile Number"]}
                    </td>
                    <td className="p-2">
                      {entry.studentEmail || entry["Student Email"]}
                    </td>
                    <td className="p-2">{entry.purpose || entry["Purpose"]}</td>
                    <td className="p-2">{entry.date || entry["Date"]}</td>
                    <td className="p-2">{entry.time || entry["Time"]}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
