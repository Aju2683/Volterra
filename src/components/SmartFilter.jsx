import { gadgetMoods, gadgetTypes } from "../data/gadgetData.js";

function SmartFilter({
  search,
  setSearch,
  type,
  setType,
  mood,
  setMood,
  sort,
  setSort,
}) {
  return (
    <div className="mb-8 rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr]">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search smartwatch, earbuds, speaker..."
          className="rounded-2xl border border-white/10 bg-slate-950/80 px-5 py-4 font-bold text-white outline-none focus:border-cyan-400"
        />

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          className="rounded-2xl border border-white/10 bg-slate-950/80 px-5 py-4 font-bold text-white outline-none focus:border-cyan-400"
        >
          {gadgetTypes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="rounded-2xl border border-white/10 bg-slate-950/80 px-5 py-4 font-bold text-white outline-none focus:border-cyan-400"
        >
          <option value="default">Default Sort</option>
          <option value="low">Price Low to High</option>
          <option value="high">Price High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {gadgetMoods.map((item) => (
          <button
            key={item}
            onClick={() => setMood(item)}
            className={`rounded-full px-5 py-3 font-black transition ${
              mood === item
                ? "bg-cyan-400 text-slate-950"
                : "bg-white/10 text-slate-300 hover:bg-white/20"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SmartFilter;