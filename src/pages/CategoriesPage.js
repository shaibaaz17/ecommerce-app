import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function CategoryPage() {
  const { categoryName } = useParams(); 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:5001/api/products")
      .then((res) => res.json())
      .then((data) => {
        // Filter products by category name
        const filtered = data.filter(
          (product) => product.category === categoryName
        );
        setProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, [categoryName]);

  return (
    <div className="category-page">
      <h2>{categoryName} Products</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products found in this category.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
              </Link>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: "40px" }}>
        <Link to="/" style={{ color: "black", textDecoration: "none" }}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default CategoryPage;