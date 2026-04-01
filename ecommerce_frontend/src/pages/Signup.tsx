import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    // ✅ Basic validation
    if (!userName || !password) {
      alert("Please fill all fields ❌");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:8082/users/create", {
        userName,
        password,
        role,
      });

      alert("✅ Account created successfully!");

      // ✅ Redirect to login
      navigate("/login");

    } catch (err: any) {
      console.error(err);

      // ✅ Better error handling
      if (err.response?.data) {
        alert(err.response.data);
      } else {
        alert("❌ Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-6 text-center">📝 Signup</h2>

      {/* Username */}
      <input
        type="text"
        placeholder="Username"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      {/* Password */}
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      {/* Role */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full border p-2 mb-4 rounded"
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
      </select>

      {/* Button */}
      <button
        onClick={handleSignup}
        disabled={loading}
        className={`w-full py-2 rounded text-white ${
          loading
            ? "bg-gray-400"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {loading ? "Creating..." : "Create Account"}
      </button>

      {/* Login Redirect */}
      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Signup;