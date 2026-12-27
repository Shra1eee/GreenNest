import { useEffect, useRef, useState } from "react";
import Art from "./Art";
import { PRODUCTS, SERVICES } from "../data/data";

// maps each photo URL to its illustration
const ART_BY_SRC = Object.fromEntries(
  [...PRODUCTS, ...SERVICES].filter((x) => x.art).map((x) => [x.image, x.art]),
);

function ImgInner({ src, alt, className, art }) {
  const isData = (src || "").startsWith("data:");
  // uploaded photos (data:) need no network, so they are ready straight away
  const [state, setState] = useState(
    !src ? "failed" : isData ? "ready" : "loading",
  );
  const [tries, setTries] = useState(0);
  const ref = useRef(null);

  // catch photos that finished loading before React was listening
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth > 0) setState("ready");
  }, [tries]);

  const key =
    art ||
    ART_BY_SRC[src] ||
    (isData ? "default" : (src || "").split("/").pop().split(".")[0]);
  const url =
    src && tries ? `${src}${src.includes("?") ? "&" : "?"}retry=${tries}` : src;

  const onError = () => {
    // online photos: try again twice before giving up
    if (tries < 2 && /^https?:/.test(src || "")) {
      setTimeout(() => setTries((t) => t + 1), 1500 * (tries + 1));
    } else {
      setState("failed");
    }
  };

  return (
    <div className={`imgbox ${className}`} role="img" aria-label={alt}>
      {state !== "ready" && (
        <div className="imgbox-art">
          <Art type={key} />
        </div>
      )}
      {state !== "failed" && (
        <img
          ref={ref}
          src={url}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className={state === "ready" ? "ready" : ""}
          onLoad={() => setState("ready")}
          onError={onError}
        />
      )}
    </div>
  );
}

// a new picture always starts fresh
export default function Img(props) {
  const s = props.src || "";
  return <ImgInner key={`${s.length}-${s.slice(-60)}`} {...props} />;
}
