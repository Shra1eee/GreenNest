import { Link } from "react-router-dom";

// Replace with your number: country code + number, no "+" or spaces
const WHATSAPP_NUMBER = "919999999999";

export default function FloatingChat() {
  return (
    <div className="floaters">
      <Link to="/shop" className="smart">
        Start Smart Shopping ›
      </Link>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="wa"
        aria-label="Chat on WhatsApp"
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
      </a>
    </div>
  );
}
