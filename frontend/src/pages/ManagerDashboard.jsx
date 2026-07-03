import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function ManagerDashboard() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetchPendingLeaves();
  }, []);

  const fetchPendingLeaves = async () => {
    try {
      const res = await api.get("/api/leaves/pending");
      setLeaves(res.data);
    } catch (err) {
      console.error("Error fetching leaves", err);
    }
  };

  const approveLeave = async (id) => {
    await api.put(`/api/leaves/${id}/approve`);
    fetchPendingLeaves();
  };

  const rejectLeave = async (id) => {
    const comment = prompt("Enter rejection reason:");
    await api.put(`/api/leaves/${id}/reject`, {
      managerComment: comment,
    });
    fetchPendingLeaves();
  };

  return (
    <div className="mgr-bg">

      {/* HEADER */}
      <div className="header">
        <h2>Manager Dashboard</h2>
        <p>Approve or reject employee leave requests</p>
      </div>

      {/* TABLE CARD */}
      <div className="card">

        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Type</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.employee?.name}</td>
                <td>{leave.leaveType}</td>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td className="reason">{leave.reason}</td>

                <td>
                  <span className="badge PENDING">PENDING</span>
                </td>

                <td className="actions">
                  <button
                    className="approve"
                    onClick={() => approveLeave(leave.id)}
                  >
                    Approve
                  </button>

                  <button
                    className="reject"
                    onClick={() => rejectLeave(leave.id)}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {/* STYLE */}
      <style>{`
        .mgr-bg{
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

        .card{
          background:#1e293b;
          padding:20px;
          border-radius:14px;
          box-shadow:0 10px 30px rgba(0,0,0,0.3);
          overflow-x:auto;
        }

        table{
          width:100%;
          border-collapse:collapse;
          min-width:900px;
        }

        th, td{
          padding:12px;
          text-align:center;
          border-bottom:1px solid #334155;
          font-size:14px;
        }

        th{
          background:#0f172a;
          color:#cbd5e1;
        }

        tr:hover{
          background:#334155;
          transition:0.3s;
        }

        .reason{
          max-width:200px;
          white-space:nowrap;
          overflow:hidden;
          text-overflow:ellipsis;
        }

        .badge{
          padding:6px 10px;
          border-radius:20px;
          font-size:12px;
          font-weight:bold;
        }

        .PENDING{
          background:#f59e0b;
          color:white;
        }

        .actions{
          display:flex;
          gap:8px;
          justify-content:center;
        }

        button{
          padding:6px 10px;
          border:none;
          border-radius:6px;
          cursor:pointer;
          font-weight:600;
          transition:0.3s;
        }

        .approve{
          background:#16a34a;
          color:white;
        }

        .approve:hover{
          background:#15803d;
          transform:scale(1.05);
        }

        .reject{
          background:#ef4444;
          color:white;
        }

        .reject:hover{
          background:#dc2626;
          transform:scale(1.05);
        }
      `}</style>

    </div>
  );
}

export default ManagerDashboard;