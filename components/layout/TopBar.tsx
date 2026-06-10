"use client";

import { Bell, Search } from "lucide-react";
import styles from "./TopBar.module.css";

export default function TopBar() {
  return (
    <header className={styles.topBar}>
      <div className={styles.search}>
        <div className={styles.searchIcon}><Search size={18} /></div>
        <input
          type="text"
          placeholder="Type to search"
          className={styles.searchInput}
        />
      </div>

      <div className={styles.right}>
        <button className={styles.notifBtn}>
          <Bell size={22} />
          <span className={styles.notifBadge}>8</span>
        </button>
        <div className={styles.separator} />
        <div className={styles.userProfile}>
          <img src="https://i.pravatar.cc/34?img=12" alt="User" className={styles.userAvatarTop} />
          <div className={styles.userDetails}>
            <span className={styles.userNameTop}>Guy Hawkins</span>
            <span className={styles.userOrg}>Organisation</span>
          </div>
        </div>
      </div>
    </header>
  );
}