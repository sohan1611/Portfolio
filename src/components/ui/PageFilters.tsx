"use client";

import { Search } from "lucide-react";

export function SearchField({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="search-field w-full max-w-[36rem]">
      <Search size={17} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
      <input type="search" aria-label={label} placeholder={label} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function FilterTabs<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: readonly { key: T; label: string }[];
  value: T;
  onChange: (key: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex min-w-0 gap-5 overflow-x-auto border-b border-border px-1">
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          aria-pressed={option.key === value}
          onClick={() => onChange(option.key)}
          className="min-h-11 shrink-0 border-b-2 border-transparent px-0.5 text-sm whitespace-nowrap text-muted-foreground hover:text-primary focus-visible:outline-offset-[-3px] aria-pressed:border-accent aria-pressed:font-bold aria-pressed:text-primary"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
