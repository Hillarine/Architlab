"use client";

import { ChevronDown } from "lucide-react";


type FilterTab = "all" | "personal" | "organization";

interface ProjectFiltersProps {
  activeTab: FilterTab;
  onTabChange: (tab: FilterTab) => void;
  onFilterClick?: () => void;
  onSortClick?: () => void;
  sortLabel?: string;
}

export default function ProjectFilters({
  activeTab,
  onTabChange,
  onFilterClick,
  onSortClick,
  sortLabel = "Récent",
}: ProjectFiltersProps) {
  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: "Tous" },
    { id: "personal", label: "Personnels" },
    { id: "organization", label: "Organisation" },
  ];

  return (
    <>
    <div className={"wrapper"}>
      <div className={"tabSwitcher"}>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <div className={"filterGroup"}>
        <button className={"filterButton"} onClick={onFilterClick}>
          <span>Filtres</span>
          <span className={"filterIcon"}>
            <ChevronDown size={20} />
          </span>
        </button>

        <button className={"filterButton"} onClick={onSortClick}>
          <span>Trier par : {sortLabel}</span>
          <span className={"filterIcon"}>
            <ChevronDown size={20} />
          </span>
        </button>
      </div>
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px;
          background: #F2F4F6;
          border-radius: 8px;
        }

        /* Tab Switcher */
        .tabSwitcher {
          display: flex;
          padding: 4px;
          background: #FFFFFF;
          border-radius: 4px;
          box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.05);
        }

        .tab {
          padding: 6px 16px;
          border-radius: 6px;
          font-size: 12px;
          font-family: var(--font-lexend);
          font-weight: 500;
          line-height: 16px;
          color: #424750;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab:hover {
          background: #F7F9FB;
        }

        .tab.active {
          background: #00366B;
          color: #FFFFFF;
          font-weight: 600;
        }

        /* Filter Buttons */
        .filterGroup {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filterButton {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid #B0B0B0;
          border-radius: 12px;
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 1.4;
          cursor: pointer;
          transition: all var(--transition-fast);
          background: transparent;
        }

        .filterButton:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
        }

        .filterIcon {
          display: flex;
          align-items: center;
          color: inherit;
        }
      `}</style>
    </>
  );
}