function PageLoader() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4"
        >
          <div className="h-56 animate-pulse rounded-[1.5rem] bg-white/10"></div>
          <div className="mt-5 h-5 w-2/3 animate-pulse rounded-full bg-white/10"></div>
          <div className="mt-3 h-4 w-1/2 animate-pulse rounded-full bg-white/10"></div>
          <div className="mt-5 h-10 animate-pulse rounded-xl bg-white/10"></div>
        </div>
      ))}
    </div>
  );
}

export default PageLoader;