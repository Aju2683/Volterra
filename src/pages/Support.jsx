import { useState } from "react";
import { useGadget } from "../context/GadgetContext.jsx";

function Support() {
  const { notify } = useGadget();

  const [form, setForm] = useState({
    name: "",
    email: "",
    issue: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function validateForm() {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!form.email.includes("@")) newErrors.email = "Enter a valid email";
    if (!form.issue.trim()) newErrors.issue = "Please select an issue";
    if (!form.message.trim()) newErrors.message = "Message is required";

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      notify("Please fill all required fields", "error");
      return;
    }

    setErrors({});
    notify("Support request submitted successfully", "success");

    setForm({
      name: "",
      email: "",
      issue: "",
      message: "",
    });
  }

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
        <div className="mb-10 text-center">
          <p className="font-black text-cyan-600 dark:text-cyan-300">
            VOLTERRA Support
          </p>

          <h1 className="mt-3 text-4xl font-black text-slate-950 md:text-6xl dark:text-white">
            How can we help you?
          </h1>

          <p className="volterra-para mx-auto mt-4 max-w-2xl font-semibold text-slate-700 dark:text-slate-300">
            Get help with orders, products, warranty, payment, delivery and
            smart gadget support.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-5">
            <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <h2 className="text-2xl font-black text-cyan-600 dark:text-cyan-300">
                Order Support
              </h2>

              <p className="volterra-para mt-3 font-medium text-slate-700 dark:text-slate-400">
                Track your order, check delivery status and manage purchase
                related queries.
              </p>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <h2 className="text-2xl font-black text-fuchsia-600 dark:text-fuchsia-300">
                Warranty Help
              </h2>

              <p className="volterra-para mt-3 font-medium text-slate-700 dark:text-slate-400">
                Raise warranty issues for smartwatches, earbuds, headphones,
                speakers and neckbands.
              </p>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <h2 className="text-2xl font-black text-emerald-600 dark:text-emerald-300">
                Product Guidance
              </h2>

              <p className="volterra-para mt-3 font-medium text-slate-700 dark:text-slate-400">
                Need help choosing a gadget? Our smart support helps you pick
                based on your lifestyle.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
          >
            <h2 className="text-3xl font-black text-slate-950 dark:text-white">
              Contact Support
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <label className="block font-bold text-slate-800 dark:text-white">
                Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 font-semibold text-slate-950 outline-none placeholder:text-slate-500 focus:border-cyan-500 dark:border-white/10 dark:bg-slate-950/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                />
                {errors.name && (
                  <small className="mt-2 block text-red-500">
                    {errors.name}
                  </small>
                )}
              </label>

              <label className="block font-bold text-slate-800 dark:text-white">
                Email
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 font-semibold text-slate-950 outline-none placeholder:text-slate-500 focus:border-cyan-500 dark:border-white/10 dark:bg-slate-950/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                />
                {errors.email && (
                  <small className="mt-2 block text-red-500">
                    {errors.email}
                  </small>
                )}
              </label>
            </div>

            <label className="mt-5 block font-bold text-slate-800 dark:text-white">
              Issue Type
              <select
                name="issue"
                value={form.issue}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 font-semibold text-slate-950 outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-slate-950/80 dark:text-white dark:focus:border-cyan-400"
              >
                <option value="">Select issue</option>
                <option value="Order">Order Support</option>
                <option value="Warranty">Warranty Claim</option>
                <option value="Payment">Payment Issue</option>
                <option value="Product">Product Help</option>
                <option value="Delivery">Delivery Query</option>
              </select>
              {errors.issue && (
                <small className="mt-2 block text-red-500">
                  {errors.issue}
                </small>
              )}
            </label>

            <label className="mt-5 block font-bold text-slate-800 dark:text-white">
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your issue"
                rows="5"
                className="mt-2 w-full resize-none rounded-2xl border border-slate-300 bg-white px-5 py-4 font-semibold text-slate-950 outline-none placeholder:text-slate-500 focus:border-cyan-500 dark:border-white/10 dark:bg-slate-950/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
              ></textarea>
              {errors.message && (
                <small className="mt-2 block text-red-500">
                  {errors.message}
                </small>
              )}
            </label>

            <button className="mt-7 w-full rounded-2xl bg-cyan-400 px-7 py-4 font-black text-slate-950 shadow-lg shadow-cyan-400/30 transition hover:bg-cyan-300">
              Submit Request
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Support;