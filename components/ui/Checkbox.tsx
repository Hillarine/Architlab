"use client";

import { Check } from "lucide-react";
import styles from "./Checkbox.module.css";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
}

export default function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <div className={styles.wrapper} onClick={() => onChange(!checked)}>
      <div className={`${styles.box} ${checked ? styles.checked : ""}`}>
        {checked && <Check size={14} color="white" strokeWidth={3} />}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}