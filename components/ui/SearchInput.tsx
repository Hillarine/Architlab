"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function SearchInput({
  placeholder = "Rechercher un projet, un fichier",
  value,
  onChange,
}: SearchInputProps) {
  return (
    <div className="wrapper">
      <div className="icon">
        <Search size={24} />
      </div>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="input"
      />
    </div>
  );
}