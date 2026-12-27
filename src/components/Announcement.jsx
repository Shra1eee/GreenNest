const MSGS = [
  "GET 10% OFF ON ORDERS ABOVE ₹1,499",
  "FREE SHIPPING ON ₹500 & ABOVE",
  "BUY ANY 4 PLANTS @ ₹1,199",
  "FREE PLANT CARE SUPPORT",
];

export default function Announcement() {
  const items = [...MSGS, ...MSGS, ...MSGS, ...MSGS];
  return (
    <div className="ticker" aria-label="Offers">
      <div className="ticker-track">
        {items.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}
