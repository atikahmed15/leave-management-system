import { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

function ApplyLeave() {
  const navigate = useNavigate();

  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const employeeId = localStorage.getItem("employeeId");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post(`/api/leaves?employeeId=${employeeId}`, {
        leaveType,
        startDate,
        endDate,
        reason,
      });

      alert("Leave applied successfully");
      navigate("/employee/dashboard");
    } catch (err) {
      console.error(err);
      alert("Failed to apply leave");
    }
  };

  return (
    <>
      <div className="leave-container">
        <h2>Apply Leave</h2>

        <form className="leave-form" onSubmit={handleSubmit}>
          <input
            className="leave-input"
            placeholder="Leave Type"
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
            required
          />

          <input
            className="leave-input"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />

          <input
            className="leave-input"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />

          <textarea
            className="leave-textarea"
            placeholder="Reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />

          <button className="leave-button" type="submit">
            Apply Leave
          </button>
        </form>
      </div>

      {/* CSS INSIDE SAME FILE */}
      <style>{`
        .leave-container {
          width: 420px;
          margin: 60px auto;
          padding: 25px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          font-family: Arial, sans-serif;
        }

        .leave-container h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #333;
        }

        .leave-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .leave-input,
        .leave-textarea {
          padding: 10px 12px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
          outline: none;
          transition: 0.3s;
        }

        .leave-input:focus,
        .leave-textarea:focus {
          border-color: #4a90e2;
          box-shadow: 0 0 5px rgba(74, 144, 226, 0.3);
        }

        .leave-textarea {
          min-height: 90px;
          resize: none;
        }

        .leave-button {
          padding: 10px;
          background: #4a90e2;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 15px;
          cursor: pointer;
          transition: 0.3s;
        }

        .leave-button:hover {
          background: #357ab8;
        }
      `}</style>
    </>
  );
}

export default ApplyLeave;