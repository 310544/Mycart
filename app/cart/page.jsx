"use client";
import { useState } from "react";
import "./cart.css"; // 🔥 Importación de estilos externos

export default function Page() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Xiaomi 365",
      price: 484.99,
      quantity: 1,
      image: "/productos/xiaomi.png",
      desc: "#214325325455332\nColor: White // Extra Sport Tire // Battery High 100",
    },
    {
      id: 2,
      name: "Ninebot ES2",
      price: 489.99,
      quantity: 3,
      image: "/productos/ninebot.png",
      desc: "#214325325455333\nColor: Black // Extra Full Tire",
    },
  ]);

  const [selectedShipping, setSelectedShipping] = useState("store");

  const increaseQty = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  };

  const decreaseQty = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id && p.quantity > 1
          ? { ...p, quantity: p.quantity - 1 }
          : p
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const subtotal = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>My Cart</h1>
        <button className="continue-btn">← Continue shopping</button>
      </div>

      <div className="cart-titles">
        <span>PRODUCT</span>
        <span>PRICE</span>
        <span>QTY</span>
        <span>TOTAL</span>
        <span></span>
      </div>

      <hr className="divider" />

      {products.map((p) => (
        <div key={p.id} className="cart-item">
          <div className="product-info">
            <img src={p.image} width="80" height="80" alt={p.name} />
            <div>
              <h4>{p.name}</h4>
              <p className="product-desc">{p.desc}</p>
            </div>
          </div>

          <strong>{p.price.toFixed(2)}€</strong>

          <div className="qty-box">
            <button onClick={() => decreaseQty(p.id)} className="qty-btn">-</button>
            <span>{p.quantity}</span>
            <button onClick={() => increaseQty(p.id)} className="qty-btn">+</button>
          </div>

          <strong>{(p.price * p.quantity).toFixed(2)}€</strong>

          <button className="del-btn" onClick={() => deleteProduct(p.id)}>
            ×
          </button>
        </div>
      ))}

      <div className="shipping-summary-box">
        <div className="shipping-options">
          <h3>Choose shipping mode:</h3>

          <label className={selectedShipping === "store" ? "active" : ""}>
            <input
              type="radio"
              name="envio"
              checked={selectedShipping === "store"}
              onChange={() => setSelectedShipping("store")}
            />
            <div>
              <strong>Store pickup (20 min)</strong> — <span className="free">FREE</span>
            </div>
          </label>

          <label className={selectedShipping === "delivery" ? "active" : ""}>
            <input
              type="radio"
              name="envio"
              checked={selectedShipping === "delivery"}
              onChange={() => setSelectedShipping("delivery")}
            />
            <div>
              <strong>Delivery at home (2–4 days)</strong> — 9.90€
              <p className="small-text">
                45 Glendale Ave, Brooklyn, NY 11220
              </p>
            </div>
          </label>
        </div>

        <div className="summary-box">
          <p className="sum-line">
            <span>Subtotal TTC</span>
            <strong>{subtotal.toFixed(2)}€</strong>
          </p>

          <p className="sum-line">
            <span>Shipping</span>
            <strong>FREE</strong>
          </p>

          <hr />

          <p className="sum-line total-line">
            <span>Total</span>
            <strong>{total.toFixed(2)}€</strong>
          </p>

          <button className="checkout-btn">
            Checkout — {total.toFixed(2)} €
          </button>
        </div>
      </div>
    </div>
  );
}
