import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  sublabel?: string;
  badge?: string;
}

interface StudioDropdownProps {
  label?: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  placeholder?: string;
}

export function StudioDropdown({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select option',
}: StudioDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      {label && (
        <label
          htmlFor={id}
          className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65"
        >
          {label}
        </label>
      )}
      <button
        id={id}
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        className={`${label ? 'mt-1.5' : ''} flex w-full items-center justify-between gap-3 rounded-[5px] border bg-[#090B0E]/95 px-3.5 py-2.5 text-left transition-colors focus:outline-none ${
          open
            ? 'border-[#FFB000]'
            : 'border-white/14 hover:border-white/30'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-[#F8F8F5]">
            {selected ? selected.label : placeholder}
          </div>
          {selected?.sublabel && (
            <div className="mt-0.5 truncate font-mono text-[10px] text-[#F8F8F5]/45">
              {selected.sublabel}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {selected?.badge && (
            <span className="rounded-[3px] border border-[#FFB000]/30 bg-[#FFB000]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FFB000]">
              {selected.badge}
            </span>
          )}
          <ChevronDown
            className={`h-4 w-4 text-[#FFB000] transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </div>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 z-40 mt-1.5 max-h-64 overflow-y-auto rounded-[5px] border border-[#FFB000]/35 bg-[#0D0F13]/98 p-1 backdrop-blur-xl"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-[4px] px-3 py-2 text-left transition-colors ${
                  active
                    ? 'bg-[#FFB000]/14 text-[#F8F8F5]'
                    : 'text-[#F8F8F5]/75 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    {active ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#FFB000]" aria-hidden="true" />
                    ) : (
                      <span className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </div>
                  {opt.sublabel && (
                    <div className="mt-0.5 pl-5.5 font-mono text-[10px] text-[#F8F8F5]/45">
                      {opt.sublabel}
                    </div>
                  )}
                </div>

                {opt.badge && (
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#FFB000]">
                    {opt.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
