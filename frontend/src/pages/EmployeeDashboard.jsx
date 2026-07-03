import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const navigate = useNavigate();

  const employeeId = localStorage.getItem("employeeId");
  const name = localStorage.getItem("name");

  useEffect(() => {
    if (!employeeId) {
      alert("Session expired. Please login again.");
      navigate("/");
      return;
    }

    fetchDashboard();
  }, [employeeId, navigate]);

  const fetchDashboard = async () => {
    try {
      console.log("Dashboard API for:", employeeId);

      const response = await api.get(
        `/employees/dashboard/${employeeId}`
      );

      console.log("Dashboard response:", response.data);

      setDashboard(response.data || {});
    } catch (error) {
      console.error("Dashboard error:", error);
      alert("Failed to load dashboard");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="emp-bg">
      {/* HEADER */}
      <div className="header">
        <h2>Employee Dashboard</h2>
        <p>Welcome, {name || "User"} 👋</p>

        <div className="actions">
          <button className="btn primary" onClick={() => navigate("/apply-leave")}>
            Apply Leave
          </button>

          <button className="btn secondary" onClick={() => navigate("/leave-history")}>
            Leave History
          </button>

          <button className="btn danger" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid">
        <div className="card blue">
          <h3>Total Leaves</h3>
<h1>{dashboard?.totalLeaves ?? 0}</h1>        </div>

        <div className="card green">
          <h3>Approved</h3>
          <h1>{dashboard?.approvedLeaves ?? 0}</h1>
        </div>

        <div className="card orange">
          <h3>Pending</h3>
          <h1>{dashboard?.pendingLeaves ?? 0}</h1>
        </div>

        <div className="card red">
          <h3>Rejected</h3>
          <h1>{dashboard?.rejectedLeaves ?? 0}</h1>
        </div>
      </div>

      {/* STYLE */}
      <style>{`
        .emp-bg{
          min-height:100vh;
          background:#0f172a;
          padding:30px;
          color:white;
          font-family: Arial;
        }

        .header{
          background:#1e293b;
          padding:20px;
          border-radius:12px;
          margin-bottom:20px;
          box-shadow:0 10px 25px rgba(0,0,0,0.3);
        }

        .actions{
          margin-top:15px;
          display:flex;
          gap:10px;
          flex-wrap:wrap;
        }

        .btn{
          padding:10px 14px;
          border:none;
          border-radius:8px;
          cursor:pointer;
          font-weight:600;
          transition:0.3s;
        }

        .primary{ background:#2563eb; color:white; }
        .secondary{ background:#475569; color:white; }
        .danger{ background:#ef4444; color:white; }

        .btn:hover{
          transform:translateY(-2px);
          opacity:0.9;
        }

        .grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
          gap:15px;
        }

        .card{
          padding:20px;
          border-radius:12px;
          text-align:center;
          box-shadow:0 10px 20px rgba(0,0,0,0.2);
          transition:0.3s;
        }

        .card:hover{
          transform:scale(1.03);
        }

        .blue{ background:#2563eb; }
        .green{ background:#16a34a; }
        .orange{ background:#f59e0b; }
        .red{ background:#ef4444; }

        h1{
          margin:10px 0 0;
          font-size:32px;
        }
      `}</style>
    </div>
  );
}

export default EmployeeDashboard;