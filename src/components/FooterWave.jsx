import { Link } from "react-router-dom";

function FooterWave() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white px-5 py-12 transition duration-300 dark:border-white/10 dark:bg-[#030611] md:px-10">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-[-120px] top-10 h-72 w-72 rounded-full bg-cyan-300/40 blur-[90px] dark:bg-cyan-500/20"></div>
      <div className="pointer-events-none absolute right-[-140px] bottom-0 h-80 w-80 rounded-full bg-blue-300/35 blur-[100px] dark:bg-blue-500/20"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.1fr]">
          {/* Logo Section */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 via-cyan-500 to-blue-700 shadow-xl shadow-cyan-400/30">
                <div className="absolute inset-1 rounded-2xl border border-white/40"></div>
                <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-cyan-200 shadow-lg shadow-cyan-300/70"></div>

                <span className="logo-text text-xl font-black text-white drop-shadow-lg">
                  V
                </span>
              </div>

              <div>
                <h2 className="logo-text text-2xl font-black tracking-wider">
                  <span className="bg-gradient-to-r from-slate-950 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
                    VOL
                  </span>
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(34,211,238,0.35)] dark:from-cyan-300 dark:to-cyan-500 dark:drop-shadow-[0_0_14px_rgba(34,211,238,0.75)]">
                    TERRA
                  </span>
                </h2>

                <p className="mt-1 text-[10px] font-black uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
                  Smart Lifestyle Tech
                </p>
              </div>
            </Link>

            <p className="volterra-para mt-5 max-w-sm font-medium text-slate-700 dark:text-slate-300">
              Discover smartwatches, earbuds, speakers and lifestyle gadgets
              built for work, fitness, travel, gaming and music.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.4l-5-6.5L6.1 21H3l7.3-8.4L2.6 3h6.5l4.5 5.9L18.9 3Zm-1.1 16.2h1.7L8.2 4.7H6.4l11.4 14.5Z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.8 4 12 4 12 4s-3.8 0-6.7.2c-.4.1-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2 9 2 10.8v1.7c0 1.8.2 3.6.2 3.6s.2 1.5.8 2.1c.8.8 1.9.8 2.4.9 1.7.2 6.6.2 6.6.2s3.8 0 6.7-.2c.4-.1 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.8.2-3.6v-1.7c0-1.8-.2-3.6-.2-3.6ZM10 14.8V8.9l5.2 3-5.2 2.9Z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.4 8h4.2v13H.4V8Zm7.1 0h4v1.8h.1c.6-1.1 2-2.2 4.1-2.2 4.4 0 5.2 2.9 5.2 6.6V21h-4.2v-6c0-1.4 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H7.5V8Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-black text-slate-950 dark:text-white">
              Quick Links
            </h3>

            <div className="mt-5 grid gap-3">
              <Link
                to="/"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Home
              </Link>

              <Link
                to="/gadgets"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Gadgets
              </Link>

              <Link
                to="/brand"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Brand Story
              </Link>

              <Link
                to="/support"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Support
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-black text-slate-950 dark:text-white">
              Support
            </h3>

            <div className="mt-5 grid gap-3">
              <a
                href="#"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Order Tracking
              </a>

              <a
                href="#"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Warranty Claim
              </a>

              <a
                href="#"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Return Policy
              </a>

              <a
                href="#"
                className="font-semibold text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                Product Help
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <h3 className="text-xl font-black text-slate-950 dark:text-white">
              Get launch updates
            </h3>

            <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">
              Subscribe for gadget offers, new launches and smart tech updates.
            </p>

            <div className="mt-5 flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-950 outline-none placeholder:text-slate-500 focus:border-cyan-500 dark:border-white/10 dark:bg-slate-950/80 dark:text-white dark:placeholder:text-slate-500"
              />

              <button className="rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-400/30 transition hover:bg-cyan-300">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 dark:border-white/10 md:flex-row md:items-center">
          <p className="font-semibold text-slate-600 dark:text-slate-500">
            © 2026 VOLTERRA. All rights reserved.
          </p>

          <p className="font-black text-slate-800 dark:text-slate-300">
            Smart Tech. Bold Sound. Better Life.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterWave;