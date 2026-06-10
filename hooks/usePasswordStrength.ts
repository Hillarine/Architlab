import { useMemo } from "react";

export type StrengthLevel = "empty" | "weak" | "medium" | "strong" | "very-strong";

interface PasswordStrength {
  level: StrengthLevel;
  percentage: number;
  color: string;
  label: string;
}

export function usePasswordStrength(password: string): PasswordStrength {
  return useMemo(() => {
    if (!password) {
      return {
        level: "empty",
        percentage: 0,
        color: "#EBF1FF",
        label: "",
      };
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (score <= 1) {
      return {
        level: "weak",
        percentage: 25,
        color: "#F73B3B",
        label: "Faible",
      };
    }
    if (score <= 2) {
      return {
        level: "medium",
        percentage: 50,
        color: "#FF9800",
        label: "Moyen",
      };
    }
    if (score <= 3) {
      return {
        level: "strong",
        percentage: 75,
        color: "#4CAF50",
        label: "Fort",
      };
    }
    return {
      level: "very-strong",
      percentage: 100,
      color: "#1B4D89",
      label: "Très fort",
    };
  }, [password]);
}