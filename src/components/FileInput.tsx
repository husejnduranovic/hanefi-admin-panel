import { useEffect, useState } from "react";

export default function FileInput({
  file,
  initialUrl,
  onChange,
  onRemove,
}: {
  file: File | null;
  initialUrl?: string | null;
  onChange: (f: File | null) => void;
  onRemove?: () => void;
}) {
  const [preview, setPreview] = useState<string | null>(initialUrl ?? null);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview(initialUrl ?? null);
  }, [file, initialUrl]);

  const pick = (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange(e.target.files?.[0] ?? null);

  const remove = () => {
    onChange(null);
    onRemove?.();
  };

  return (
    <div className="w-full rounded-xl bg-white/10 backdrop-blur-md ring-1 ring-white/10 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {preview ? (
          <img
            src={preview}
            alt="Preview"
            className="h-12 w-12 rounded-lg object-cover ring-1 ring-white/10"
          />
        ) : (
          <div className="h-12 w-12 rounded-lg bg-white/10 grid place-items-center text-white/60 text-xs">
            IMG
          </div>
        )}
        <div className="min-w-0">
          <p className="text-white truncate">
            {file?.name ?? (preview ? "Postojeća slika" : "Nije odabrano")}
          </p>
          {file && (
            <p className="text-white/60 text-sm">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <label className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 ring-1 ring-white/10 cursor-pointer transition">
          Promijeni
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={pick}
          />
        </label>
        {(preview || file) && (
          <button
            type="button"
            onClick={remove}
            className="px-3 py-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition"
          >
            Ukloni
          </button>
        )}
      </div>
    </div>
  );
}
