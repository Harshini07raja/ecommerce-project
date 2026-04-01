import { Link, useNavigate } from "react-router-dom";

// ✅ SAFE JWT PARSER
const parseJwt = (token: string | null) => {
  try {
    if (!token) return null;

    const base64 = token.split(".")[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) =>
          "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)
        )
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const payload = parseJwt(token);

  const role = payload?.role;
  const userName = payload?.sub || "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="bg-gray-800 text-white px-6 py-3 flex justify-between">

      {/* LEFT SIDE */}
      <div className="flex gap-4">
        <Link to="/products">Products</Link>

        {/* ✅ SHOW CART ONLY FOR USER */}
        {(role === "USER" || role === "ROLE_USER") && (
          <Link to="/cart">Cart</Link>
        )}

        {/* ✅ ADMIN ONLY */}
        {(role === "ADMIN" || role === "ROLE_ADMIN") && (
          <>
            <Link to="/add-product">Add Product</Link>
            
          </>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="flex gap-4 items-center">
        {token ? (
          <>
            <span>👤 {userName} ({role})</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>

    </div>
  );
};

export default Navbar;