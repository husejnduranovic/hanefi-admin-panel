import Spinner from "./Spinner";

export default function PageLoader({
  label = "Učitavanje…",
}: {
  label?: string;
}) {
  return (
    <div className="min-h-[40vh] flex items-center justify-center">
      <div className="flex items-center gap-3 text-white/90">
        <Spinner size={28} />
        <span className="text-sm">{label}</span>
      </div>
    </div>
  );
}
