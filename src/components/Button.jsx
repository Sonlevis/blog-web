const base =
  "cursor-pointer rounded-xl border px-4 py-2 text-sm font-medium shadow-sm transition disabled:cursor-not-allowed disabled:opacity-50";
const variants = {
  default:
    "border-slate-200 bg-white/80 text-slate-700 hover:border-indigo-300 hover:text-indigo-600",
  primary:
    "border-transparent bg-linear-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/30 hover:brightness-110",
  danger:
    "border-rose-200 bg-white/80 text-rose-600 hover:border-rose-400 hover:text-rose-700",
};

function Button({ variant = "default", className = "", ...props }) {
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    ></button>
  );
}
export default Button;
