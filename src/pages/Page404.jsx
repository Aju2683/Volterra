import { Link } from "react-router-dom";

function Page404() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-16 text-center md:px-10">
      <div className="max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-xl">
        <p className="text-8xl font-black text-cyan-300">404</p>

        <h1 className="mt-4 text-4xl font-black">Page Not Found</h1>

        <p className="mt-4 text-slate-400">
          The page you are looking for is not available in VOLTERRA.
        </p>

        <Link
          to="/"
          className="mt-8 inline-block rounded-2xl bg-cyan-400 px-7 py-4 font-black text-slate-950 hover:bg-cyan-300"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default Page404;