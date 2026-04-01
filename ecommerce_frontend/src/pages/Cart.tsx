import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

interface CartResponse {
  productIds: string[];
}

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

const Cart = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const payload = parseJwt(token);
  const userId = payload?.userId;

  useEffect(() => {
    if (userId) fetchCart();
  }, [userId]);

  const fetchCart = async () => {
    try {
      const res = await axios.get<CartResponse>(
        `http://localhost:8084/cart/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const productPromises = res.data.productIds.map((id) =>
        axios.get(`http://localhost:8081/products/${id}`)
      );

      const responses = await Promise.all(productPromises);
      setProducts(responses.map((r) => r.data));
    } catch (err) {
      console.error(err);
      alert("Failed to load cart ❌");
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      await axios.delete(
        `http://localhost:8084/cart/remove/${userId}/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Removed ✅");
      fetchCart();
    } catch {
      alert("Failed ❌");
    }
  };

  const checkout = async () => {
    try {
      const res = await axios.post(
        `http://localhost:8083/orders/checkout/${userId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data);
      setProducts([]);
    } catch (err: any) {
      alert(err.response?.data || "Checkout failed ❌");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">🧺 Your Cart</h2>

        {products.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white shadow p-4 mb-3 flex justify-between"
              >
                <div>
                  <h3>{p.productName}</h3>
                  <p>Stock: {p.stock}</p>
                </div>

                <button
                  onClick={() => removeFromCart(p.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              onClick={checkout}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded"
            >
              Checkout
            </button>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;