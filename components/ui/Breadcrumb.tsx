"use client";

import { ChevronRight } from "lucide-react";


interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate?: (href: string) => void;
}

export default function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <>
    <div className={"wrapper"}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={index} className={"wrapper"}>
            <span
              className={`item ${isLast ? "active" : ""}`}
              onClick={() => {
                if (!isLast && item.href && onNavigate) {
                  onNavigate(item.href);
                }
              }}
            >
              {item.label}
            </span>
            {!isLast && (
              <span className={"separator"}>
                <ChevronRight size={16} />
              </span>
            )}
          </div>
        );
      })}
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          align-items: center;
          gap: 4px;
        }
            
        .item {
          color: #888888;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 1.5;
          cursor: pointer;
          transition: color var(--transition-fast);
        }
            
        .item:hover {
          color: var(--color-primary);
        }
            
        .separator {
          color: #888888;
          display: flex;
          align-items: center;
        }
            
        .active {
          color: var(--color-primary);
          font-weight: 600;
          font-size: 15px;
          cursor: default;
        }
            
        .active:hover {
          color: var(--color-primary);
        }
      `}</style>
    </>
  );
}