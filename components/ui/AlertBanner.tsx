"use client";

import { AlertCircle, X } from "lucide-react";
import styles from "./AlertBanner.module.css";

interface AlertBannerProps {
  title: string;
  message: string;
  onClose?: () => void;
}

export default function AlertBanner({ title, message, onClose }: AlertBannerProps) {
  return (
    <div className={styles.banner}>
      <div className={styles.icon}>
        <AlertCircle size={18} />
      </div>

      <div className={styles.content}>
        <span className={styles.title}>{title}</span>
        <span className={styles.message}>{message}</span>
      </div>

      {onClose && (
        <button onClick={onClose} className={styles.closeButton}>
          <X size={16} />
        </button>
      )}
    </div>
  );
}