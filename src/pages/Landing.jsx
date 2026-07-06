import FutureHero from "../components/FutureHero.jsx";
import GadgetCard from "../components/GadgetCard.jsx";
import BundleShowcase from "../components/BundleShowcase.jsx";
import { gadgets } from "../data/gadgetData.js";
import { Link } from "react-router-dom";

function Landing() {
  const featured = gadgets.slice(0, 4);

  return (
    <main>
      <FutureHero />

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-black text-cyan-600 dark:text-cyan-300">
                Featured Tech
              </p>

              <h2 className="mt-2 text-4xl font-black text-slate-950 md:text-5xl dark:text-white">
                Smart picks for every lifestyle
              </h2>

              <p className="volterra-para mt-3 max-w-2xl text-base font-medium text-slate-700 dark:text-slate-400">
                Explore a collection designed for work, travel, gaming, music
                and fitness.
              </p>
            </div>

            <Link
              to="/gadgets"
              className="font-black text-cyan-600 hover:text-cyan-500 dark:text-cyan-300 dark:hover:text-cyan-200"
            >
              View All Gadgets →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((gadget) => (
              <GadgetCard key={gadget.id} gadget={gadget} />
            ))}
          </div>
        </div>
      </section>

      <BundleShowcase />
    </main>
  );
}

export default Landing;