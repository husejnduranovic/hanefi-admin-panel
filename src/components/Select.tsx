export default function Select({
  options,
  placeholder,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: { value: string; label: string }[];
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <select
        {...rest}
        className="peer w-full appearance-none px-4 pr-10 py-2.5 rounded-xl
                   bg-white/10 text-white placeholder-white/50
                   outline-none ring-1 ring-white/10
                   focus:ring-2 focus:ring-emerald-500/60
                   transition"
      >
        <option value="">{placeholder ?? "Odaberite"}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-black">
            {o.label}
          </option>
        ))}
      </select>

      {/* Chevron */}
      <svg
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5
                   text-white/70 transition-transform peer-focus:rotate-180"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 10.17l3.71-2.94a.75.75 0 111.04 1.08l-4.24 3.36a.75.75 0 01-.94 0L5.21 8.31a.75.75 0 01.02-1.1z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}
