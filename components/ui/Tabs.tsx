"use client";


interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
}

export default function Tabs({ tabs, activeTab, onChange }: TabsProps) {
  return (
    <>
    <div className={"wrapper"}>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`tab ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.icon && <span className={"tabIcon"}>{tab.icon}</span>}
          <span>{tab.label}</span>
          {tab.count !== undefined && (
            <span className={"tabCount"}>{tab.count}</span>
          )}
        </div>
      ))}
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          align-items: center;
          gap: 0;
          border-bottom: 2px solid #E7E7E7;
        }

        .tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          margin-bottom: -2px;
          transition: all var(--transition-fast);
          color: #888888;
          font-family: var(--font-lexend);
          font-size: 14px;
          font-weight: 400;
        }

        .tab:hover {
          color: #424750;
          background: #F7F9FB;
        }

        .tab.active {
          color: var(--color-primary);
          font-weight: 600;
          border-bottom-color: var(--color-primary);
        }

        .tabIcon {
          display: flex;
          align-items: center;
        }

        .tabCount {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 20px;
          height: 20px;
          padding: 0 6px;
          background: #E0E3E5;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 600;
          color: #424750;
        }

        .tab.active .tabCount {
          background: var(--color-primary-bg);
          color: var(--color-primary);
        }
      `}</style>
    </>
  );
}