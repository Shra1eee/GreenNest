import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, rupee } from "../data/data";
import Img from "../components/Img";

const empty = {
  name: "",
  category: "Plants",
  plantType: "Foliage",
  location: "Indoor",
  price: "",
  stock: "",
  image: "",
  care: "",
};

export default function VendorDashboard() {
  const {
    user,
    products,
    orders,
    bookings,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateBooking,
    notify,
  } = useApp();
  const [f, setF] = useState(empty);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const mine = products.filter((p) => p.vendorId === user.id);
  const myOrders = orders.filter((o) =>
    o.items.some((i) => i.vendorId === user.id),
  );
  const jobs = bookings.filter(
    (b) => b.status === "Pending" || b.vendorId === user.id,
  );

  const productEarnings = myOrders.reduce(
    (s, o) =>
      s +
      o.items
        .filter((i) => i.vendorId === user.id)
        .reduce((a, i) => a + i.price * i.qty, 0),
    0,
  );
  const serviceEarnings = bookings
    .filter((b) => b.vendorId === user.id && b.status === "Completed")
    .reduce((s, b) => s + b.price, 0);

  const submit = (e) => {
    e.preventDefault();
    if (!f.name || !f.price || !f.stock)
      return notify("Fill name, price and stock");
    addProduct({ ...f, price: +f.price, stock: +f.stock });
    setF(empty);
  };

  return (
    <>
      <h1>Vendor Dashboard</h1>
      <div className="stats">
        <div className="stat">
          <b>{mine.length}</b>Products
        </div>
        <div className="stat">
          <b>{myOrders.length}</b>Orders
        </div>
        <div className="stat">
          <b>{jobs.length}</b>Service requests
        </div>
        <div className="stat">
          <b>{rupee(productEarnings + serviceEarnings)}</b>Earnings
        </div>
      </div>

      <h2>Add product</h2>
      <form className="panel form-grid" onSubmit={submit}>
        <input placeholder="Name" value={f.name} onChange={set("name")} />
        <select value={f.category} onChange={set("category")}>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select value={f.plantType} onChange={set("plantType")}>
          {["Foliage", "Flowering", "Succulent", "Herb", "-"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select value={f.location} onChange={set("location")}>
          <option>Indoor</option>
          <option>Outdoor</option>
        </select>
        <input
          type="number"
          placeholder="Price ₹"
          value={f.price}
          onChange={set("price")}
        />
        <input
          type="number"
          placeholder="Stock"
          value={f.stock}
          onChange={set("stock")}
        />
        <input
          placeholder="Image URL or /images/name.jpg"
          value={f.image}
          onChange={set("image")}
        />
        <input
          placeholder="Care instructions"
          value={f.care}
          onChange={set("care")}
        />
        <button className="btn">Add</button>
      </form>

      <h2>My products</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Price ₹</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {mine.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="row">
                    <Img src={p.image} alt={p.name} className="tbl-img" />
                    {p.name}
                  </div>
                </td>
                <td>
                  <input
                    className="tiny"
                    type="number"
                    value={p.price}
                    onChange={(e) =>
                      updateProduct(p.id, { price: +e.target.value })
                    }
                  />
                </td>
                <td>
                  <input
                    className="tiny"
                    type="number"
                    value={p.stock}
                    onChange={(e) =>
                      updateProduct(p.id, { stock: +e.target.value })
                    }
                  />
                </td>
                <td>
                  <button
                    className="btn small danger"
                    onClick={() => deleteProduct(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Orders</h2>
      {myOrders.length === 0 && <p>No orders yet.</p>}
      {myOrders.map((o) => (
        <div className="panel" key={o.id}>
          <div className="row between">
            <b>
              #{String(o.id).slice(-6)} • {o.address}
            </b>
            <span className={`badge ${o.status}`}>{o.status}</span>
          </div>
          {o.items
            .filter((i) => i.vendorId === user.id)
            .map((i) => (
              <div key={i.id}>
                {i.name} × {i.qty}
              </div>
            ))}
          <div className="row">
            {o.status === "Placed" && (
              <button
                className="btn small"
                onClick={() => updateOrderStatus(o.id, "Confirmed")}
              >
                Confirm
              </button>
            )}
            {o.status === "Confirmed" && (
              <button
                className="btn small"
                onClick={() => updateOrderStatus(o.id, "Delivered")}
              >
                Mark delivered
              </button>
            )}
          </div>
        </div>
      ))}

      <h2>Service requests</h2>
      {jobs.length === 0 && <p>No service requests.</p>}
      {jobs.map((b) => (
        <div className="panel" key={b.id}>
          <div className="row between">
            <b>
              {b.service} • {b.date} {b.time}
            </b>
            <span className={`badge ${b.status}`}>{b.status}</span>
          </div>
          <p className="muted">
            {b.userName} • {b.address} • {rupee(b.price)}
          </p>
          <div className="row">
            {b.status === "Pending" && (
              <>
                <button
                  className="btn small"
                  onClick={() =>
                    updateBooking(b.id, {
                      status: "Accepted",
                      vendorId: user.id,
                    })
                  }
                >
                  Accept
                </button>
                <button
                  className="btn small danger"
                  onClick={() => updateBooking(b.id, { status: "Rejected" })}
                >
                  Reject
                </button>
              </>
            )}
            {b.status === "Accepted" && (
              <button
                className="btn small"
                onClick={() => updateBooking(b.id, { status: "Completed" })}
              >
                Mark completed
              </button>
            )}
            {b.feedback && <span>Rating: {"⭐".repeat(b.feedback)}</span>}
          </div>
        </div>
      ))}
    </>
  );
}
