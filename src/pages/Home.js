import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const [selectedCategory,] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5001/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>ShopNow</h1>
          <p>Minimalist fashion. Timeless pieces. For every season.</p>
          <Link to="/cart" className="hero-btn">
            Shop Now
          </Link>
        </div>
        <div className="hero-image">
          <img
            src="https://plus.unsplash.com/premium_photo-1661436770201-31243a668d1f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1744"
            alt="Wardrobe"
          />
        </div>
      </section>

      {/* Categories Section */}
<section className="categories">
  <h2>Shop by Category</h2>
  <div className="category-grid">
    {["Men", "Women", "New Arrivals", "Accessories"].map((cat) => (
      <Link
        key={cat}
        to={`/category/${cat}`}
        className="category-card"
        style={{ textDecoration: "none", color: "inherit" }}>
        {cat}
      </Link>
    ))}
  </div>
</section>


      {/* Product Grid */}
      <section className="products">
        <h2>
          {selectedCategory ? `${selectedCategory} Products` : "Featured Products"}
        </h2>
        <div className="product-grid">
          {products.length > 0 ? (
            products
              .filter((product) =>
                selectedCategory ? product.category === selectedCategory : true
              )
              .map((product) => (
                <div key={product.id} className="product-card">
                  <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                    <h3>{product.name}</h3>
                    <p>₹{product.price}</p>
                  </Link>
                </div>
              ))
          ) : (
            <p>Loading products...</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;