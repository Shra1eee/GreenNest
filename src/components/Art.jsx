const rad = (d) => (d * Math.PI) / 180;
const green = ["#2e7d32", "#388e3c", "#43a047"];

function Leaves({ cx, cy, items, fill }) {
  return (
    <g>
      {items.map(([a, len, w], i) => {
        const mx = cx + (Math.sin(rad(a)) * len) / 2;
        const my = cy - (Math.cos(rad(a)) * len) / 2;
        const f = Array.isArray(fill) ? fill[i % fill.length] : fill;
        return (
          <ellipse
            key={i}
            cx={mx}
            cy={my}
            rx={w / 2}
            ry={len / 2}
            transform={`rotate(${a} ${mx} ${my})`}
            fill={f}
          />
        );
      })}
    </g>
  );
}

function Pot({ x = 150, y = 148, w = 90, color = "#c2703d" }) {
  const h = w * 0.7;
  return (
    <g>
      <ellipse cx={x} cy={y + h + 4} rx={w * 0.55} ry="6" fill="#0000001a" />
      <path
        d={`M${x - w / 2} ${y} h${w} l${-w * 0.15} ${h} h${-w * 0.7} z`}
        fill={color}
      />
      <rect
        x={x - w / 2 - 4}
        y={y - 8}
        width={w + 8}
        height="16"
        rx="5"
        fill={color}
      />
      <rect
        x={x - w / 2 - 4}
        y={y - 8}
        width={w + 8}
        height="16"
        rx="5"
        fill="#00000022"
      />
    </g>
  );
}

function Seeds({ color, tomato }) {
  return (
    <g>
      <rect
        x="95"
        y="30"
        width="110"
        height="160"
        rx="8"
        fill="#fff"
        stroke="#cfd8dc"
      />
      <rect x="95" y="30" width="110" height="36" rx="8" fill={color} />
      <rect x="95" y="52" width="110" height="14" fill={color} />
      {tomato ? (
        <g>
          <circle cx="150" cy="115" r="26" fill="#e53935" />
          <ellipse cx="150" cy="92" rx="12" ry="5" fill="#2e7d32" />
          <rect x="148" y="84" width="4" height="10" fill="#2e7d32" />
        </g>
      ) : (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <ellipse
              key={i}
              cx="150"
              cy="97"
              rx="8"
              ry="15"
              transform={`rotate(${45 * i} 150 115)`}
              fill={color}
            />
          ))}
          <circle cx="150" cy="115" r="9" fill="#6d4c41" />
        </g>
      )}
      {[
        [115, 170],
        [135, 176],
        [158, 170],
        [178, 176],
        [190, 168],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="4" ry="2.5" fill="#6d4c41" />
      ))}
    </g>
  );
}

// Bag of soil with a heap beside it
function Soil({ heap, dark, band, l1, l2 }) {
  return (
    <g>
      <ellipse cx="150" cy="206" rx="112" ry="8" fill="#0000001a" />
      <path
        d="M26 204 Q58 152 100 180 Q142 126 184 174 Q228 142 274 204 z"
        fill={heap}
      />
      {[
        [62, 196],
        [100, 198],
        [148, 188],
        [192, 198],
        [230, 192],
        [256, 202],
        [44, 200],
        [270, 202],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill={dark} opacity=".55" />
      ))}
      <path
        d="M108 52 h84 l10 22 v118 a8 8 0 0 1 -8 8 h-88 a8 8 0 0 1 -8 -8 v-118 z"
        fill="#fff"
        stroke="#cfd8dc"
      />
      <rect x="102" y="48" width="96" height="14" rx="5" fill={band} />
      <rect x="114" y="92" width="72" height="62" rx="8" fill={band} />
      <text
        x="150"
        y="119"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#fff"
        fontFamily="Arial, sans-serif"
      >
        {l1}
      </text>
      <text
        x="150"
        y="137"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#fff"
        fontFamily="Arial, sans-serif"
      >
        {l2}
      </text>
      <circle cx="150" cy="172" r="9" fill={heap} />
    </g>
  );
}

function Shears() {
  return (
    <g strokeLinecap="round" fill="none">
      <line
        x1="150"
        y1="125"
        x2="118"
        y2="45"
        stroke="#90a4ae"
        strokeWidth="11"
      />
      <line
        x1="150"
        y1="125"
        x2="182"
        y2="45"
        stroke="#b0bec5"
        strokeWidth="11"
      />
      <line
        x1="150"
        y1="125"
        x2="112"
        y2="182"
        stroke="#c62828"
        strokeWidth="12"
      />
      <line
        x1="150"
        y1="125"
        x2="188"
        y2="182"
        stroke="#c62828"
        strokeWidth="12"
      />
      <circle cx="104" cy="196" r="15" stroke="#c62828" strokeWidth="8" />
      <circle cx="196" cy="196" r="15" stroke="#c62828" strokeWidth="8" />
      <circle cx="150" cy="125" r="7" fill="#37474f" />
    </g>
  );
}

const SCENES = {
  default: {
    bg: "#e8f5e9",
    draw: () => (
      <>
        <Leaves
          cx={150}
          cy={148}
          fill={green}
          items={[
            [-40, 80, 30],
            [-15, 100, 30],
            [15, 100, 30],
            [40, 80, 30],
          ]}
        />
        <Pot />
      </>
    ),
  },
  "snake-plant": {
    bg: "#e3f2e6",
    draw: () => (
      <>
        <Leaves
          cx={150}
          cy={148}
          fill={["#2e6b3a", "#3d8450", "#2e6b3a"]}
          items={[
            [-14, 105, 20],
            [-6, 135, 22],
            [0, 115, 22],
            [7, 140, 22],
            [15, 100, 20],
          ]}
        />
        <Pot color="#8d6e63" />
      </>
    ),
  },
  "money-plant": {
    bg: "#e8f5e9",
    draw: () => (
      <>
        <Leaves
          cx={150}
          cy={148}
          fill={["#4caf50", "#66bb6a", "#388e3c"]}
          items={[
            [-75, 60, 30],
            [-50, 80, 34],
            [-25, 95, 34],
            [0, 100, 34],
            [25, 95, 34],
            [50, 80, 34],
            [75, 60, 30],
          ]}
        />
        <Pot color="#5b7fa6" />
      </>
    ),
  },
  rose: {
    bg: "#fdecef",
    draw: () => (
      <>
        <Leaves
          cx={150}
          cy={148}
          fill={green}
          items={[
            [-60, 40, 18],
            [60, 40, 18],
            [-35, 50, 18],
            [35, 50, 18],
          ]}
        />
        {[
          [-30, 95],
          [0, 115],
          [28, 90],
        ].map(([a, l], i) => {
          const x = 150 + Math.sin(rad(a)) * l;
          const y = 148 - Math.cos(rad(a)) * l;
          return (
            <g key={i}>
              <line
                x1="150"
                y1="148"
                x2={x}
                y2={y}
                stroke="#2e7d32"
                strokeWidth="4"
              />
              <circle cx={x} cy={y} r="19" fill="#c62828" />
              <circle cx={x} cy={y} r="12" fill="#e53935" />
              <circle cx={x} cy={y} r="5" fill="#8e0000" />
            </g>
          );
        })}
        <Pot color="#c2703d" />
      </>
    ),
  },
  hibiscus: {
    bg: "#fff0f3",
    draw: () => (
      <>
        <Leaves
          cx={150}
          cy={148}
          fill={green}
          items={[
            [-45, 70, 34],
            [-15, 85, 34],
            [15, 85, 34],
            [45, 70, 34],
          ]}
        />
        <line
          x1="150"
          y1="148"
          x2="150"
          y2="80"
          stroke="#2e7d32"
          strokeWidth="4"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx="150"
            cy="48"
            rx="19"
            ry="26"
            transform={`rotate(${72 * i} 150 70)`}
            fill="#e91e63"
          />
        ))}
        <circle cx="150" cy="70" r="7" fill="#ffd54f" />
        <Pot color="#b0603a" />
      </>
    ),
  },
  "aloe-vera": {
    bg: "#e0f2f1",
    draw: () => (
      <>
        <Leaves
          cx={150}
          cy={148}
          fill={["#7cb99a", "#66a888", "#86c5a5"]}
          items={[
            [-62, 80, 22],
            [-38, 98, 24],
            [-13, 108, 24],
            [13, 108, 24],
            [38, 98, 24],
            [62, 80, 22],
          ]}
        />
        <Pot color="#d4a373" />
      </>
    ),
  },
  tulsi: {
    bg: "#eaf5e4",
    draw: () => (
      <>
        <Leaves
          cx={150}
          cy={148}
          fill={["#558b2f", "#689f38", "#7cb342"]}
          items={[
            [-75, 50, 30],
            [-55, 65, 32],
            [-35, 80, 34],
            [-15, 90, 34],
            [8, 92, 34],
            [28, 82, 34],
            [48, 68, 32],
            [70, 52, 30],
          ]}
        />
        <Pot color="#a1665e" />
      </>
    ),
  },
  "marigold-seeds": { bg: "#fff4e0", draw: () => <Seeds color="#fb8c00" /> },
  "tomato-seeds": {
    bg: "#ffebee",
    draw: () => <Seeds color="#e53935" tomato />,
  },

  // ---- soil & potting mix ----
  cocopeat: {
    bg: "#f6ece0",
    draw: () => (
      <Soil heap="#8b5a2b" dark="#5d3a1a" band="#8d6e63" l1="COCO" l2="PEAT" />
    ),
  },
  "garden-soil": {
    bg: "#efe6df",
    draw: () => (
      <Soil
        heap="#4e342e"
        dark="#2b1a15"
        band="#5d4037"
        l1="GARDEN"
        l2="SOIL MIX"
      />
    ),
  },
  "red-soil": {
    bg: "#fbe9e4",
    draw: () => (
      <Soil
        heap="#b5472f"
        dark="#7a2a1a"
        band="#a63d2a"
        l1="GARDEN"
        l2="RED SOIL"
      />
    ),
  },
  perlite: {
    bg: "#eef2f5",
    draw: () => (
      <Soil
        heap="#f1f1ee"
        dark="#b0bec5"
        band="#78909c"
        l1="PERLITE"
        l2="1 KG"
      />
    ),
  },
  "peat-moss": {
    bg: "#efe9e4",
    draw: () => (
      <Soil heap="#3e2c23" dark="#1f1511" band="#4e3b31" l1="PEAT" l2="MOSS" />
    ),
  },
  vermicompost: {
    bg: "#e8f1e4",
    draw: () => (
      <Soil
        heap="#2f2118"
        dark="#150e09"
        band="#3e7a3a"
        l1="VERMI"
        l2="COMPOST"
      />
    ),
  },
  "succulent-mix": {
    bg: "#fdf1e0",
    draw: () => (
      <Soil heap="#a1887f" dark="#ffffff" band="#c0803f" l1="CACTUS" l2="MIX" />
    ),
  },

  "ceramic-pot": {
    bg: "#f3e9dc",
    draw: () => (
      <>
        <ellipse cx="150" cy="212" rx="75" ry="7" fill="#0000001a" />
        <path d="M85 80 h130 l-20 120 h-90 z" fill="#d7a86e" />
        <rect x="78" y="62" width="144" height="22" rx="8" fill="#c9924f" />
        <ellipse cx="150" cy="66" rx="68" ry="8" fill="#5d4037" />
        <path
          d="M92 120 h116 M96 150 h108"
          stroke="#fff"
          strokeWidth="6"
          opacity=".5"
        />
        <Leaves
          cx={150}
          cy={66}
          fill={green}
          items={[
            [-30, 40, 18],
            [0, 50, 18],
            [30, 40, 18],
          ]}
        />
      </>
    ),
  },
  "hanging-planter": {
    bg: "#e6f0fa",
    draw: () => (
      <>
        <line
          x1="150"
          y1="0"
          x2="98"
          y2="105"
          stroke="#8d6e63"
          strokeWidth="3"
        />
        <line
          x1="150"
          y1="0"
          x2="202"
          y2="105"
          stroke="#8d6e63"
          strokeWidth="3"
        />
        <Leaves
          cx={150}
          cy={105}
          fill={green}
          items={[
            [-55, 50, 24],
            [-25, 65, 26],
            [0, 70, 26],
            [25, 65, 26],
            [55, 50, 24],
          ]}
        />
        <path d="M92 105 h116 a58 58 0 0 1 -116 0 z" fill="#b5651d" />
        <ellipse cx="108" cy="182" rx="9" ry="20" fill="#43a047" />
        <ellipse cx="192" cy="182" rx="9" ry="20" fill="#43a047" />
        <ellipse cx="150" cy="192" rx="9" ry="22" fill="#388e3c" />
      </>
    ),
  },
  "pruning-shears": { bg: "#eceff1", draw: () => <Shears /> },
  "garden-trowel": {
    bg: "#efebe9",
    draw: () => (
      <g transform="rotate(-30 150 112)">
        <rect x="140" y="150" width="20" height="62" rx="10" fill="#6d4c41" />
        <rect x="145" y="135" width="10" height="18" fill="#78909c" />
        <path
          d="M150 137 C120 110 125 50 150 28 C175 50 180 110 150 137 z"
          fill="#90a4ae"
        />
      </g>
    ),
  },
  "home-gardening": {
    bg: "#e1f5fe",
    draw: () => (
      <>
        <rect y="165" width="300" height="60" fill="#81c784" />
        <rect x="100" y="95" width="100" height="75" fill="#fff8e1" />
        <polygon points="88,97 150,50 212,97" fill="#c0392b" />
        <rect x="136" y="125" width="28" height="45" fill="#8d6e63" />
        <rect x="110" y="110" width="20" height="18" fill="#90caf9" />
        <rect x="170" y="110" width="20" height="18" fill="#90caf9" />
        <rect x="52" y="130" width="8" height="40" fill="#6d4c41" />
        <circle cx="56" cy="120" r="26" fill="#2e7d32" />
        <rect x="226" y="165" width="18" height="14" rx="3" fill="#c2703d" />
        <circle cx="235" cy="158" r="14" fill="#388e3c" />
      </>
    ),
  },
  "lawn-maintenance": {
    bg: "#e1f5fe",
    draw: () => (
      <>
        <circle cx="250" cy="45" r="20" fill="#ffd54f" />
        <rect y="105" width="300" height="120" fill="#66bb6a" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={i * 50}
            y="105"
            width="25"
            height="120"
            fill="#5cb260"
          />
        ))}
        <rect x="110" y="130" width="80" height="34" rx="8" fill="#e53935" />
        <rect x="170" y="118" width="26" height="16" rx="4" fill="#b71c1c" />
        <line
          x1="115"
          y1="132"
          x2="80"
          y2="95"
          stroke="#455a64"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="125" cy="170" r="14" fill="#37474f" />
        <circle cx="180" cy="170" r="14" fill="#37474f" />
        <circle cx="125" cy="170" r="5" fill="#b0bec5" />
        <circle cx="180" cy="170" r="5" fill="#b0bec5" />
      </>
    ),
  },
  "plant-pruning": {
    bg: "#f1f8e9",
    draw: () => (
      <>
        <Leaves
          cx={85}
          cy={150}
          fill={green}
          items={[
            [-35, 70, 26],
            [-10, 90, 26],
            [15, 85, 26],
            [40, 65, 26],
          ]}
        />
        <Pot x={85} y={150} w={70} color="#c2703d" />
        <g transform="translate(130 25) scale(.6)">
          <Shears />
        </g>
      </>
    ),
  },
};

export default function Art({ type }) {
  const s = SCENES[type] || SCENES.default;
  return (
    <svg
      viewBox="0 0 300 225"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="300" height="225" fill={s.bg} />
      {s.draw()}
    </svg>
  );
}
