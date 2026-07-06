import { Link, useParams } from "react-router-dom";
import { gadgets } from "../data/gadgetData.js";
import { useGadget } from "../context/GadgetContext.jsx";
import ProductCarousel from "../components/ProductCarousel.jsx";

function GadgetDetails() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useGadget();

  const gadget = gadgets.find((item) => item.id === Number(id));

  if (!gadget) {
    return (
      <main className="px-5 py-20 text-center md:px-10">
        <h1 className="text-5xl font-black">Gadget Not Found</h1>
        <p className="mt-4 text-slate-400">
          The product you are looking for does not exist.
        </p>

        <Link
          to="/gadgets"
          className="mt-8 inline-block rounded-2xl bg-cyan-400 px-7 py-4 font-black text-slate-950"
        >
          Back to Store
        </Link>
      </main>
    );
  }

  const saved = wishlist.some((item) => item.id === gadget.id);

  return (
    <main className="px-5 py-12 md:px-10">
      <section className="mx-auto max-w-7xl">
        <Link
          to="/gadgets"
          className="mb-8 inline-block font-black text-cyan-300 hover:text-cyan-200"
        >
          ← Back to Gadgets
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <ProductCarousel images={gadget.gallery} name={gadget.name} />

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <p className="inline-block rounded-full bg-cyan-400 px-4 py-2 text-sm font-black text-slate-950">
              {gadget.badge}
            </p>

            <h1 className="mt-5 text-4xl font-black md:text-5xl">
              {gadget.name}
            </h1>

            <p className="mt-3 text-slate-400">{gadget.description}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 font-bold">
                {gadget.type}
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 font-bold">
                {gadget.mood}
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 font-bold">
                ⭐ {gadget.rating}
              </span>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <strong className="text-4xl text-cyan-300">
                ₹{gadget.price.toLocaleString("en-IN")}
              </strong>

              <del className="text-xl text-slate-500">
                ₹{gadget.mrp.toLocaleString("en-IN")}
              </del>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => addToCart(gadget)}
                className="rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950 hover:bg-cyan-300"
              >
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(gadget)}
                className={`rounded-2xl border px-6 py-4 font-black ${
                  saved
                    ? "border-pink-500 bg-pink-500 text-white"
                    : "border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
                }`}
              >
                {saved ? "Wishlisted" : "Add Wishlist"}
              </button>
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
              <h2 className="text-2xl font-black">Smart Features</h2>

              <ul className="mt-4 space-y-3 text-slate-300">
                <li>✓ Premium futuristic design</li>
                <li>✓ Long battery performance</li>
                <li>✓ Fast charging support</li>
                <li>✓ Smooth wireless connectivity</li>
                <li>✓ 1 year brand warranty</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default GadgetDetails;