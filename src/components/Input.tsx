export default function Input(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  return (
    <input
      {...props}
      className={`w-full px-4 py-2.5 rounded-md bg-white/7.5 text-white placeholder-white/50
                  outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-emerald-500/60
                  transition ${props.className ?? ""}`}
    />
  );
}
