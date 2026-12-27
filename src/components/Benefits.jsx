const ICON = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const ITEMS = [
  {
    t: "90-Day Pre-Fertilised Soil",
    svg: (
      <>
        <path d="M6 8h12l1.5 12h-15z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
  {
    t: "Arrives Healthy",
    svg: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z" />
        <path d="M12 14c0-3 2-5 6-5 0 3-2 5-6 5z" />
      </>
    ),
  },
  {
    t: "Free Replacement",
    svg: (
      <>
        <path d="M20 12a8 8 0 1 1-2.3-5.6" />
        <path d="M20 4v5h-5" />
      </>
    ),
  },
  {
    t: "Free Plant Care Support",
    svg: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  },
];

export default function Benefits() {
  return (
    <div className="wrap">
      <div className="benefits">
        {ITEMS.map((b) => (
          <div className="benefit" key={b.t}>
            <span className="b-ico">
              <svg width="28" height="28" viewBox="0 0 24 24" {...ICON}>
                {b.svg}
              </svg>
            </span>
            <span>{b.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
