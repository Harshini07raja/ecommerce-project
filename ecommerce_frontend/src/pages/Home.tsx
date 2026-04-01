import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold mb-4">Welcome to MyStore 🛒</h1>
      <p className="text-gray-500 mb-6">
        Your one-stop shop for everything
      </p>

      <button
        onClick={() => navigate("/products")}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Shop Now
      </button>
    </div>
  );
};

export default Home;