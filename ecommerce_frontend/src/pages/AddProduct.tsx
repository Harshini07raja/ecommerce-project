import { useState } from "react";
import axios from "axios";
import Navbar  from "../components/Navbar";
const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [stock, setStock] = useState<number>(0);

  const token = localStorage.getItem("token");

  const handleAddProduct = async () => {
    try {
      if (!productName) {
        alert("Product name required ❌");
        return;
      }

      if (stock < 0) {
        alert("Stock cannot be negative ❌");
        return;
      }

      await axios.post(
        "http://localhost:8081/products/add",
        {
          productName,
          stock,
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      alert("Product added successfully ✅");

      setProductName("");
      setStock(0);

    } catch (err) {
      console.error(err);
      alert("Failed to add product ❌");
    }
  };

  return (
    <>
     <Navbar />
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
     
      <h2 className="text-2xl font-bold mb-4"> Add Product</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(Number(e.target.value))}
        className="w-full border p-2 mb-3 rounded"
      />

      <button
        onClick={handleAddProduct}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        Add Product
      </button>
    </div>
    </>
  );
};

export default AddProduct;