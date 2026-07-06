import { Link } from "react-router-dom";
import { useGadget } from "../context/GadgetContext.jsx";

function GadgetCard({ gadget }) {
  const { addToCart, toggleWishlist, wishlist } = useGadget();

  const saved = wishlist.some((item) => item.id === gadget.id);

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/70">
      <div className="relative h-64 overflow-hidden bg-slate-900">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gadget.color} opacity-20`}
        ></div>

        <span className="absolute left-4 top-4 z-10 rounded-full bg-cyan-400 px-3 py-1 text-xs font-black text-slate-950">
          {gadget.badge}
        </span>

        <button
          onClick={() => toggleWishlist(gadget)}
          className={`absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full text-lg shadow-xl ${
            saved ? "bg-pink-500 text-white" : "bg-white text-slate-950"
          }`}
        >
          ♥
        </button>

        <img
          src={gadget.image}
          alt={gadget.name}
          className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-black text-cyan-400">{gadget.type}</p>
          <p className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-black text-cyan-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
          {gadget.mood}
          </p>
        </div>

        <h3 className="mt-3 text-xl font-black">{gadget.name}</h3>

        <p className="mt-2 text-sm text-slate-400">⭐ {gadget.rating} Rating</p>

        <div className="mt-4 flex items-center gap-3">
          <strong className="text-2xl text-cyan-300">
            ₹{gadget.price.toLocaleString("en-IN")}
          </strong>

          <del className="text-slate-500">
            ₹{gadget.mrp.toLocaleString("en-IN")}
          </del>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            to={`/gadgets/${gadget.id}`}
            className="rounded-2xl border border-cyan-400 px-4 py-3 text-center font-black text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
          >
            View
          </Link>

          <button
            onClick={() => addToCart(gadget)}
            className="rounded-2xl bg-cyan-400 px-4 py-3 font-black text-slate-950 transition hover:bg-cyan-300"
          >
            Add Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default GadgetCard;