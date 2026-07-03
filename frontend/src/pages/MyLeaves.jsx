import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { Link, useNavigate } from "react-router-dom";

function MyLeaves() {
  const [leaves, setLeaves] = useState([]);
  const navigate = useNavigate();

  const employeeId = localStorage.getItem("employeeId");

  useEffect(() => {
    if (!employeeId) {
      alert("Session expired. Please login again.");
      navigate("/");
      return;
    }

    fetchLeaves();
  }, [employeeId, navigate]);

  const fetchLeaves = async () => {
    try {
      console.log("Fetching leaves for:", employeeId);

      const response = await api.get(
        `/api/leaves/employee/${employeeId}`
      );

      console.log("Leave response:", response.data);

      setLeaves(response.data || []);
    } catch (error) {
      console.error("Leave fetch error:", error);
      alert("Failed to load leave history");
    }
  };

  return (
    <div className="leave-bg">
      {/* HEADER */}
      <div className="header">
        <h2>My Leave History</h2>

        <Link to="/employee/dashboard" className="back">
          ← Back to Dashboard
        </Link>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>From</th>
              <th>To</th>
              <th>Status</th>
              <th>Manager Comment</th>
            </tr>
          </thead>

          <tbody>
            {leaves.length > 0 ? (
              leaves.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.id}</td>
                  <td>{leave.leaveType}</td>
                  <td>{leave.startDate}</td>
                  <td>{leave.endDate}</td>

                  <td>
                    <span className={`badge ${leave.status}`}>
                      {leave.status}
                    </span>
                  </td>

                  <td>{leave.managerComment || "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No leave records found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* STYLE */}
      <style>{`
        .leave-bg{
          min-height:100vh;
          background:#0f172a;
          padding:30px;
          color:white;
          font-family: Arial;
        }

        .header{
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:20px;
        }

        .back{
          color:#93c5fd;
          text-decoration:none;
          font-weight:600;
        }

        .back:hover{
          color:white;
        }

        .table-container{
          background:#1e293b;
          padding:20px;
          border-radius:12px;
          box-shadow:0 10px 25px rgba(0,0,0,0.3);
          overflow-x:auto;
        }

        table{
          width:100%;
          border-collapse:collapse;
        }

        th, td{
          padding:12px;
          text-align:center;
          border-bottom:1px solid #334155;
        }

        th{
          background:#0f172a;
          color:#cbd5e1;
        }

        tr:hover{
          background:#334155;
          transition:0.3s;
        }

        .badge{
          padding:6px 10px;
          border-radius:20px;
          font-size:12px;
          font-weight:bold;
        }

        .APPROVED{ background:#16a34a; color:white; }
        .REJECTED{ background:#ef4444; color:white; }
        .PENDING{ background:#f59e0b; color:white; }
      `}</style>
    </div>
  );
}

export default MyLeaves;