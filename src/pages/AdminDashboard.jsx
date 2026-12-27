import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, SIZES, rupee } from "../data/data";
import Img from "../components/Img";

const empty = {
  name: "",
  category: "Plants",
  plantType: "Foliage",
  location: "Indoor",
  size: "-",
  price: "",
  mrp: "",
  stock: "",
  tagline: "",
  care: "",
  image: "",
  imageUrl: "",
  rating: "",
  reviews: "",
  bestseller: false,
};

// shrinks an uploaded photo so it fits in browser storage
const readImage = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const max = 600;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

// ---------- export helpers (builds one zip file) ----------
const slugify = (s) =>
  (s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const dataUrlToBytes = (dataUrl) => {
  const bin = atob(dataUrl.split(",")[1]);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return arr;
};

const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

const crc32 = (bytes) => {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++)
    c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

// minimal zip writer (no compression), files: [{ name, data: Uint8Array }]
const makeZip = (files) => {
  const enc = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  const now = new Date();
  const dosTime =
    (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate =
    ((now.getFullYear() - 1980) << 9) |
    ((now.getMonth() + 1) << 5) |
    now.getDate();

  for (const f of files) {
    const name = enc.encode(f.name);
    const crc = crc32(f.data);
    const size = f.data.length;

    const head = new DataView(new ArrayBuffer(30));
    head.setUint32(0, 0x04034b50, true);
    head.setUint16(4, 20, true);
    head.setUint16(6, 0x0800, true);
    head.setUint16(8, 0, true);
    head.setUint16(10, dosTime, true);
    head.setUint16(12, dosDate, true);
    head.setUint32(14, crc, true);
    head.setUint32(18, size, true);
    head.setUint32(22, size, true);
    head.setUint16(26, name.length, true);
    head.setUint16(28, 0, true);
    chunks.push(new Uint8Array(head.buffer), name, f.data);

    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true);
    cen.setUint16(4, 20, true);
    cen.setUint16(6, 20, true);
    cen.setUint16(8, 0x0800, true);
    cen.setUint16(10, 0, true);
    cen.setUint16(12, dosTime, true);
    cen.setUint16(14, dosDate, true);
    cen.setUint32(16, crc, true);
    cen.setUint32(20, size, true);
    cen.setUint32(24, size, true);
    cen.setUint16(28, name.length, true);
    cen.setUint16(30, 0, true);
    cen.setUint16(32, 0, true);
    cen.setUint16(34, 0, true);
    cen.setUint16(36, 0, true);
    cen.setUint32(38, 0, true);
    cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), name);

    offset += 30 + name.length + size;
  }

  const centralSize = central.reduce((s, c) => s + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(4, 0, true);
  end.setUint16(6, 0, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  end.setUint16(20, 0, true);

  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], {
    type: "application/zip",
  });
};

const downloadBlob = (name, blob) => {
  const a = document.createElement("a");
  const url = URL.createObjectURL(blob);
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
};

export default function AdminDashboard() {
  const {
    user,
    users,
    products,
    orders,
    bookings,
    complaints,
    approveUser,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateBooking,
    resolveComplaint,
    notify,
  } = useApp();

  const [f, setF] = useState(empty);
  const [fileKey, setFileKey] = useState(0);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const pending = users.filter((u) => u.role === "vendor" && !u.approved);
  const revenue =
    orders.reduce((s, o) => s + o.total, 0) +
    bookings
      .filter((b) => b.status === "Completed")
      .reduce((s, b) => s + b.price, 0);
  const completed = bookings.filter((b) => b.status === "Completed").length;
  const rate = bookings.length
    ? Math.round((completed / bookings.length) * 100)
    : 0;
  const newOrders = orders.filter((o) => o.status === "Placed").length;
  const newJobs = bookings.filter((b) => b.status === "Pending").length;

  const pickImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return notify("Please choose an image file");
    try {
      const url = await readImage(file);
      setF((p) => ({ ...p, image: url }));
    } catch {
      notify("Could not read that image");
    }
  };

  // change the photo of a product that is already in the table
  const changePhoto = async (id, e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return notify("Please choose an image file");
    try {
      const url = await readImage(file);
      updateProduct(id, { image: url });
      notify("Photo updated");
    } catch {
      notify("Could not read that image");
    }
  };

  // downloads ONE zip: src/data/products.js (all current products) + public/images/<photos>
  const exportProducts = () => {
    const used = new Set();
    const files = [];
    const list = products.map((p) => {
      let image = p.image || "";
      if (image.startsWith("data:")) {
        const base =
          slugify(p.name).slice(0, 60).replace(/-+$/, "") || "product";
        let n = base;
        let i = 2;
        while (used.has(n)) n = `${base}-${i++}`;
        used.add(n);
        const ext = image.startsWith("data:image/png") ? "png" : "jpg";
        files.push({
          name: `public/images/${n}.${ext}`,
          data: dataUrlToBytes(image),
        });
        image = `/images/${n}.${ext}`;
      }
      return { ...p, image };
    });
    const code = `// Generated from the Admin Dashboard\nexport const PRODUCTS = ${JSON.stringify(list, null, 2)};\n`;
    files.unshift({
      name: "src/data/products.js",
      data: new TextEncoder().encode(code),
    });
    downloadBlob("greennest-products.zip", makeZip(files));
    notify(`Exported ${list.length} products and ${files.length - 1} photos`);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.price || !f.stock)
      return notify("Fill name, price and stock");
    const rating = f.rating ? Math.min(5, Math.max(1, +f.rating)) : undefined;
    const price = +f.price;
    addProduct({
      name: f.name.trim(),
      category: f.category,
      plantType: f.plantType,
      location: f.location,
      size: f.size,
      price,
      mrp: f.mrp ? +f.mrp : price,
      stock: +f.stock,
      tagline: f.tagline.trim(),
      care: f.care.trim() || "Care instructions coming soon.",
      image: f.image || f.imageUrl.trim(),
      rating, // blank = filled in automatically
      reviews: f.reviews ? Math.max(0, Math.round(+f.reviews)) : undefined,
      bestseller: f.bestseller ? true : undefined,
    });
    setF(empty);
    setFileKey((k) => k + 1);
  };

  // number inputs in the products table
  const num = (id, key, min, max) => (e) => {
    let v = e.target.value === "" ? 0 : +e.target.value;
    if (Number.isNaN(v)) v = 0;
    updateProduct(id, { [key]: Math.min(max, Math.max(min, v)) });
  };

  return (
    <>
      <h1>Admin Dashboard</h1>
      <div className="stats">
        <div className="stat">
          <b>{newOrders}</b>New order requests
        </div>
        <div className="stat">
          <b>{newJobs}</b>New service requests
        </div>
        <div className="stat">
          <b>{users.filter((u) => u.role === "customer").length}</b>Customers
        </div>
        <div className="stat">
          <b>{users.filter((u) => u.role === "vendor" && u.approved).length}</b>
          Vendors
        </div>
        <div className="stat">
          <b>{products.length}</b>Products
        </div>
        <div className="stat">
          <b>{orders.length}</b>Orders
        </div>
        <div className="stat">
          <b>{bookings.length}</b>Bookings
        </div>
        <div className="stat">
          <b>{rate}%</b>Booking completion
        </div>
        <div className="stat">
          <b>{rupee(revenue)}</b>Total revenue
        </div>
      </div>

      <h2>Pending vendor approvals</h2>
      {pending.length === 0 && <p>None pending.</p>}
      {pending.map((u) => (
        <div className="panel row between" key={u.id}>
          <span>
            {u.name} ({u.email})
          </span>
          <button className="btn small" onClick={() => approveUser(u.id)}>
            Approve
          </button>
        </div>
      ))}

      <h2>Order requests</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((o) => (
        <div className="panel" key={o.id}>
          <div className="row between">
            <b>
              #{String(o.id).slice(-6)} • {o.customer || "Customer"} • {o.date}
            </b>
            <span className={`badge ${o.status}`}>{o.status}</span>
          </div>
          <p className="muted">
            {o.phone && `${o.phone} • `}
            {o.address}
          </p>
          {o.items.map((i) => (
            <div key={i.id}>
              {i.name} × {i.qty} — {rupee(i.price * i.qty)}
            </div>
          ))}
          <p>
            <b>Total: {rupee(o.total)}</b>
          </p>
          <div className="row">
            {o.status === "Placed" && (
              <button
                className="btn small"
                onClick={() => updateOrderStatus(o.id, "Confirmed")}
              >
                Confirm order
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
      {bookings.length === 0 && <p>No service requests yet.</p>}
      {bookings.map((b) => (
        <div className="panel" key={b.id}>
          <div className="row between">
            <b>
              {b.service} • {b.date} {b.time}
            </b>
            <span className={`badge ${b.status}`}>{b.status}</span>
          </div>
          <p className="muted">
            {b.userName} • {b.phone && `${b.phone} • `}
            {b.address} • {rupee(b.price)}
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

      <h2>Add new product</h2>
      <form className="panel form-grid" onSubmit={submit}>
        <input
          placeholder="Product name"
          value={f.name}
          onChange={set("name")}
        />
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
          <option>Indoor / Outdoor</option>
        </select>
        <select value={f.size} onChange={set("size")}>
          <option value="-">Section: none</option>
          {SIZES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Price ₹"
          value={f.price}
          onChange={set("price")}
        />
        <input
          type="number"
          placeholder="MRP ₹ (old price, optional)"
          value={f.mrp}
          onChange={set("mrp")}
        />
        <input
          type="number"
          placeholder="Stock"
          value={f.stock}
          onChange={set("stock")}
        />
        <input
          type="number"
          step="0.1"
          min="1"
          max="5"
          placeholder="Rating 1–5 (blank = auto)"
          value={f.rating}
          onChange={set("rating")}
        />
        <input
          type="number"
          min="0"
          placeholder="Reviews count (blank = auto)"
          value={f.reviews}
          onChange={set("reviews")}
        />
        <label className="row">
          <input
            type="checkbox"
            checked={f.bestseller}
            onChange={(e) => setF({ ...f, bestseller: e.target.checked })}
            style={{ width: "auto" }}
          />
          Mark as Bestseller
        </label>
        <input
          placeholder="Short tagline"
          value={f.tagline}
          onChange={set("tagline")}
        />
        <input
          placeholder="Care instructions"
          value={f.care}
          onChange={set("care")}
        />
        <label>
          Upload photo
          <input
            key={fileKey}
            type="file"
            accept="image/*"
            onChange={pickImage}
          />
        </label>
        <input
          placeholder="or paste an image link / /images/name.jpg"
          value={f.imageUrl}
          onChange={set("imageUrl")}
        />
        {f.image && <Img src={f.image} alt="Preview" className="thumb" />}
        <button className="btn">Add product</button>
      </form>

      <div className="row between">
        <h2>All products</h2>
        <button className="btn" onClick={exportProducts}>
          Export products for deployment
        </button>
      </div>
      <p className="muted small-text">
        Your products and photos are saved only in this browser. Click Export to
        download one zip file with products.js and all your photos, then extract
        it into your project so the live website shows them too.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Section</th>
              <th>Price ₹</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Reviews</th>
              <th>Bestseller</th>
              <th>Photo</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="row">
                    <Img src={p.image} alt={p.name} className="tbl-img" />
                    {p.name}
                  </div>
                </td>
                <td>{p.category}</td>
                <td>
                  <select
                    style={{ minWidth: 130 }}
                    value={p.size || "-"}
                    onChange={(e) =>
                      updateProduct(p.id, { size: e.target.value })
                    }
                  >
                    <option value="-">None</option>
                    {SIZES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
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
                  <input
                    className="tiny"
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={p.rating ?? ""}
                    onChange={num(p.id, "rating", 0, 5)}
                  />
                </td>
                <td>
                  <input
                    className="tiny"
                    type="number"
                    min="0"
                    value={p.reviews ?? ""}
                    onChange={num(p.id, "reviews", 0, 999999)}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    style={{ width: "auto" }}
                    checked={!!p.bestseller}
                    onChange={(e) =>
                      updateProduct(p.id, { bestseller: e.target.checked })
                    }
                  />
                </td>
                <td>
                  <label
                    className="btn small outline"
                    style={{ margin: 0, cursor: "pointer" }}
                  >
                    Change photo
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => changePhoto(p.id, e)}
                    />
                  </label>
                </td>
                <td>
                  <button
                    className="btn small danger"
                    onClick={() => deleteProduct(p.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Complaints & disputes</h2>
      {complaints.length === 0 && <p>No complaints.</p>}
      {complaints.map((c) => (
        <div className="panel" key={c.id}>
          <div className="row between">
            <b>
              {c.userName} — {c.ref}
            </b>
            <span className={`badge ${c.status}`}>{c.status}</span>
          </div>
          <p>{c.text}</p>
          {c.status === "Open" && (
            <button
              className="btn small"
              onClick={() => resolveComplaint(c.id)}
            >
              Mark resolved
            </button>
          )}
        </div>
      ))}
    </>
  );
}
