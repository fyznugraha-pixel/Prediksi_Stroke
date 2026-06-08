"use client";

import { useEffect, useRef, useState } from "react";

type SelectValue = string | number;

type Option<T extends SelectValue> = {
  label: string;
  value: T;
};

type CustomSelectProps<T extends SelectValue> = {
  label: string;
  value: T | "";
  placeholder?: string;
  options: Option<T>[];
  onChange: (value: T) => void;
};

export function CustomSelect<T extends SelectValue>({
  label,
  value,
  placeholder = "Pilih data",
  options,
  onChange,
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="field-group" ref={selectRef}>
      <span className="field-label">{label}</span>

      <div className="custom-select">
        <button
          type="button"
          className={`custom-select-trigger ${open ? "active" : ""} ${value === "" ? "is-placeholder" : ""}`}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span>{selectedOption ? selectedOption.label : placeholder}</span>
          <span className={`select-arrow ${open ? "rotate" : ""}`}>⌄</span>
        </button>

        {open && (
          <div className="custom-select-menu">
            {options.map((option) => (
              <button
                type="button"
                key={String(option.value)}
                className={`custom-select-option ${option.value === value ? "selected" : ""}`}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}