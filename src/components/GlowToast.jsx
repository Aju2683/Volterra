import { useGadget } from "../context/GadgetContext.jsx";

function GlowToast() {
  const { toast } = useGadget();

  if (!toast) return null;

  return (
    <div
      className={`toast-slide fixed right-5 top-24 z-[100] rounded-2xl border px-5 py-4 font-black text-white shadow-2xl ${
        toast.type === "success"
          ? "border-emerald-400 bg-emerald-500"
          : "border-red-400 bg-red-500"
      }`}
    >
      {toast.message}
    </div>
  );
}

export default GlowToast;