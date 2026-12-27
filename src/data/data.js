export { PRODUCTS } from "./products";

export const rupee = (n) => "₹" + Number(n).toLocaleString("en-IN");

export const CATEGORIES = [
  "Plants",
  "Seeds",
  "Pots & Planters",
  "Soil & Potting Mix",
  "Gardening Tools",
];
export const PLANT_TYPES = ["Foliage", "Flowering", "Succulent", "Herb", "-"];
export const SIZES = [
  "Small",
  "Medium",
  "Large",
  "XL",
  "Combos",
  "Hanging Plants",
];

export const SERVICES = [
  {
    id: "s1",
    name: "Home Gardening",
    price: 799,
    image: "/images/home-gardening.jpg",
    desc: "Setup and upkeep of your home garden, balcony or terrace.",
  },
  {
    id: "s2",
    name: "Lawn Maintenance",
    price: 999,
    image: "/images/lawn-maintenance.jpg",
    desc: "Mowing, edging, weeding and lawn feeding.",
  },
  {
    id: "s3",
    name: "Plant Care & Pruning",
    price: 599,
    image: "/images/plant-pruning.jpg",
    desc: "Expert pruning, repotting and plant health check.",
  },
];

export const TIME_SLOTS = ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"];

// Circles shown on Home and Shop
export const CATEGORY_TILES = [
  { label: "Plants", to: "/shop?cat=Plants", art: "money-plant" },
  { label: "Seeds", to: "/shop?cat=Seeds", art: "marigold-seeds" },
  { label: "Pots", to: "/shop?cat=Pots%20%26%20Planters", art: "ceramic-pot" },
  {
    label: "Soil & Mixes",
    to: "/shop?cat=Soil%20%26%20Potting%20Mix",
    art: "garden-soil",
  },
  {
    label: "Garden Tools",
    to: "/shop?cat=Gardening%20Tools",
    art: "garden-trowel",
  },
  {
    label: "Hanging Plants",
    to: "/shop?size=Hanging%20Plants",
    art: "hanging-planter",
  },
  { label: "Combos & Gifting", to: "/shop?size=Combos", art: "snake-plant" },
  { label: "Garden Services", to: "/services", art: "lawn-maintenance" },
];
