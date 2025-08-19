import Spinner from "./Spinner";

export default function LoadingOverlay({
  show,
  label = "Molimo sačekajte…",
}: {
  show: boolean;
  label?: string;
}) {
  if (!show) return null;
  return (
    <div
      aria-busy="true"
      className="absolute inset-0 z-50 flex items-center justify-center
                 backdrop-blur-sm bg-black/30 rounded-2xl"
    >
      <div className="flex items-center gap-3 text-white/90">
        <Spinner size={28} />
        <span className="text-sm">{label}</span>
      </div>
    </div>
  );
}
