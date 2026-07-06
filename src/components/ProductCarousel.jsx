import { useState } from "react";

function ProductCarousel({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0);

  function nextImage() {
    setActiveIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  }

  function previousImage() {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl">
        <img
          src={images[activeIndex]}
          alt={name}
          className="h-[430px] w-full object-cover"
        />

        <button
          onClick={previousImage}
          className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 font-black text-white backdrop-blur-xl hover:bg-cyan-400 hover:text-slate-950"
        >
          ‹
        </button>

        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 font-black text-white backdrop-blur-xl hover:bg-cyan-400 hover:text-slate-950"
        >
          ›
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setActiveIndex(index)}
            className={`overflow-hidden rounded-2xl border ${
              activeIndex === index
                ? "border-cyan-400"
                : "border-white/10"
            }`}
          >
            <img
              src={image}
              alt={`${name} preview ${index + 1}`}
              className="h-24 w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProductCarousel;