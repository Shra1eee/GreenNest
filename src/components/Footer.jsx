import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <h4>GreenNest</h4>
          <p>
            Online nursery and gardening services. Plants, pots, soil, tools and
            verified gardeners in one place.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop?cat=Plants">Plants</Link>
          <Link to="/shop?cat=Seeds">Seeds</Link>
          <Link to="/shop?cat=Pots%20%26%20Planters">Pots</Link>
          <Link to="/shop?cat=Soil%20%26%20Potting%20Mix">
            Soil & Potting Mix
          </Link>
          <Link to="/shop?cat=Gardening%20Tools">Garden Tools</Link>
        </div>
        <div>
          <h4>Services</h4>
          <Link to="/services">Garden Services</Link>
          <Link to="/corporate-gifts">Corporate Gifts</Link>
          <Link to="/offers">Offers</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/blog">Blog</Link>
          <Link to="/stores">Locate Store</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
      <div className="wrap foot-bottom">GreenNest – Grow green, live green</div>
    </footer>
  );
}
