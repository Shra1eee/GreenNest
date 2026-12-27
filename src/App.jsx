import { useEffect } from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import Announcement from "./components/Announcement";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingChat from "./components/FloatingChat";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import { useApp } from "./context/AppContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Services from "./pages/Services";
import Orders from "./pages/Orders";
import Auth from "./pages/Auth";
import Info from "./pages/Info";
import VendorDashboard from "./pages/VendorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function Boxed() {
  return (
    <div className="container">
      <Outlet />
    </div>
  );
}

// jump to the top instantly when the page changes
function ScrollTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, search]);
  return null;
}

export default function App() {
  const { toast, products } = useApp();
  const { pathname } = useLocation();

  // load all product photos in the background so every page opens fast
  useEffect(() => {
    products.forEach((p) => {
      if (/^https?:/.test(p.image || "")) {
        const im = new Image();
        im.referrerPolicy = "no-referrer";
        im.src = p.image;
      }
    });
  }, [products.length]);

  return (
    <>
      <ScrollTop />
      <Announcement />
      <Navbar />
      <main>
        <ErrorBoundary key={pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route element={<Boxed />}>
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/services" element={<Services />} />
              <Route path="/login" element={<Auth mode="login" />} />
              <Route path="/register" element={<Auth mode="register" />} />
              <Route path="/blog" element={<Info kind="blog" />} />
              <Route path="/offers" element={<Info kind="offers" />} />
              <Route path="/stores" element={<Info kind="stores" />} />
              <Route
                path="/corporate-gifts"
                element={<Info kind="corporate" />}
              />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute roles={["customer"]}>
                    <Orders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/vendor"
                element={
                  <ProtectedRoute roles={["vendor"]}>
                    <VendorDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<h2>Page not found</h2>} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingChat />
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
