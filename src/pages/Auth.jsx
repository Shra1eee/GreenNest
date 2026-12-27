import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Auth({ mode }) {
  const { login, register, notify } = useApp();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from; // "/cart" or "/services" when the visitor came from there
  const isLogin = mode === "login";
  const [f, setF] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setErr("");
    if (!/\S+@\S+\.\S+/.test(f.email)) return setErr("Enter a valid email");
    if (f.password.length < 6)
      return setErr("Password must be at least 6 characters");
    if (!isLogin && !f.name.trim()) return setErr("Enter your name");

    const res = isLogin ? login(f.email, f.password) : register(f);
    if (res.pending) {
      notify("Registered! Wait for admin approval.");
      return nav("/login");
    }
    if (res.error) return setErr(res.error);

    // go to the right page for each role
    const role = res.user.role;
    nav(
      role === "admin" ? "/admin" : role === "vendor" ? "/vendor" : from || "/",
    );
  };

  return (
    <form className="panel auth" onSubmit={submit}>
      <h2>{isLogin ? "Login" : "Create account"}</h2>
      {from === "/cart" && (
        <p className="muted small-text">
          Log in to place your order. Your cart is saved.
        </p>
      )}
      {from === "/services" && (
        <p className="muted small-text">Log in to book a gardener service.</p>
      )}
      {!isLogin && (
        <input
          placeholder="Full name / Nursery name"
          value={f.name}
          onChange={set("name")}
        />
      )}
      <input placeholder="Email" value={f.email} onChange={set("email")} />
      <input
        type="password"
        placeholder="Password"
        value={f.password}
        onChange={set("password")}
      />
      {!isLogin && (
        <select value={f.role} onChange={set("role")}>
          <option value="customer">Customer</option>
          <option value="vendor">Nursery / Gardener (needs approval)</option>
        </select>
      )}
      {err && <p className="bad">{err}</p>}
      <button className="btn">{isLogin ? "Login" : "Sign up"}</button>
      <p>
        {isLogin ? (
          <>
            New here?{" "}
            <Link to="/register" state={loc.state}>
              Sign up
            </Link>
          </>
        ) : (
          <>
            Have an account?{" "}
            <Link to="/login" state={loc.state}>
              Login
            </Link>
          </>
        )}
      </p>
      {isLogin && (
        <p className="muted small-text">
          Demo: admin@greennest.com / admin123 • vendor@greennest.com /
          vendor123
        </p>
      )}
    </form>
  );
}
