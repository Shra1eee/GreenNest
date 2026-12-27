# GreenNest

> An online nursery and gardening services platform where people can buy plants, pots, soil and tools, and book verified gardeners, all in one place.

**Live demo:** https://greennest-online-nursery.netlify.app/

Built as the Frontend Development internship project for Unified Mentor.

## Features

**Customer**

- Browse and search plants, seeds, pots, soil and gardening tools
- Filters: category, size, plant type, indoor/outdoor, price range, and sorting
- Product page with care instructions, ratings, offers and related products
- Cart and Cash on Delivery checkout with an "Order placed" confirmation (guest checkout, no login needed)
- Book gardener services (home gardening, lawn maintenance, pruning) with date and time slot, and a "Booking confirmed" message
- Order and booking history, service ratings, and complaints

**Vendor (nursery / gardener)**

- Registration with admin approval
- Manage product price and stock, add or remove products
- Confirm and deliver orders, accept, reject or complete service bookings
- Earnings summary

**Admin**

- Approve vendors, manage products
- Monitor all orders and bookings, resolve complaints
- Analytics: customers, vendors, orders, bookings, revenue and booking completion rate

**Design**

- Responsive, mobile-first layout inspired by modern plant stores
- Home page with offers ticker, hero carousel, category circles and product badges
- Light and dark mode
- Photos load with an illustration placeholder, with error handling on every page

## Tech Stack

- Frontend: React (Vite), React Router, plain CSS
- State and data: React Context with browser `localStorage` (no backend yet)
- Deployment: Netlify
- Planned backend: Node.js, Express, MongoDB

## Getting Started

### Prerequisites

- Node.js 18 or newer (Node 20 recommended)
- npm

### Installation

```bash
git clone https://github.com/YOUR-USERNAME/greennest.git
cd greennest
npm install
npm run dev
```

## Environment Variables

None needed. The app runs fully in the browser, and its sample data lives in `src/data/data.js`.

## Usage

1. Run `npm run dev` and open http://localhost:5173
2. Browse the shop, add plants to the cart and place an order, or book a gardener from the Services page
3. Log in to try the dashboards (demo accounts only):

| Role     | Email                | Password  |
| -------- | -------------------- | --------- |
| Admin    | admin@greennest.com  | admin123  |
| Vendor   | vendor@greennest.com | vendor123 |
| Customer | Sign up on the site  | Your own  |

## Screenshots

| Home               | Shop               |
| ------------------ | ------------------ |
| ![home.page.png](https://github.com/Shra1eee/GreenNest/blob/d072ef3a4b622d3774f630558a07ac4f554ed594/home.png) |
Shop               |
| -----------------|
| ![shop.png](https://github.com/Shra1eee/GreenNest/blob/e48ba28f1b6068be1ca301f2410ed9414d64704e/shop.png) |

| Cart               | 
| ------------------ | 
| ![cart.png](https://github.com/Shra1eee/GreenNest/blob/8b66482534ab922e18e0055d506bb09b222bd35c/cart.png) | 
Dark mode            |
| -----------------  | 
| ![dark.mode.png](https://github.com/Shra1eee/GreenNest/blob/fb22c928beb46528bed296c2ac7c8011caf163d3/DarkModeSection.png) |

## Folder Structure

```
greennest/
├── public/
│   ├── images/          # hero and product pictures
│   └── _redirects       # Netlify routing fix
├── src/
│   ├── components/      # Navbar, ProductCard, Carousel, Footer, ...
│   ├── context/         # AppContext (cart, orders, bookings, auth)
│   ├── data/            # products, services, categories
│   ├── pages/           # Home, Shop, Cart, Services, dashboards, ...
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── docs/                #screenshots
├── index.html
└── README.md
```

## Deployment

The site is deployed on Netlify from this repository.

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` contains `/* /index.html 200` so React Router pages work after a refresh

## Limitations and Future Work

- Data is stored per browser, so orders on one device do not appear on another
- Planned: Node.js and Express API with MongoDB, online payments, AI plant care recommendations, a gardening blog and community forum, and a mobile app

Some plant photos are from Wikimedia Commons (CC licenses).

## Contributing

Pull requests are welcome.
For big changes, open an issue first.

## License

This project is created for educational purposes only as part of an internship program.

## Author

**Shravani Sagvekar**

- Frontend Development Internship
- Deployed on Netlify
- Live demo: https://greennest-online-nursery.netlify.app/
