import { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { ChevronUpDownIcon, CheckIcon } from "@heroicons/react/24/outline";

type Opt = { value: string; label: string };
export default function CategorySelect({
  value,
  onChange,
  options,
  placeholder = "Kategorija",
}: {
  value: string;
  onChange: (v: string) => void;
  options: Opt[];
  placeholder?: string;
}) {
  const selected = options.find((o) => o.value === value) || null;

  return (
    <Listbox value={selected} onChange={(o: Opt) => onChange(o.value)}>
      <div className="relative">
        {/* Trigger */}
        <Listbox.Button
          className="w-full px-4 pr-10 py-2.5 rounded-lg text-left
                     bg-white/10 text-white ring-1 ring-white/10
                     focus:outline-none focus:ring-2 focus:ring-emerald-500/60
                     transition"
        >
          <span className={selected ? "" : "text-white/50"}>
            {selected ? selected.label : placeholder}
          </span>
          <ChevronUpDownIcon className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 text-white/70" />
        </Listbox.Button>

        {/* Dropdown */}
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="opacity-0 -translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-75"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 -translate-y-1"
        >
          <Listbox.Options
            className="absolute z-20 mt-2 w-full overflow-hidden rounded-lg
             bg-[#1a2d27]/100 backdrop-blur-md ring-1 ring-white/10
             shadow-xl"
          >
            {options.map((o) => (
              <Listbox.Option
                key={o.value}
                value={o}
                className={({ active }) =>
                  `cursor-pointer select-none px-4 py-2.5 text-sm
                   ${active ? "bg-white/10 text-white" : "text-white/90"}`
                }
              >
                {({ selected }) => (
                  <div className="flex items-center gap-2">
                    {selected && (
                      <CheckIcon className="h-4 w-4 text-emerald-400" />
                    )}
                    <span>{o.label}</span>
                  </div>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}
