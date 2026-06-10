"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  size?: "small" | "medium" | "large" | "xlarge";
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  size = "medium",
  children,
  footer,
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClass = {
    small: "modalSmall",
    medium: "modalMedium",
    large: "modalLarge",
    xlarge: "modalXLarge",
  }[size];

  return (
    <>
    <div className={"overlay"} onClick={onClose}>
      <div
        className={`${"modal"} ${sizeClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={"header"}>
          <h2 className={"title"}>{title}</h2>
          <button className={"closeButton"} onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className={"body"}>{children}</div>
        {footer && <div className={"footer"}>{footer}</div>}
      </div>
    </div>

    <style jsx>{`
        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }

        .modal {
          background: #FFFFFF;
          border-radius: 12px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          animation: slideUp 0.3s ease;
        }

        .modalSmall { width: 440px; }
        .modalMedium { width: 600px; }
        .modalLarge { width: 800px; }
        .modalXLarge { width: 1000px; }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 24px 0;
        }

        .title {
          color: #00366B;
          font-family: var(--font-lexend);
          font-size: 20px;
          font-weight: 600;
          line-height: 28px;
        }

        .closeButton {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          color: #888888;
          transition: all var(--transition-fast);
        }

        .closeButton:hover {
          background: #F2F4F6;
          color: #424750;
        }

        .body {
          padding: 24px;
        }

        .footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          padding: 16px 24px;
          border-top: 1px solid #E7E7E7;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}