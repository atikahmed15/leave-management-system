import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#1976d2",
        color: "white",
      }}
    >
      <h3>Leave Management</h3>

      <div style={{ display: "flex", gap: "15px" }}>
        {role === "EMPLOYEE" && (
          <>
            <span onClick={() => navigate("/employee/dashboard")}>
              Dashboard
            </span>

            <span onClick={() => navigate("/apply-leave")}>
              Apply Leave
            </span>

            <span onClick={() => navigate("/leave-history")}>
              My Leaves
            </span>
          </>
        )}

        {role === "MANAGER" && (
          <span onClick={() => navigate("/manager/dashboard")}>
            Dashboard
          </span>
        )}

        <span
          onClick={() => {
            localStorage.clear();
            navigate("/");
          }}
          style={{ cursor: "pointer", color: "yellow" }}
        >
          Logout
        </span>
      </div>
    </div>
  );
}

export default Navbar;