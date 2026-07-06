import { Link } from "react-router-dom";

function BundleShowcase() {
  return (
    <section className="px-5 pb-16 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-cyan-300 bg-cyan-50 p-8 shadow-xl dark:border-cyan-400/20 dark:bg-cyan-400/10">
          <p className="font-black text-cyan-600 dark:text-cyan-300">
            Smart Bundle
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
            Watch + Earbuds combo for daily performance.
          </h2>

          <p className="mt-4 text-slate-600 dark:text-slate-300">
            A unique section that makes your project different from normal
            electronics websites.
          </p>

          <Link
            to="/gadgets"
            className="mt-7 inline-block rounded-2xl bg-cyan-400 px-7 py-4 font-black text-slate-950"
          >
            Explore Bundle
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-black text-fuchsia-600 dark:text-fuchsia-300">
              For Gym
            </p>
            <h3 className="mt-3 text-2xl font-black text-slate-950 dark:text-white">
              Fitness Mode Kit
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Smartwatch + sweat resistant earbuds.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-black text-orange-600 dark:text-orange-300">
              For Work
            </p>
            <h3 className="mt-3 text-2xl font-black text-slate-950 dark:text-white">
              Focus Mode Kit
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Headphones + calling smartwatch combo.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-black text-emerald-600 dark:text-emerald-300">
              For Travel
            </p>
            <h3 className="mt-3 text-2xl font-black text-slate-950 dark:text-white">
              Travel Mode Kit
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Speaker + long battery neckband.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-black text-violet-600 dark:text-violet-300">
              For Gaming
            </p>
            <h3 className="mt-3 text-2xl font-black text-slate-950 dark:text-white">
              Gaming Mode Kit
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Low latency neckband for mobile gaming.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BundleShowcase;