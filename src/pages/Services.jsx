import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { SERVICES, TIME_SLOTS, rupee } from "../data/data";
import Img from "../components/Img";

const blank = {
  name: "",
  phone: "",
  date: "",
  time: TIME_SLOTS[0],
  address: "",
};

export default function Services() {
  const { user, bookService, notify } = useApp();
  const [sel, setSel] = useState(null);
  const [form, setForm] = useState({ ...blank, name: user?.name || "" });
  const [confirmed, setConfirmed] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const today = new Date().toISOString().split("T")[0];

  const submit = () => {
    if (!user) return notify("Please log in to book a service");
    if (user.role !== "customer")
      return notify("Only customer accounts can book services");
    if (!form.name.trim()) return notify("Please enter your name");
    if (!/^\d{10}$/.test(form.phone.trim()))
      return notify("Enter a valid 10-digit phone number");
    if (!form.date) return notify("Please select a date");
    if (!form.address.trim()) return notify("Please enter the service address");
    const booking = bookService(sel, form);
    setConfirmed(booking);
    setSel(null);
    setForm({ ...blank, name: user.name || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ---------- Booking confirmed message ----------
  if (confirmed) {
    return (
      <div className="panel success">
        <div className="tick">✔</div>
        <h1>Booking confirmed!</h1>
        <p>
          Thank you, <b>{confirmed.userName}</b>. Your{" "}
          <b>{confirmed.service}</b> booking{" "}
          <b>#{String(confirmed.id).slice(-6)}</b> is confirmed.
        </p>
        <p className="muted">
          {confirmed.date} at {confirmed.time} • {confirmed.address}
        </p>
        <p className="muted">
          A gardener will contact you on {confirmed.phone}.
        </p>
        <h3>Amount: {rupee(confirmed.price)} (pay after the service)</h3>
        <div className="row center">
          <button className="btn" onClick={() => setConfirmed(null)}>
            Book another service
          </button>
          <Link to="/shop" className="btn outline">
            Continue shopping
          </Link>
          <Link to="/orders" className="btn outline">
            View my bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1>Gardener Services</h1>
      <div className="grid">
        {SERVICES.map((s) => (
          <div className="card" key={s.id}>
            <Img src={s.image} alt={s.name} className="card-img" />
            <h3>{s.name}</h3>
            <p className="muted">{s.desc}</p>
            <p className="price">{rupee(s.price)}</p>
            <button className="btn" onClick={() => setSel(s)}>
              Book
            </button>
          </div>
        ))}
      </div>

      {sel && (
        <div className="panel">
          <h2>Book: {sel.name}</h2>

          {/* not logged in: ask to log in before booking */}
          {!user && (
            <>
              <p className="muted">
                Please log in or create a free account to book this service.
              </p>
              <div className="row">
                <Link to="/login" state={{ from: "/services" }} className="btn">
                  Login
                </Link>
                <Link
                  to="/register"
                  state={{ from: "/services" }}
                  className="btn outline"
                >
                  Sign up
                </Link>
                <button className="btn outline" onClick={() => setSel(null)}>
                  Cancel
                </button>
              </div>
            </>
          )}

          {/* logged in as admin or vendor */}
          {user && user.role !== "customer" && (
            <>
              <p className="muted">
                Only customer accounts can book services. Log out and log in
                with a customer account to book.
              </p>
              <div className="row">
                <button className="btn outline" onClick={() => setSel(null)}>
                  Close
                </button>
              </div>
            </>
          )}

          {/* logged in as customer: booking form */}
          {user && user.role === "customer" && (
            <>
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
              <label>
                Date{" "}
                <input
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={set("date")}
                />
              </label>
              <label>
                Time slot
                <select value={form.time} onChange={set("time")}>
                  {TIME_SLOTS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <textarea
                placeholder="Service address"
                value={form.address}
                onChange={set("address")}
              />
              <div className="row">
                <button className="btn" onClick={submit}>
                  Confirm booking
                </button>
                <button className="btn outline" onClick={() => setSel(null)}>
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
