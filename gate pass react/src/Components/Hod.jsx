import React, { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

const Hod = () => {
  const [passes, setPasses] = useState([]);

  // Function to load passes from localStorage
  const loadPasses = () => {
    const storedPasses = JSON.parse(localStorage.getItem("gatePasses") || "[]");
    setPasses(storedPasses);
  };

  useEffect(() => {
    loadPasses();
  }, []);

  const updateStatus = async (index, status) => {
    const updatedPasses = [...passes];
    updatedPasses[index]["Status"] = status;

    // Remove the processed request from list
    const remainingPasses = updatedPasses.filter((_, i) => i !== index);
    localStorage.setItem("gatePasses", JSON.stringify(remainingPasses));
    setPasses(remainingPasses);

    // Prepare form data for FormSubmit
    const student = updatedPasses[index];
    const formData = new FormData();
    formData.append("Student Name", student["studentName"] || student["Student Name"]);
    formData.append("Student Email", student["studentEmail"] || student["Student Email"]);
    formData.append("Purpose", student["purpose"] || student["Purpose"]);
    formData.append("Date", student["date"] || student["Date"]);
    formData.append("Time", student["time"] || student["Time"]);
    formData.append("Status", status === "Approved" ? "APPROVED" : "REJECTED");

    try {
      await fetch("https://formsubmit.co/ajax/pankajpatel221175@acropolis.in", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      alert(`Request ${status}`);
    } catch (error) {
      alert("Failed to send email.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen text-white p-10 space-y-12 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      <h1 className="text-4xl font-bold text-center">Student Requests</h1>

      {/* Refresh Button */}
      <div className="text-center">
        <button
          onClick={loadPasses}
          className=" bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50"
        >
       <RefreshCw className="w-5 h-5 animate-spin-slow" />
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-blue-800 text-blue-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Enrollment</th>
              <th className="p-3">Email</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">Purpose</th>
              <th className="p-3">Date</th>
              <th className="p-3">Time</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white/10 text-center">
            {passes.length === 0 ? (
              <tr>
                <td className="p-3 text-red-300" colSpan="9">
                  No requests available.
                </td>
              </tr>
            ) : (
              passes.map((entry, index) => (
                <tr key={index}>
                  <td className="p-2">{entry["studentName"] || entry["Student Name"]}</td>
                  <td className="p-2">{entry["enrollmentNumber"] || entry["Enrollment Number"]}</td>
                  <td className="p-2">{entry["studentEmail"] || entry["Student Email"]}</td>
                  <td className="p-2">{entry["mobileNumber"] || entry["Mobile Number"]}</td>
                  <td className="p-2">{entry["purpose"] || entry["Purpose"]}</td>
                  <td className="p-2">{entry["date"] || entry["Date"]}</td>
                  <td className="p-2">{entry["time"] || entry["Time"]}</td>
                  <td
                    className={`p-2 font-semibold ${
                      entry["Status"] === "Approved"
                        ? "text-green-400"
                        : entry["Status"] === "Rejected"
                        ? "text-red-400"
                        : "text-yellow-300"
                    }`}
                  >
                    {entry["Status"] || "Pending"}
                  </td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => updateStatus(index, "Approved")}
                      className="px-3 py-1 rounded bg-green-500 hover:bg-green-600 text-white"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => updateStatus(index, "Rejected")}
                      className="px-3 py-1 rounded bg-red-500 hover:bg-red-600 text-white"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Hod;
