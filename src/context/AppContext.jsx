import { createContext, useContext, useEffect, useState } from "react";
import { PRODUCTS } from "../data/data";

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

// ---------- live website: always start from the newest products.js ----------
// On a deployed website (not localhost) the saved product list in the visitor's browser
// is cleared once whenever products.js changes, so nobody sees old products.
// On localhost nothing is cleared, so photos you uploaded in the dashboard are safe.
const PRODUCTS_SIGNATURE = (() => {
  const s = JSON.stringify(PRODUCTS);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return String(h);
})();

try {
  const host = window.location.hostname;
  const isLocal =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "[::1]";
  if (!isLocal && localStorage.getItem("gn_data_sig") !== PRODUCTS_SIGNATURE) {
    ["gn_products", "gn_deleted", "gn_overrides"].forEach((k) =>
      localStorage.removeItem(k),
    );
    localStorage.setItem("gn_data_sig", PRODUCTS_SIGNATURE);
  }
} catch {
  /* storage not available: ignore */
}

// saves state in the browser; "merge" lets new default data flow into old saved data
function usePersist(key, initial, merge) {
  const [v, setV] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (merge) return merge(saved, initial);
      return saved ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {
      /* browser storage full: ignore */
    }
  }, [key, v]);
  return [v, setV];
}

const readJSON = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

// ---------- sample ratings for products added from the dashboards ----------
// [text found in the product name, rating, number of reviews, bestseller]
const SAMPLE_STATS = [
  ["ceramic pot + plants", 4.7, 128, true],
  ["atlas greek statue", 4.8, 54, false],
  ["hand hanging wall", 4.6, 37, false],
  ["water lily", 4.5, 62, false],
  ["air purifying indoor", 4.8, 143, true],
  ["areca palm", 4.9, 76, true],
  ["jade mini", 4.8, 187, true],
  ["aloe vera", 4.8, 214, true],
  ["ceramic pot", 4.6, 96, false],
];

// gives a product a rating, review count and bestseller flag if it has none yet
const fillStats = (p) => {
  if (p.rating !== undefined) return p;
  const name = (p.name || "").toLowerCase();
  const hit = SAMPLE_STATS.find(([m]) => name.includes(m));
  if (hit)
    return {
      ...p,
      rating: hit[1],
      reviews: hit[2],
      bestseller: p.bestseller ?? hit[3],
    };
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 1000;
  return {
    ...p,
    rating: +(4.3 + (h % 6) / 10).toFixed(1),
    reviews: 20 + (h % 180),
    bestseller: p.bestseller ?? h % 4 === 0,
  };
};

// ---------- sections (the "size" field decides: Hanging Plants, Combos, ...) ----------
const SECTION_RULES = [
  ["hanging money plant", "Hanging Plants"],
  ["hand hanging wall planter", "Hanging Plants"],
  ["plant holder for hanging planters", "Hanging Plants"],
  ["atlas greek statue planter", "Combos"],
  ["ceramic pot + plants", "Combos"],
  ["air purifying indoor plants combo", "Combos"],
];
const applySection = (p) => {
  if (p.size && p.size !== "-") return p;
  const name = (p.name || "").trim().toLowerCase();
  if (name === "ceramic pot") return { ...p, size: "Combos" };
  const hit = SECTION_RULES.find(([m]) => name.startsWith(m));
  return hit ? { ...p, size: hit[1] } : p;
};

// edits made to the products from products.js (in the dashboards) that must survive a refresh
const OVERRIDE_KEYS = ["rating", "reviews", "bestseller", "size", "image"];

const norm = (s) => (s || "").trim().toLowerCase();

// Every product from products.js is always included (except ones you removed).
// Saved price/stock and edits are kept. A photo uploaded from the dashboard is kept too.
// Saved products with the same name as a products.js product are not shown twice.
const mergeProducts = (saved, defaults) => {
  const list = Array.isArray(saved) ? saved : [];
  const gone = readJSON("gn_deleted", []);
  const ov = readJSON("gn_overrides", {});
  const byId = Object.fromEntries(list.map((p) => [p.id, p]));
  const byName = Object.fromEntries(list.map((p) => [norm(p.name), p]));
  const defaultNames = new Set(defaults.map((d) => norm(d.name)));

  const merged = defaults
    .filter((d) => !gone.includes(d.id))
    .map((d) => {
      const s = byId[d.id];
      const base = s ? { ...d, price: s.price, stock: s.stock } : d;
      const photo = [s, byName[norm(d.name)]].find(
        (x) => x && typeof x.image === "string" && x.image.startsWith("data:"),
      );
      return {
        ...base,
        ...(photo ? { image: photo.image } : {}),
        ...(ov[d.id] || {}),
      };
    });

  const extras = list
    .filter(
      (p) =>
        !defaults.some((d) => d.id === p.id) && !defaultNames.has(norm(p.name)),
    )
    .map(fillStats)
    .map(applySection);
  return [...merged, ...extras];
};

const seedUsers = [
  {
    id: 1,
    name: "Admin",
    email: "admin@greennest.com",
    password: "admin123",
    role: "admin",
    approved: true,
  },
  {
    id: 2,
    name: "Green Thumb Nursery",
    email: "vendor@greennest.com",
    password: "vendor123",
    role: "vendor",
    approved: true,
  },
];

// The built-in admin and vendor accounts are always restored with the right role
const mergeUsers = (saved, seeds) => {
  const list = Array.isArray(saved) ? saved : [];
  const seedEmails = seeds.map((s) => s.email);
  const others = list.filter(
    (u) => !seedEmails.includes((u.email || "").toLowerCase()),
  );
  return [...seeds, ...others];
};

export function AppProvider({ children }) {
  const [users, setUsers] = usePersist("gn_users", seedUsers, mergeUsers);
  const [session, setSession] = usePersist("gn_user", null);
  const [products, setProducts] = usePersist(
    "gn_products",
    PRODUCTS,
    mergeProducts,
  );
  const [, setDeleted] = usePersist("gn_deleted", []);
  const [, setOverrides] = usePersist("gn_overrides", {});
  const [cart, setCart] = usePersist("gn_cart", []);
  const [orders, setOrders] = usePersist("gn_orders", []);
  const [bookings, setBookings] = usePersist("gn_bookings", []);
  const [complaints, setComplaints] = usePersist("gn_complaints", []);
  const [toast, setToast] = useState("");

  // the logged-in user always comes from the accounts list, so the role is never stale
  const user = session ? users.find((u) => u.id === session.id) || null : null;

  const notify = (m) => {
    setToast(m);
    setTimeout(() => setToast(""), 2500);
  };

  // ---------- auth (login/register return { error } | { pending } | { user }) ----------
  const register = ({ name, email, password, role }) => {
    const em = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === em))
      return { error: "Email already registered" };
    const safeRole = role === "vendor" ? "vendor" : "customer";
    const u = {
      id: Date.now(),
      name: name.trim(),
      email: em,
      password,
      role: safeRole,
      approved: safeRole !== "vendor",
    };
    setUsers([...users, u]);
    if (u.approved) {
      setSession({ id: u.id });
      return { user: u };
    }
    return { pending: true };
  };
  const login = (email, password) => {
    const em = email.trim().toLowerCase();
    const u = users.find(
      (x) => x.email.toLowerCase() === em && x.password === password,
    );
    if (!u) return { error: "Invalid email or password" };
    if (!u.approved)
      return { error: "Your account is awaiting admin approval" };
    setSession({ id: u.id });
    return { user: u };
  };
  const logout = () => setSession(null);
  const approveUser = (id) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, approved: true } : u)));
    notify("Vendor approved");
  };

  // ---------- cart & orders ----------
  const addToCart = (p) => {
    setCart((c) => {
      const f = c.find((i) => i.id === p.id);
      return f
        ? c.map((i) =>
            i.id === p.id ? { ...i, qty: Math.min(i.qty + 1, p.stock) } : i,
          )
        : [...c, { id: p.id, qty: 1 }];
    });
    notify(`${p.name} added to cart`);
  };
  const changeQty = (id, d) =>
    setCart((c) =>
      c.map((i) => {
        const p = products.find((x) => x.id === id);
        return i.id === id
          ? { ...i, qty: Math.max(1, Math.min(i.qty + d, p.stock)) }
          : i;
      }),
    );
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));

  // works for logged-in customers AND guests (no login needed); returns the new order
  const placeOrder = ({ name, phone, address }) => {
    const items = cart.map((i) => {
      const p = products.find((x) => x.id === i.id);
      return {
        id: p.id,
        name: p.name,
        price: p.price,
        qty: i.qty,
        vendorId: p.vendorId,
      };
    });
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    const order = {
      id: Date.now(),
      userId: user ? user.id : null,
      customer: name,
      phone,
      items,
      total,
      address,
      status: "Placed",
      date: new Date().toLocaleDateString(),
    };
    setOrders((o) => [order, ...o]);
    setProducts((ps) =>
      ps.map((p) => {
        const i = cart.find((c) => c.id === p.id);
        return i ? { ...p, stock: Math.max(0, p.stock - i.qty) } : p;
      }),
    );
    setCart([]);
    return order;
  };
  const updateOrderStatus = (id, status) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
    notify(`Order ${status.toLowerCase()}`);
  };

  // ---------- bookings ----------
  // works for logged-in customers AND guests (no login needed); returns the new booking
  const bookService = (service, { name, phone, date, time, address }) => {
    const booking = {
      id: Date.now(),
      userId: user ? user.id : null,
      userName: name,
      phone,
      service: service.name,
      price: service.price,
      date,
      time,
      address,
      status: "Pending",
      vendorId: null,
      feedback: null,
    };
    setBookings((b) => [booking, ...b]);
    return booking;
  };
  const updateBooking = (id, patch) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)));
    notify("Booking updated");
  };

  // ---------- complaints ----------
  const fileComplaint = (text, ref) => {
    setComplaints((c) => [
      {
        id: Date.now(),
        userId: user.id,
        userName: user.name,
        ref,
        text,
        status: "Open",
      },
      ...c,
    ]);
    notify("Complaint submitted");
  };
  const resolveComplaint = (id) =>
    setComplaints(
      complaints.map((c) => (c.id === id ? { ...c, status: "Resolved" } : c)),
    );

  // ---------- product management (vendor and admin) ----------
  const addProduct = (p) => {
    setProducts((ps) => [
      ...ps,
      { ...fillStats(p), id: Date.now(), vendorId: user.id },
    ]);
    notify("Product added");
  };
  const updateProduct = (id, patch) => {
    setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    // remember edits (section, rating, photo...) so they survive a refresh
    const keep = Object.fromEntries(
      Object.entries(patch).filter(([k]) => OVERRIDE_KEYS.includes(k)),
    );
    if (Object.keys(keep).length)
      setOverrides((o) => ({ ...o, [id]: { ...(o[id] || {}), ...keep } }));
  };
  const deleteProduct = (id) => {
    setProducts((ps) => ps.filter((p) => p.id !== id));
    setDeleted((d) => [...d, id]);
    notify("Product removed");
  };

  return (
    <Ctx.Provider
      value={{
        users,
        user,
        products,
        cart,
        orders,
        bookings,
        complaints,
        toast,
        register,
        login,
        logout,
        approveUser,
        addToCart,
        changeQty,
        removeFromCart,
        placeOrder,
        updateOrderStatus,
        bookService,
        updateBooking,
        fileComplaint,
        resolveComplaint,
        addProduct,
        updateProduct,
        deleteProduct,
        notify,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
