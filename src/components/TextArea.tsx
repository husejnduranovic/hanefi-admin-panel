export default function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className={`w-full px-4 py-3 rounded-md bg-white/7.5 text-white placeholder-white/50
                  outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-emerald-500/60
                  transition ${props.className ?? ""}`}
    />
  );
}
