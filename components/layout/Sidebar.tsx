"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Home, FolderOpen, BarChart3, Settings, HelpCircle,
  Moon, PanelLeftClose, PanelLeftOpen,
} from "lucide-react";
import styles from "./Sidebar.module.css";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const generalItems = [
  { id: "dashboard", label: "Dashboard", icon: Home, path: "/dashboard" },
  { id: "projects", label: "Projet (441)", icon: FolderOpen, path: "/projects" },
  { id: "statistics", label: "Statistiques", icon: BarChart3, path: "/statistics" },
];

const toolItems = [
  { id: "settings", label: "Compte & Paramètres", icon: Settings, path: "/settings" },
  { id: "help", label: "Aide", icon: HelpCircle, path: "/help" },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <aside className={`${styles.sidebar} ${!isOpen ? styles.collapsed : ""}`}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L2 30h28L16 2z" fill="#1B4D89" />
            </svg>
          </div>
          <span className={styles.logoText}>rchitlab</span>
        </div>
        <button className={styles.toggleBtn} onClick={onToggle}>
          {isOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
        </button>
      </div>

      <div className={styles.userCard}>
        <img src="https://i.pravatar.cc/36?img=8" alt="User" className={styles.userAvatar} />
        <div className={styles.userInfo}>
          <span className={styles.userRole}>Particulier</span>
          <span className={styles.userName}>DODDO Jean</span>
        </div>
      </div>

      <div className={styles.navScroll}>
        <div className={styles.navSection}>
          <span className={styles.sectionLabel}>Général</span>
          {generalItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.navItem} ${isActive(item.path) ? styles.active : ""}`}
              onClick={() => router.push(item.path)}
            >
              <div className={styles.navItemIcon}><item.icon size={20} /></div>
              <span className={styles.navItemLabel}>{item.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.navSection}>
          <span className={styles.sectionLabel}>Outils</span>
          {toolItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.navItem} ${isActive(item.path) ? styles.active : ""}`}
              onClick={() => router.push(item.path)}
            >
              <div className={styles.navItemIcon}><item.icon size={20} /></div>
              <span className={styles.navItemLabel}>{item.label}</span>
            </div>
          ))}
          <div className={styles.darkModeRow}>
            <div className={styles.navItemIcon}><Moon size={20} color="#888" /></div>
            <span className={styles.navItemLabel} style={{ flex: 1, color: "#888", fontSize: 14 }}>
              Dark Mode
            </span>
            <div
              className={`${styles.toggle} ${darkMode ? styles.on : styles.off}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <div className={`${styles.toggleKnob} ${darkMode ? styles.on : styles.off}`} />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.storageSection}>
          <div className={styles.storageLabel}>Stockage: 85% plein</div>
          <div className={styles.storageBar}>
            <div className={styles.storageBarFill} style={{ width: "85%" }} />
          </div>
        </div>
      </div>
    </aside>
  );
}