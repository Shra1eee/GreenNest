import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { rupee } from "../data/data";
import Img from "./Img";

export default function ProductCard({ p }) {
  const { addToCart, user } = useApp();
  const canBuy = !user || user.role === "customer";
  const off =
    p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

  return (
    <div className="pcard">
      <Link to={`/product/${p.id}`} className="pimg">
        <Img src={p.image} alt={p.name} className="pimg-el" />
        {p.bestseller && <span className="tag best">BESTSELLER</span>}
        {off > 0 && <span className="tag off">{off}% OFF</span>}
        {p.rating && (
          <span className="rate">
            {p.rating} <span className="star">★</span> | {p.reviews}
          </span>
        )}
      </Link>
      <div className="pbody">
        <Link to={`/product/${p.id}`} className="ptitle">
          {p.name}
        </Link>
        <p className="ptag">{p.tagline || `${p.category} • ${p.location}`}</p>
        <div className="pbuy">
          <div className="pprice">
            <b>{rupee(p.price)}</b>
            {off > 0 && <s>{rupee(p.mrp)}</s>}
          </div>
          {canBuy && (
            <button
              className="btn pill"
              disabled={p.stock === 0}
              onClick={() => addToCart(p)}
            >
              {p.stock === 0 ? "Sold Out" : "Add To Cart"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
