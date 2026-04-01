import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8082/users/login",
        {
          userName,
          password,
        }
      );

      console.log("LOGIN RESPONSE:", res.data); // 🔥 VERY IMPORTANT

      let token = null;

      // ✅ CASE 1: { token: "..." }
      if (res.data.token) {
        token = res.data.token;
      }

      // ✅ CASE 2: { jwt: "..." }
      else if (res.data.jwt) {
        token = res.data.jwt;
      }

      // ✅ CASE 3: direct string
      else if (typeof res.data === "string") {
        token = res.data;
      }

      // ❌ If still no token
      if (!token) {
        alert("Token not found in response ❌");
        return;
      }

      // ✅ CLEAN TOKEN (remove "Bearer " if present)
      if (token.startsWith("Bearer ")) {
        token = token.substring(7);
      }

      // ✅ VALIDATE FORMAT (prevents atob crash)
      if (!token.includes(".")) {
        alert("Invalid token format ❌");
        console.error("BAD TOKEN:", token);
        return;
      }

      // ✅ STORE TOKEN
      localStorage.setItem("token", token);

      alert("Login successful ✅");

      navigate("/products");

    } catch (err: any) {
      console.error("LOGIN ERROR:", err);

      if (err.response?.status === 401) {
        alert("Invalid credentials ❌");
      } else {
        alert("Login failed ❌");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-6 text-center">🔐 Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        className="w-full border p-2 mb-4 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 mb-4 rounded"
      />

      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Login
      </button>

      <p className="mt-4 text-center">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-blue-500 underline">
          Signup
        </Link>
      </p>
    </div>
  );
};

export default Login;