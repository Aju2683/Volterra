function BrandStory() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-5 py-16 transition duration-300 md:px-10">
      {/* Main background */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-gradient-to-br from-white via-cyan-50 to-pink-50 dark:from-[#050816] dark:via-[#08111f] dark:to-[#19051f]"></div>

      {/* Left blue shade */}
      <div className="pointer-events-none absolute left-[-160px] top-10 -z-20 h-[420px] w-[420px] rounded-full bg-cyan-300/60 blur-[90px] dark:bg-cyan-500/35"></div>

      {/* Right pink shade */}
      <div className="pointer-events-none absolute right-[-180px] top-40 -z-20 h-[480px] w-[480px] rounded-full bg-fuchsia-300/60 blur-[100px] dark:bg-fuchsia-500/35"></div>

      {/* Bottom extra blue shade */}
      <div className="pointer-events-none absolute bottom-[-160px] left-[35%] -z-20 h-[360px] w-[360px] rounded-full bg-sky-300/40 blur-[90px] dark:bg-blue-500/25"></div>

      {/* Grid pattern */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22] dark:opacity-[0.13]">
        <div className="h-full w-full bg-[linear-gradient(to_right,rgba(34,211,238,0.30)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.30)_1px,transparent_1px)] bg-[size:56px_56px]"></div>
      </div>

      <section className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-black text-cyan-600 dark:text-cyan-300">
              About VOLTERRA
            </p>

            <h1 className="mt-3 text-4xl font-black text-slate-950 md:text-6xl dark:text-white">
              Built for the future of smart lifestyle.
            </h1>

            <p className="volterra-para mt-5 text-lg font-medium leading-8 text-slate-700 dark:text-slate-300">
              VOLTERRA is a futuristic electronics brand concept focused on
              smartwatches, wireless audio, travel speakers, gaming accessories
              and fitness wearables. The goal is to give users a premium,
              interactive and clean shopping experience.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
              alt="Smart lifestyle"
              className="h-[420px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-black text-cyan-600 dark:text-cyan-300">
              Mission
            </h2>

            <p className="volterra-para mt-3 font-medium text-slate-700 dark:text-slate-400">
              To create a modern digital shopping experience for smart lifestyle
              electronics.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-black text-fuchsia-600 dark:text-fuchsia-300">
              Vision
            </h2>

            <p className="volterra-para mt-3 font-medium text-slate-700 dark:text-slate-400">
              To connect technology with everyday moods like work, gym, gaming,
              travel and music.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-black text-emerald-600 dark:text-emerald-300">
              Quality
            </h2>

            <p className="volterra-para mt-3 font-medium text-slate-700 dark:text-slate-400">
              Clean UI, responsive layout, reusable components and smooth
              frontend interactions.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-[2rem] border border-cyan-300 bg-cyan-50/90 p-8 shadow-xl backdrop-blur-xl dark:border-cyan-400/20 dark:bg-cyan-400/10">
          <h2 className="text-3xl font-black text-slate-950 dark:text-white">
            Why this project is unique?
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <p className="volterra-para rounded-2xl border border-cyan-100 bg-white/90 p-5 font-medium text-slate-700 shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              Instead of a normal electronics clone, VOLTERRA uses a futuristic
              smart lifestyle concept.
            </p>

            <p className="volterra-para rounded-2xl border border-cyan-100 bg-white/90 p-5 font-medium text-slate-700 shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              It includes mood-based filters, glass cards, neon visuals and a
              premium product details experience.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BrandStory;