import { Link } from "react-router-dom";
import Art from "./Art";
import { CATEGORY_TILES } from "../data/data";

export default function CategoryCircles({ dark = false }) {
  return (
    <section className={dark ? "cats dark" : "cats"}>
      <div className="wrap cats-row">
        {CATEGORY_TILES.map((t) => (
          <Link to={t.to} key={t.label} className="cat">
            <span className="cat-circle">
              <Art type={t.art} />
            </span>
            <span className="cat-label">{t.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
