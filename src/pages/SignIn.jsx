import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useGadget } from "../context/GadgetContext.jsx";

function SignIn() {
  const navigate = useNavigate();
  const { notify } = useGadget();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function validateForm() {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      notify("Login validation failed", "error");
      return;
    }

    setErrors({});
    notify("Login successful", "success");

    setTimeout(() => {
      navigate("/gadgets");
    }, 700);
  }

  return (
    <main
      className="relative min-h-[90vh] bg-cover bg-center px-5 py-16 md:px-10"
      style={{
        backgroundImage:
          "linear-gradient(rgba(2, 6, 23, 0.78), rgba(2, 6, 23, 0.9)), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl"></div>

      <section className="relative z-10 mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="inline-block rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2 font-black text-cyan-300">
            Welcome Back
          </p>

          <h1 className="mt-5 text-4xl font-black text-white md:text-6xl">
            Continue your smart tech journey.
          </h1>

          <p className="volterra-para mt-5 max-w-xl font-medium text-slate-300">
            Login to access your saved gadgets, cart items, wishlist and
            personalized VOLTERRA product picks.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-2xl"
        >
          <h2 className="text-3xl font-black text-white">Login</h2>

          <label className="mt-6 block font-bold text-white">
            Email
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="mt-2 w-full rounded-2xl border border-white/15 bg-slate-950/80 px-5 py-4 font-semibold text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            {errors.email && (
              <small className="mt-2 block text-red-400">
                {errors.email}
              </small>
            )}
          </label>

          <label className="mt-5 block font-bold text-white">
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="mt-2 w-full rounded-2xl border border-white/15 bg-slate-950/80 px-5 py-4 font-semibold text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            {errors.password && (
              <small className="mt-2 block text-red-400">
                {errors.password}
              </small>
            )}
          </label>

          <button className="mt-7 w-full rounded-2xl bg-cyan-400 px-7 py-4 font-black text-slate-950 shadow-lg shadow-cyan-400/30 hover:bg-cyan-300">
            Login
          </button>

          <p className="mt-5 text-center text-slate-300">
            New to VOLTERRA?{" "}
            <Link
              to="/create-account"
              className="font-black text-cyan-300 hover:text-cyan-200"
            >
              Create account
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default SignIn;