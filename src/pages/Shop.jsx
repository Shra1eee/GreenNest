import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import CategoryCircles from "../components/CategoryCircles";
import { CATEGORIES, SIZES } from "../data/data";

export default function Shop() {
  const { products } = useApp();
  const [params, setParams] = useSearchParams();
  const [type, setType] = useState("All");
  const [loc, setLoc] = useState("All");
  const [maxPrice, setMaxPrice] = useState(2500);
  const [sort, setSort] = useState("featured");

  const q = (params.get("q") || "").toLowerCase();
  const cat = params.get("cat") || "All";
  const size = params.get("size") || "All";

  const setParam = (k, v) => {
    const next = new URLSearchParams(params);
    if (!v || v === "All") next.delete(k);
    else next.set(k, v);
    setParams(next);
  };

  const list = products
    .filter((p) => `${p.name} ${p.tagline || ""}`.toLowerCase().includes(q))
    .filter((p) => cat === "All" || p.category === cat)
    .filter((p) => size === "All" || p.size === size)
    .filter((p) => type === "All" || p.plantType === type)
    .filter((p) => loc === "All" || p.location === loc)
    .filter((p) => p.price <= maxPrice);

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  const title =
    cat !== "All"
      ? cat
      : size !== "All"
        ? size
        : q
          ? `Results for "${q}"`
          : "All Products";

  return (
    <>
      <div className="wrap">
        <div className="shop-banner">
          <div>
            <h1>
              Bring <em>life</em>
              <br />
              to your space
            </h1>
            <p>Healthy plants, pots and tools delivered to your door.</p>
          </div>
        </div>
      </div>

      <CategoryCircles />

      <div className="wrap">
        <div className="pills">
          <button
            className={size === "All" ? "pill-btn on" : "pill-btn"}
            onClick={() => setParam("size", "All")}
          >
            All
          </button>
          {SIZES.map((s) => (
            <button
              key={s}
              className={size === s ? "pill-btn on" : "pill-btn"}
              onClick={() => setParam("size", s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="filters">
          <select value={cat} onChange={(e) => setParam("cat", e.target.value)}>
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="All">All plant types</option>
            {["Foliage", "Flowering", "Succulent", "Herb"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <select value={loc} onChange={(e) => setLoc(e.target.value)}>
            <option value="All">Indoor / Outdoor</option>
            <option>Indoor</option>
            <option>Outdoor</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top rated</option>
          </select>
          <label>
            Max ₹{maxPrice}
            <input
              type="range"
              min="50"
              max="2500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(+e.target.value)}
            />
          </label>
        </div>

        <h2 className="sec-title">{title}</h2>
        {list.length === 0 ? (
          <p className="center">No products match your filters.</p>
        ) : (
          <div className="pgrid">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
