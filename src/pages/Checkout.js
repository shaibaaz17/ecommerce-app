import React, { useContext, useState } from "react";
import { CartContext }from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    paymentMethod: "COD",
  });
  const [orderSuccess, setOrderSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const placeOrder = async () => {
    const payload = {
      customer_name: formData.name,
      address: formData.address,
      payment_method: formData.paymentMethod,
      cartItems: cart.map((i) => ({
        id: i.id,
        price: i.price,
        quantity: i.quantity,
      })),
      total_amount: getTotalPrice(),
    };

    try {
      const res = await fetch("http://localhost:5001/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        alert("Order failed: " + (data.error || "Unknown error"));
        return;
      }

      clearCart();
      setOrderSuccess(true);
      setTimeout(() => navigate("/"), 3000);
    } catch (error) {
      alert("Network error! Try again.");
      console.log("Error placing order: ", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.address) {
      alert("Fill all fields!");
      return;
    }
    placeOrder();
  };

  if (orderSuccess) {
    return (
      <div className="checkout-success">
        <h2>Order Successful!</h2>
        <p>Thank you, {formData.name}. Redirecting to Home...</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit} className="checkout-form">
        <label>
          Full Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Address:
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </label>

        <label>
          Payment Method:
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="COD">Cash on Delivery</option>
            <option value="Card">Card/Debit Card</option>
            <option value="UPI">UPI</option>
          </select>
        </label>

        <h3>Total: ₹{getTotalPrice().toFixed(2)}</h3>

        <button type="submit" className="checkout-btn">Place Order</button>

      </form>
    </div>
  );
}

export default Checkout;