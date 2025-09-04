import React, { useEffect, useState } from "react";

const Hod = () => {
  const [passes, setPasses] = useState([]);

  useEffect(() => {
    const storedPasses = JSON.parse(localStorage.getItem("gatePasses") || "[]");
    setPasses(storedPasses);
  }, []);

  const updateStatus = async (index, status) => {
    const updatedPasses = [...passes];
    updatedPasses[index]["Status"] = status;
    localStorage.setItem("gatePasses", JSON.stringify(updatedPasses));
    setPasses(updatedPasses);

    // Prepare form data for FormSubmit
    const student = updatedPasses[index];
    const formData = new FormData();
    formData.append("Student Name", student["studentName"] || student["Student Name"]);
    formData.append("Student Email", student["studentEmail"] || student["Student Email"]);
    formData.append("Purpose", student["purpose"] || student["Purpose"]);
    formData.append("Date", student["date"] || student["Date"]);
    formData.append("Time", student["time"] || student["Time"]);
    formData.append("Status", status === "✅ Approved" ? "APPROVED" : "REJECTED");

    try {
      await fetch("https://formsubmit.co/ajax/pankajpatel221175@acropolis.in", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      alert(`✅ Status updated to: ${status}`);
      window.location.reload(); // refresh to see changes
    } catch (error) {
      alert("❌ Failed to send email.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen text-white p-10 space-y-12 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      <h1 className="text-4xl font-bold text-center">📋 Student Requests</h1>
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
                  <td className="p-2 font-semibold">
                    {entry["Status"] || "⏳ Pending"}
                  </td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => updateStatus(index, "✅ Approved")}
                      className="px-3 py-1 rounded bg-green-500 hover:bg-green-600 text-white"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => updateStatus(index, "❌ Rejected")}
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
