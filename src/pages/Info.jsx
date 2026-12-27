import { useState } from "react";
import { useApp } from "../context/AppContext";

const PAGES = {
  blog: {
    title: "GreenNest Blog",
    sub: "Simple plant-care tips from our gardeners",
    cards: [
      [
        "5 Low-Light Plants for Your Bedroom",
        "Snake plant, money plant and more that thrive away from the window.",
      ],
      [
        "How Often Should You Water Indoor Plants?",
        "A simple finger test works better than any fixed schedule.",
      ],
      [
        "Monsoon Care for Your Balcony Garden",
        "Prevent root rot and fungal spots with these easy steps.",
      ],
      [
        "Repotting 101: When and How",
        "Signs your plant needs a bigger home, and how to move it safely.",
      ],
      [
        "Grow Tulsi at Home",
        "Sunlight, watering and pruning tips for a bushy holy basil.",
      ],
      [
        "Easy Kitchen Garden with Seeds",
        "Tomatoes, marigolds and herbs you can start this week.",
      ],
    ],
  },
  offers: {
    title: "Offers",
    sub: "Current deals at GreenNest",
    cards: [
      ["10% OFF", "On orders above ₹1,499"],
      ["Free Shipping", "On orders of ₹500 and above"],
      ["Buy Any 4 Plants @ ₹1,199", "Mix and match your favourite plants"],
      ["Free Plant Care Support", "Chat with our gardeners any time"],
    ],
  },
  // sample stores: replace with your real locations
  stores: {
    title: "Locate Store",
    sub: "Visit a GreenNest store near you (sample locations)",
    cards: [
      ["GreenNest Koregaon Park", "Koregaon Park, Pune • 10 AM – 8 PM"],
      ["GreenNest Baner", "Baner, Pune • 10 AM – 8 PM"],
      ["GreenNest Kothrud", "Kothrud, Pune • 10 AM – 8 PM"],
    ],
  },
  corporate: {
    title: "Corporate Gifts",
    sub: "Plants and planters make thoughtful gifts for teams, clients and events.",
    cards: [],
    form: true,
  },
};

export default function Info({ kind }) {
  const page = PAGES[kind];
  const { notify } = useApp();
  const [f, setF] = useState({ name: "", company: "", phone: "", qty: "" });
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = () => {
    if (!f.name.trim() || !f.company.trim())
      return notify("Enter your name and company");
    if (!/^\d{10}$/.test(f.phone.trim()))
      return notify("Enter a valid 10-digit phone number");
    if (!f.qty || +f.qty < 1) return notify("Enter the number of gifts");
    setDone(true);
  };

  return (
    <>
      <h1 className="sec-title">{page.title}</h1>
      <p className="center muted">{page.sub}</p>

      {page.cards.length > 0 && (
        <div className="info-grid">
          {page.cards.map(([t, d]) => (
            <div className="info-card" key={t}>
              <h3>{t}</h3>
              <p className="muted">{d}</p>
            </div>
          ))}
        </div>
      )}

      {page.form &&
        (done ? (
          <div className="panel success">
            <div className="tick">✔</div>
            <h2>Enquiry received!</h2>
            <p className="muted">
              Thank you, {f.name}. Our team will call you on {f.phone} soon.
            </p>
          </div>
        ) : (
          <div className="panel info-form">
            <input
              placeholder="Your name"
              value={f.name}
              onChange={set("name")}
            />
            <input
              placeholder="Company name"
              value={f.company}
              onChange={set("company")}
            />
            <input
              placeholder="Phone number (10 digits)"
              value={f.phone}
              onChange={set("phone")}
              maxLength={10}
            />
            <input
              type="number"
              placeholder="Number of gifts"
              value={f.qty}
              onChange={set("qty")}
            />
            <button className="btn" onClick={submit}>
              Send enquiry
            </button>
          </div>
        ))}
    </>
  );
}
