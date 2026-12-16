const style =
  "w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15";
export function Input(props) {
  return <input className={style} {...props} />;
}

export function Textarea(props) {
  return <textarea className={style} {...props} />;
}
