import { useApp } from "../context/AppContext";
import { rupee } from "../data/data";

export default function Orders() {
  const { user, orders, bookings, updateBooking, fileComplaint } = useApp();
  const myOrders = orders.filter((o) => o.userId === user.id);
  const myBookings = bookings.filter((b) => b.userId === user.id);

  const complain = (ref) => {
    const text = prompt("Describe your issue:");
    if (text?.trim()) fileComplaint(text, ref);
  };

  return (
    <>
      <h1>My Orders</h1>
      {myOrders.length === 0 && <p>No orders yet.</p>}
      {myOrders.map((o) => (
        <div className="panel" key={o.id}>
          <div className="row between">
            <b>
              Order #{String(o.id).slice(-6)} • {o.date}
            </b>
            <span className={`badge ${o.status}`}>{o.status}</span>
          </div>
          {o.items.map((i) => (
            <div key={i.id}>
              {i.name} × {i.qty} — {rupee(i.price * i.qty)}
            </div>
          ))}
          <p>
            <b>Total: {rupee(o.total)}</b>
          </p>
          <button
            className="btn small outline"
            onClick={() => complain(`Order #${String(o.id).slice(-6)}`)}
          >
            Raise complaint
          </button>
        </div>
      ))}

      <h1>My Service Bookings</h1>
      {myBookings.length === 0 && <p>No bookings yet.</p>}
      {myBookings.map((b) => (
        <div className="panel" key={b.id}>
          <div className="row between">
            <b>
              {b.service} • {b.date} at {b.time}
            </b>
            <span className={`badge ${b.status}`}>{b.status}</span>
          </div>
          <p className="muted">
            {b.address} • {rupee(b.price)}
          </p>
          {b.status === "Completed" &&
            (b.feedback ? (
              <p>Your rating: {"⭐".repeat(b.feedback)}</p>
            ) : (
              <label>
                Rate this service:{" "}
                <select
                  defaultValue=""
                  onChange={(e) =>
                    updateBooking(b.id, { feedback: +e.target.value })
                  }
                >
                  <option value="" disabled>
                    Select
                  </option>
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} ⭐
                    </option>
                  ))}
                </select>
              </label>
            ))}
          <button
            className="btn small outline"
            onClick={() => complain(`Booking: ${b.service}`)}
          >
            Raise complaint
          </button>
        </div>
      ))}
    </>
  );
}
