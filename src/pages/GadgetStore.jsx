import { useEffect, useMemo, useState } from "react";
import GadgetCard from "../components/GadgetCard.jsx";
import SmartFilter from "../components/SmartFilter.jsx";
import PageLoader from "../components/PageLoader.jsx";
import { gadgets } from "../data/gadgetData.js";

function GadgetStore() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [mood, setMood] = useState("All");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  const filteredGadgets = useMemo(() => {
    return gadgets
      .filter((gadget) => {
        const searchMatch =
          gadget.name.toLowerCase().includes(search.toLowerCase()) ||
          gadget.type.toLowerCase().includes(search.toLowerCase()) ||
          gadget.mood.toLowerCase().includes(search.toLowerCase());

        const typeMatch = type === "All" || gadget.type === type;
        const moodMatch = mood === "All" || gadget.mood === mood;

        return searchMatch && typeMatch && moodMatch;
      })
      .sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        if (sort === "rating") return b.rating - a.rating;

        return 0;
      });
  }, [search, type, mood, sort]);

  return (
    <main className="relative isolate min-h-screen overflow-hidden px-5 py-12 transition duration-300 md:px-10">
      {/* Main background */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-gradient-to-br from-white via-cyan-50 to-pink-50 dark:from-[#050816] dark:via-[#08111f] dark:to-[#19051f]"></div>

      {/* Left blue shade */}
      <div className="pointer-events-none absolute left-[-160px] top-10 -z-20 h-[420px] w-[420px] rounded-full bg-cyan-300/60 blur-[90px] dark:bg-cyan-500/35"></div>

      {/* Right pink shade */}
      <div className="pointer-events-none absolute right-[-180px] top-40 -z-20 h-[480px] w-[480px] rounded-full bg-fuchsia-300/60 blur-[100px] dark:bg-fuchsia-500/35"></div>

      {/* Bottom extra blue shade */}
      <div className="pointer-events-none absolute bottom-[-160px] left-[35%] -z-20 h-[360px] w-[360px] rounded-full bg-sky-300/40 blur-[90px] dark:bg-blue-500/25"></div>

      {/* Light grid / dark grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22] dark:opacity-[0.13]">
        <div className="h-full w-full bg-[linear-gradient(to_right,rgba(34,211,238,0.30)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.30)_1px,transparent_1px)] bg-[size:56px_56px]"></div>
      </div>

      <section className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="font-black text-cyan-600 dark:text-cyan-300">
            Smart Product Finder
          </p>

          <h1 className="mt-2 text-4xl font-black text-slate-950 md:text-6xl dark:text-white">
            Find your perfect gadget
          </h1>

          <p className="volterra-para mt-3 max-w-2xl font-semibold text-slate-700 dark:text-slate-300">
            Search by product, filter by category, filter by lifestyle mood and
            sort by price or rating.
          </p>
        </div>

        <SmartFilter
          search={search}
          setSearch={setSearch}
          type={type}
          setType={setType}
          mood={mood}
          setMood={setMood}
          sort={sort}
          setSort={setSort}
        />

        {loading ? (
          <PageLoader />
        ) : filteredGadgets.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-12 text-center shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <h2 className="text-3xl font-black text-slate-950 dark:text-white">
              No gadgets found
            </h2>

            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Try another search, type or mood filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredGadgets.map((gadget) => (
              <GadgetCard key={gadget.id} gadget={gadget} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default GadgetStore;