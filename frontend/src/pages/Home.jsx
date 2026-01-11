import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"; // useNavigate added
import axios from "axios";
import Navabar from "../components/Navabar";
import Footer from "../components/Footer";
import Card from "../components/Card";

function Home() {
  const navigate = useNavigate(); // initialize navigation
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(""); // New state for category
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          `/api/v1/buyer/allitems${selectedCategory ? `?category=${selectedCategory}` : ""}`
        );

        if (response.data.products && Array.isArray(response.data.products)) {
          setProducts(response.data.products);
        } else {
          setError("Unexpected response format.");
          console.error("Unexpected response structure:", response.data);
        }
      } catch (err) {
        setError("Failed to load products.");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]); // Re-fetch when category changes

  // Filter products
  const filteredProducts = products.filter(
    (product) =>
      product.name && product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Navigate to buyer's orders
  const handleMyOrders = () => {
    navigate("/myorders"); // this route will show buyer's orders
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#DDE5D7] font-sans">
      {/* Navbar */}
      <Navabar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center pt-16 pb-16 px-6">
        <div className="flex flex-col items-center py-20 px-4 bg-[#F5F7F2] p-10 md:p-16 rounded-3xl shadow-2xl max-w-[1200px] w-full border border-white relative overflow-hidden">
          {/* Search Bar */}
          <div className="mb-12 w-full max-w-lg relative flex space-x-4">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-4 rounded-xl bg-white text-[#3E4A3D] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8FA189] shadow-lg transition-all duration-300 border border-[#8FA189]/30"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-5 py-4 rounded-xl bg-white text-[#3E4A3D] focus:outline-none focus:ring-2 focus:ring-[#8FA189] shadow-lg transition-all duration-300 border border-[#8FA189]/30"
            >
              <option value="">All Categories</option>
              <option value="Seeds">Seeds</option>
              <option value="Fertilizers">Fertilizers</option>
            </select>
          </div>

          {/* Loading & Error */}
          {loading && <div className="text-[#3E4A3D] text-lg">Loading products...</div>}
          {error && <div className="text-red-500 text-lg">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {error}
            </h2>
            </div>}

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-7xl">
            {products.length > 0 ? (
              filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <Link
                    to={`/productdetails/${product._id}`}
                    key={product._id}
                    className="transform hover:scale-105 transition-transform duration-300"
                  >
                    <Card
                      title={product.name}
                      description={product.description}
                      price={product.price}
                      image={`http://localhost:4000/${product.image.replace(/\\\\/g, "/")}`}
                      className="hover:shadow-xl bg-white border border-[#8FA189]/10 rounded-lg"
                    />
                  </Link>
                ))
              ) : (
                <div className="text-gray-500 text-center col-span-full text-xl">
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    No results found.
                  </h2>
                </div>
              )
            ) : (
              !loading && (
                <div className="text-gray-500 text-center col-span-full text-xl">
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    No products available.
                  </h2>
                </div>
              )
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;