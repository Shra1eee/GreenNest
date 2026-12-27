import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { rupee } from "../data/data";
import Img from "../components/Img";

export default function Cart() {
  const {
    cart,
    products,
    changeQty,
    removeFromCart,
    placeOrder,
    user,
    notify,
  } = useApp();
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: "",
    address: "",
  });
  const [placed, setPlaced] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const items = cart
    .map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }))
    .filter((i) => i.id);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const checkout = () => {
    if (!user) return notify("Please log in to place your order");
    if (user.role !== "customer")
      return notify("Only customer accounts can place orders");
    if (!form.name.trim()) return notify("Please enter your name");
    if (!/^\d{10}$/.test(form.phone.trim()))
      return notify("Enter a valid 10-digit phone number");
    if (!form.address.trim()) return notify("Please enter a delivery address");
    const order = placeOrder(form);
    setPlaced(order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ---------- Order placed message ----------
  if (placed) {
    return (
      <div className="panel success">
        <div className="tick">✔</div>
        <h1>Order placed successfully!</h1>
        <p>
          Thank you, <b>{placed.customer}</b>. Your order{" "}
          <b>#{String(placed.id).slice(-6)}</b> has been placed.
        </p>
        <p className="muted">
          We will contact you on {placed.phone}. Delivery address:{" "}
          {placed.address}
        </p>
        <h3>Total: {rupee(placed.total)} (Cash on Delivery)</h3>
        <div className="row center">
          <Link to="/shop" className="btn">
            Continue shopping
          </Link>
          <Link to="/orders" className="btn outline">
            View my orders
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0)
    return (
      <>
        <h1>Your cart</h1>
        <p>
          Cart is empty. <Link to="/shop">Start shopping</Link>
        </p>
      </>
    );

  return (
    <>
      <h1>Your cart</h1>
      {items.map((i) => (
        <div className="cart-row" key={i.id}>
          <Img src={i.image} alt={i.name} className="thumb" />
          <div className="grow">
            <b>{i.name}</b>
            <div className="muted">{rupee(i.price)}</div>
          </div>
          <div className="row">
            <button className="btn small" onClick={() => changeQty(i.id, -1)}>
              −
            </button>
            <span>{i.qty}</span>
            <button className="btn small" onClick={() => changeQty(i.id, 1)}>
              +
            </button>
          </div>
          <b>{rupee(i.price * i.qty)}</b>
          <button
            className="btn small danger"
            onClick={() => removeFromCart(i.id)}
          >
            ✕
          </button>
        </div>
      ))}
      <h2>Total: {rupee(total)}</h2>

      {/* not logged in: ask to log in before ordering */}
      {!user && (
        <div className="panel">
          <h3>Log in to place your order</h3>
          <p className="muted">
            Please log in or create a free account to place your order. Your
            cart will be saved.
          </p>
          <div className="row">
            <Link to="/login" state={{ from: "/cart" }} className="btn">
              Login
            </Link>
            <Link
              to="/register"
              state={{ from: "/cart" }}
              className="btn outline"
            >
              Sign up
            </Link>
          </div>
        </div>
      )}

      {/* logged in as admin or vendor */}
      {user && user.role !== "customer" && (
        <div className="panel">
          <h3>Customer account needed</h3>
          <p className="muted">
            Only customer accounts can place orders. Log out and log in with a
            customer account to order.
          </p>
        </div>
      )}

      {/* logged in as customer: delivery form */}
      {user && user.role === "customer" && (
        <div className="panel">
          <h3>Delivery details</h3>
          <input
            placeholder="Full name"
            value={form.name}
            onChange={set("name")}
          />
          <input
            placeholder="Phone number (10 digits)"
            value={form.phone}
            onChange={set("phone")}
            maxLength={10}
          />
          <textarea
            placeholder="Delivery address"
            value={form.address}
            onChange={set("address")}
          />
          <button className="btn" onClick={checkout}>
            Place order (Cash on Delivery)
          </button>
        </div>
      )}
    </>
  );
}
