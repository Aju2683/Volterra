import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useGadget } from "../context/GadgetContext.jsx";

function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart, wishlist, theme, toggleTheme } = useGadget();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/gadgets", label: "Gadgets" },
    { path: "/brand", label: "Brand" },
    { path: "/support", label: "Support" },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-black transition ${
      isActive
        ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/30"
        : "text-slate-700 hover:bg-cyan-50 hover:text-cyan-600 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-cyan-300"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 shadow-lg shadow-slate-200/40 backdrop-blur-2xl dark:border-white/10 dark:bg-[#070b18]/85 dark:shadow-black/30">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 md:px-10">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 via-cyan-500 to-blue-700 shadow-xl shadow-cyan-400/30">
             <div className="absolute inset-1 rounded-2xl border border-white/40"></div>

             <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-cyan-200 shadow-lg shadow-cyan-300/70"></div>

             <span className="logo-text text-xl font-black text-white drop-shadow-lg">
               V
            </span>
         </div>

          <div className="leading-none">
            <h1 className="logo-text text-2xl font-black tracking-wider">
              <span className="bg-gradient-to-r from-slate-950 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
                VOL
              </span>
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(34,211,238,0.35)] dark:from-cyan-300 dark:to-cyan-500 dark:drop-shadow-[0_0_14px_rgba(34,211,238,0.75)]">
                TERRA
              </span>
            </h1>

            <p className="mt-1 hidden text-[10px] font-black uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400 sm:block">
              Smart Lifestyle Tech
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center rounded-full border border-slate-200 bg-white/70 p-1 shadow-inner dark:border-white/10 dark:bg-white/5 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/signin"
            className="rounded-full px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-100 hover:text-cyan-600 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-cyan-300"
          >
            Login
          </NavLink>

          <NavLink
            to="/create-account"
            className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-400/30 transition hover:bg-cyan-300"
          >
            Sign Up
          </NavLink>

          <button
            onClick={toggleTheme}
            className="rounded-full border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>

          <button className="relative rounded-full border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-fuchsia-400 hover:text-fuchsia-600 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-fuchsia-400 dark:hover:text-fuchsia-300">
            ♡ {wishlistCount}
          </button>

          <button className="relative rounded-full border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300">
            🛒 {cartCount}
          </button>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-xl font-black text-slate-950 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white lg:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-5 py-5 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#070b18]/95 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <NavLink
                to="/signin"
                onClick={closeMenu}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-center font-black text-slate-800 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                Login
              </NavLink>

              <NavLink
                to="/create-account"
                onClick={closeMenu}
                className="rounded-2xl bg-cyan-400 px-5 py-3 text-center font-black text-slate-950 shadow-lg shadow-cyan-400/30"
              >
                Sign Up
              </NavLink>

              <button
                onClick={toggleTheme}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-black text-slate-800 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                {theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-black text-slate-800 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white">
                  ♡ {wishlistCount}
                </button>

                <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-black text-slate-800 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white">
                  🛒 {cartCount}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default TopNav;