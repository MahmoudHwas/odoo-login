import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      // Step 1: authenticate بالأدمن
      const authRes = await fetch("/web/session/authenticate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "call",
          params: {
            db: "portal",
            login: "admin",
            password: "Admin@54321",
          },
        }),
      });

      const authData = await authRes.json();
      if (!authData.result?.uid) {
        toast.error("Server error");
        return;
      }

      // Step 2: ابحث عن الموظف بالـ work_email
      const searchRes = await fetch("/web/dataset/call_kw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "call",
          params: {
            model: "hr.employee",
            method: "search_read",
            args: [[["work_email", "=", email]]],
            kwargs: {
              fields: ["id", "name", "work_email", "employee_password"],
              limit: 1,
            },
          },
        }),
      });

      const searchData = await searchRes.json();
      const employee = searchData.result?.[0];

      if (!employee) {
        toast.error("Employee not found");
        return;
      }

      // Step 3: تحقق من الباسورد
      if (employee.employee_password !== password) {
        toast.error("Wrong password");
        return;
      }

      localStorage.setItem("employee_id", employee.id);
      toast.success("Login Success");
      navigate(`/employee/${employee.id}`);

    } catch (err) {
      console.log(err);
      toast.error("Connection error");
    }
  };

  return (
    <div style={{
      width: 320,
      margin: "120px auto",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      textAlign: "center",
    }}>
      <h2>Employee Login</h2>
      <input
        type="text"
        placeholder="Work Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: 10 }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: 10 }}
      />
      <button
        onClick={login}
        style={{ padding: 10, cursor: "pointer", background: "black", color: "white" }}
      >
        Login
      </button>
    </div>
  );
}