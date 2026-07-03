import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/employees/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("employeeId", response.data.employeeId);
      localStorage.setItem("name", response.data.name);
      localStorage.setItem("role", response.data.role);

      if (response.data.role === "MANAGER") {
        navigate("/manager/dashboard");
      } else {
        navigate("/employee/dashboard");
      }
    } catch (error) {
      alert("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-bg">
      <div className="floating-shape one"></div>
      <div className="floating-shape two"></div>

      <div className="login-card">
        <h2 className="title">Welcome Back 👋</h2>
        <p className="subtitle">Login to your Leave Management System</p>

        <form onSubmit={handleSubmit}>
          <input
            className="input"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn" type="submit">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>

      {/* INTERNAL STYLES */}
      <style>{`
        .login-bg {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(120deg, #0f172a, #1e293b);
          overflow: hidden;
          position: relative;
        }

        .login-card {
          width: 380px;
          padding: 35px;
          background: rgba(255,255,255,0.95);
          border-radius: 16px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
          text-align: center;

          animation: fadeIn 0.8s ease;
          backdrop-filter: blur(10px);
        }

        .title {
          margin-bottom: 5px;
          color: #0f172a;
          font-size: 24px;
        }

        .subtitle {
          font-size: 13px;
          color: #64748b;
          margin-bottom: 20px;
        }

        .input {
          width: 100%;
          padding: 12px;
          margin: 10px 0;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          outline: none;
          transition: 0.3s;
        }

        .input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 10px rgba(37,99,235,0.3);
          transform: scale(1.02);
        }

        .btn {
          width: 100%;
          padding: 12px;
          margin-top: 15px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(37,99,235,0.3);
        }

        .floating-shape {
          position: absolute;
          border-radius: 50%;
          opacity: 0.2;
          animation: float 6s infinite ease-in-out;
        }

        .one {
          width: 200px;
          height: 200px;
          background: #3b82f6;
          top: -50px;
          left: -50px;
        }

        .two {
          width: 250px;
          height: 250px;
          background: #60a5fa;
          bottom: -80px;
          right: -80px;
          animation-delay: 2s;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
          100% { transform: translateY(0px); }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default Login;