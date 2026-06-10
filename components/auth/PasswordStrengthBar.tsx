"use client";

import { usePasswordStrength } from "@/hooks/usePasswordStrength";
import styles from "./PasswordStrengthBar.module.css";

interface PasswordStrengthBarProps {
  password: string;
}

export default function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
  const { percentage, color, label } = usePasswordStrength(password);

  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
          }}
        />
      </div>
      {label && (
        <span className={styles.label} style={{ color }}>
          {label}
        </span>
      )}
    </div>
  );
}