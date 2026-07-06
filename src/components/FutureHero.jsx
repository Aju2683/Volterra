import { Link } from "react-router-dom";

function FutureHero() {
  return (
    <section className="relative overflow-hidden px-5 py-24 transition duration-300 md:px-10">
      {/* Light mode premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-cyan-50 to-fuchsia-50 dark:hidden"></div>

      {/* Dark mode premium background */}
      <div className="absolute inset-0 hidden bg-gradient-to-br from-[#050816] via-[#08111f] to-[#16051f] dark:block"></div>

      {/* Soft glow effects */}
      <div className="absolute left-[-120px] top-20 h-72 w-7220 h-72 w- rounded-full bg-cyan-400/30 blur-3xl soft-pulse"></div>
      <div className="absolute bottom-10 right-[-120px] h-96 w-96 rounded-full bg-fuchsia-500/25 blur-3xl soft-pulse"></div>

      {/* Subtle tech grid pattern */}
      <div className="absolute inset-0 opacity-[0.18] dark:opacity-[0.12]">
        <div className="h-full w-full bg-[linear-gradient(to_right,rgba(34,211,238,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.25)_1px,transparent_1px)] bg-[size:56px_56px]"></div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="inline-block rounded-full border border-cyan-400 bg-cyan-100 px-5 py-2 font-black text-cyan-600 shadow-lg dark:border-cyan-400/40 dark:bg-cyan-400/10 dark:text-cyan-300">
            Futuristic Smart Lifestyle Brand
          </p>

          <h1 className="hero-title-animate mt-6 text-5xl font-black leading-tight text-slate-950 md:text-7xl dark:text-white">
            Gadgets that match your{" "}
           <span className="animated-hero-text">mood</span>,{" "}
           <span className="animated-hero-text animation-delay-1">work</span> and{" "}
           <span className="animated-hero-text animation-delay-2">motion</span>.
          </h1>

          <p className="volterra-para mt-6 max-w-2xl text-lg font-medium text-slate-700 dark:text-slate-300">
            VOLTERRA is a smart electronics experience for fitness, music,
            gaming, travel and everyday performance.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/gadgets"
              className="rounded-2xl bg-cyan-400 px-7 py-4 text-center font-black text-slate-950 shadow-xl transition hover:bg-cyan-300"
            >
              Explore Gadgets
            </Link>

            <Link
              to="/brand"
              className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-center font-black text-slate-950 shadow-xl transition hover:border-cyan-400 hover:text-cyan-600 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              View Brand Story
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <h2 className="text-2xl font-black text-cyan-500 dark:text-cyan-300">
                60%
              </h2>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                Launch Offer
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <h2 className="text-2xl font-black text-cyan-500 dark:text-cyan-300">
                4.9
              </h2>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                User Rating
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <h2 className="text-2xl font-black text-cyan-500 dark:text-cyan-300">
                24H
              </h2>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                Fast Support
              </p>
            </div>
          </div>
        </div>

        <div className="glow-float rounded-[2.5rem] border border-slate-200 bg-white/80 p-6 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
          <div className="relative overflow-hidden rounded-[2rem]">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-fuchsia-500/20"></div>

            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80"
              alt="Volterra premium gadget"
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-cyan-500 dark:text-cyan-300">
                Hero Product
              </p>
              <h2 className="text-2xl font-black text-slate-950 dark:text-white">
                Orbit Max Headphones
              </h2>
            </div>

            <strong className="text-2xl text-cyan-500 dark:text-cyan-300">
              ₹3,499
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FutureHero;