import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  ["Plants", "/shop?cat=Plants"],
  ["Seeds", "/shop?cat=Seeds"],
  ["Pots", "/shop?cat=Pots%20%26%20Planters"],
  ["Soil", "/shop?cat=Soil%20%26%20Potting%20Mix"],
  ["Plant Care", "/shop?cat=Gardening%20Tools"],
  ["Gifting", "/shop?size=Combos"],
  ["Corporate Gifts", "/corporate-gifts"],
  ["Garden Services", "/services"],
  ["Blog", "/blog"],
  ["Offers", "/offers"],
  ["Locate Store", "/stores"],
];

const svg = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const Leaf = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
  </svg>
);

export default function Navbar() {
  const { user, cart, logout } = useApp();
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  const submit = (e) => {
    e.preventDefault();
    nav(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
  };

  const dash =
    user?.role === "vendor"
      ? { to: "/vendor", label: "Vendor Dashboard" }
      : user?.role === "admin"
        ? { to: "/admin", label: "Admin Dashboard" }
        : { to: "/orders", label: "My Orders" };

  return (
    <header className="site-header">
      <div className="header-top wrap">
        <Link to="/" className="logo">
          <Leaf /> GreenNest
        </Link>

        <form className="search" onSubmit={submit}>
          <svg {...svg} width="20" height="20">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            placeholder="Search for plants, seeds, pots, soil, tools..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>

        <div className="header-actions">
          <ThemeToggle />
          {user ? (
            <>
              <Link to={dash.to} className="icon-link">
                <svg {...svg}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
                <span className="hide-sm">{dash.label}</span>
              </Link>
              <button
                className="link-btn"
                onClick={() => {
                  logout();
                  nav("/");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="icon-link">
              <svg {...svg}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
              </svg>
              <span className="hide-sm">Login</span>
            </Link>
          )}
          {(!user || user.role === "customer") && (
            <Link to="/cart" className="icon-link bag" aria-label="Cart">
              <svg {...svg}>
                <path d="M6 8h12l1 12H5z" />
                <path d="M9 8V7a3 3 0 0 1 6 0v1" />
              </svg>
              {count > 0 && <em className="count">{count}</em>}
            </Link>
          )}
        </div>
      </div>

      <nav className="menu wrap">
        {NAV.map(([label, to]) => (
          <Link key={label} to={to}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
