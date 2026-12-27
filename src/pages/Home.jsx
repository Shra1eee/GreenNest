import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Carousel from "../components/Carousel";
import Benefits from "../components/Benefits";
import CategoryCircles from "../components/CategoryCircles";
import ProductCard from "../components/ProductCard";
import Img from "../components/Img";
import { SERVICES, rupee } from "../data/data";

function Section({ title, to, items }) {
  if (items.length === 0) return null;
  return (
    <section className="section wrap">
      <h2 className="sec-title">{title}</h2>
      <div className="pgrid">
        {items.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
      <div className="center">
        <Link to={to} className="btn outline pill">
          View all
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const { products } = useApp();
  const easy = products
    .filter((p) => p.category === "Plants" && p.bestseller)
    .slice(0, 4);
  const hanging = products
    .filter((p) => p.size === "Hanging Plants")
    .slice(0, 8);
  const large = products
    .filter((p) => ["Large", "XL"].includes(p.size))
    .slice(0, 4);
  const pots = products
    .filter((p) => p.category === "Pots & Planters")
    .slice(0, 4);
  const soil = products
    .filter((p) => p.category === "Soil & Potting Mix")
    .slice(0, 4);
  const combos = products.filter((p) => p.size === "Combos").slice(0, 8);

  return (
    <>
      <Carousel />
      <Benefits />
      <CategoryCircles dark />

      <Section title="Easy-Care Plants" to="/shop?cat=Plants" items={easy} />

      <div className="wrap">
        <div className="promo">
          <div>
            <h2>Gardening made easy</h2>
            <p>
              Book a verified gardener for home gardening, lawn care and
              pruning, starting at {rupee(599)}.
            </p>
          </div>
          <Link to="/services" className="btn yellow pill">
            Book a Gardener
          </Link>
        </div>
      </div>

      <Section
        title="Hanging Plants & Planters"
        to="/shop?size=Hanging%20Plants"
        items={hanging}
      />
      <Section title="Large & XL Plants" to="/shop?cat=Plants" items={large} />
      <Section
        title="Pots & Planters"
        to="/shop?cat=Pots%20%26%20Planters"
        items={pots}
      />
      <Section
        title="Soil & Potting Mix"
        to="/shop?cat=Soil%20%26%20Potting%20Mix"
        items={soil}
      />
      <Section title="Combos & Gifting" to="/shop?size=Combos" items={combos} />

      <section className="section wrap">
        <h2 className="sec-title">Garden Services</h2>
        <div className="grid">
          {SERVICES.map((s) => (
            <div className="card" key={s.id}>
              <Img src={s.image} alt={s.name} className="card-img" />
              <h3>{s.name}</h3>
              <p className="muted">{s.desc}</p>
              <p className="price">{rupee(s.price)}</p>
              <Link to="/services" className="btn">
                Book now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
