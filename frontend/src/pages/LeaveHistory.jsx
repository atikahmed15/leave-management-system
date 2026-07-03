import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function LeaveHistory() {
  const [leaves, setLeaves] = useState([]);

  const employeeId = localStorage.getItem("employeeId");

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await api.get(
        `/api/leaves/employee/${employeeId}`
      );
      setLeaves(res.data);
    } catch (err) {
      console.error("Error fetching leave history", err);
    }
  };

  return (
    <div className="history-bg">

      {/* HEADER */}
      <div className="header">
        <h2>My Leave History</h2>
        <p>Track all your leave requests</p>
      </div>

      {/* TABLE CARD */}
      <div className="table-card">

        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Manager Comment</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.leaveType}</td>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td>{leave.reason}</td>

                <td>
                  <span className={`badge ${leave.status}`}>
                    {leave.status}
                  </span>
                </td>

                <td>{leave.managerComment || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {/* STYLE */}
      <style>{`
        .history-bg{
          min-height:100vh;
          background:#0f172a;
          padding:30px;
          color:white;
          font-family: Arial;
        }

        .header{
          margin-bottom:20px;
        }

        .header h2{
          margin:0;
          font-size:26px;
        }

        .header p{
          margin:5px 0 0;
          color:#94a3b8;
          font-size:13px;
        }

        .table-card{
          background:#1e293b;
          padding:20px;
          border-radius:14px;
          box-shadow:0 10px 30px rgba(0,0,0,0.3);
          overflow-x:auto;
        }

        table{
          width:100%;
          border-collapse:collapse;
          min-width:700px;
        }

        th, td{
          padding:12px;
          text-align:center;
          border-bottom:1px solid #334155;
        }

        th{
          background:#0f172a;
          color:#cbd5e1;
          font-size:13px;
        }

        tr:hover{
          background:#334155;
          transition:0.3s;
        }

        td{
          font-size:14px;
        }

        .badge{
          padding:6px 10px;
          border-radius:20px;
          font-size:12px;
          font-weight:bold;
          display:inline-block;
        }

        .APPROVED{
          background:#16a34a;
          color:white;
        }

        .REJECTED{
          background:#ef4444;
          color:white;
        }

        .PENDING{
          background:#f59e0b;
          color:white;
        }
      `}</style>

    </div>
  );
}

export default LeaveHistory;