import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

interface Product {
  id: string;
  productName: string;
  stock: number;
}

// ✅ JWT parser
const parseJwt = (token: string | null) => {
  try {
    if (!token) return null;

    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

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

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const token = localStorage.getItem("token");
  const payload = parseJwt(token);
  const userId = payload?.userId;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8081/products/view");
      setProducts(res.data);
    } catch {
      alert("Failed to load products ❌");
    }
  };

  const addToCart = async (productId: string) => {
    if (!token || !userId) {
      alert("Please login ❌");
      return;
    }

    try {
      await axios.post(
        `http://localhost:8084/cart/add?userId=${userId}&productId=${productId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Added to cart ✅");
    } catch (err) {
      console.error(err);
      alert("Failed to add ❌");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">🛍 Products</h2>

        {!token && (
          <p className="text-red-500 mb-4">
            Please login to use cart ❌
          </p>
        )}

        <div className="space-y-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white shadow rounded p-4 flex justify-between"
            >
              <div>
                <h3 className="font-semibold">{p.productName}</h3>
                <p className="text-gray-500">Stock: {p.stock}</p>
              </div>

              <button
                onClick={() => addToCart(p.id)}
                disabled={!token}
                className={`px-3 py-1 rounded ${
                  token
                    ? "bg-green-500 text-white"
                    : "bg-gray-300 cursor-not-allowed"
                }`}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;