import { useParams, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { rupee } from "../data/data";
import Img from "../components/Img";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, addToCart, user } = useApp();
  const nav = useNavigate();
  const p = products.find((x) => x.id === +id);
  if (!p)
    return (
      <p>
        Product not found. <Link to="/shop">Back to shop</Link>
      </p>
    );

  const canBuy = !user || user.role === "customer";
  const off =
    p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
  const related = products
    .filter((x) => x.category === p.category && x.id !== p.id)
    .slice(0, 4);

  return (
    <>
      <div className="detail">
        <Img src={p.image} alt={p.name} className="detail-img" />
        <div className="dinfo">
          {p.bestseller && <span className="tag-inline">BESTSELLER</span>}
          <h1>{p.name}</h1>
          <p className="muted">
            {p.category} • {p.location}
            {p.plantType && p.plantType !== "-" && ` • ${p.plantType}`}
            {p.size && p.size !== "-" && ` • ${p.size}`}
          </p>
          {p.rating && (
            <p className="rating">
              ★ {p.rating} <span className="muted">| {p.reviews} reviews</span>
            </p>
          )}
          <div className="dprice">
            <b>{rupee(p.price)}</b>
            {off > 0 && (
              <>
                <s>{rupee(p.mrp)}</s>
                <span className="off-chip">{off}% OFF</span>
              </>
            )}
          </div>
          {p.tagline && <p>{p.tagline}</p>}
          <h3>Care instructions</h3>
          <p>{p.care}</p>
          <p className={p.stock > 0 ? "ok" : "bad"}>
            {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
          </p>
          {canBuy && (
            <div className="row">
              <button
                className="btn pill"
                disabled={p.stock === 0}
                onClick={() => addToCart(p)}
              >
                Add to cart
              </button>
              <button
                className="btn yellow pill"
                disabled={p.stock === 0}
                onClick={() => {
                  addToCart(p);
                  nav("/cart");
                }}
              >
                Buy now
              </button>
            </div>
          )}
          <p className="muted small-text">
            Free shipping on orders of ₹500 & above • Free replacement • Free
            plant care support
          </p>
          <Link to="/shop" className="btn outline">
            Back to shop
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2 className="sec-title">You may also like</h2>
          <div className="pgrid">
            {related.map((x) => (
              <ProductCard key={x.id} p={x} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
