"use client";


export interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  danger?: boolean;
  separator?: boolean;
}

interface DropdownMenuProps {
  isOpen: boolean;
  x: number;
  y: number;
  items: MenuItem[];
  onSelect: (itemId: string) => void;
  onClose: () => void;
}

export default function DropdownMenu({ isOpen, x, y, items, onSelect, onClose }: DropdownMenuProps) {
  
  if (!isOpen) return null;

  return (
    <>
      <div className={"overlay"} onClick={onClose} />
      <div className={"menu"} style={{ left: x, top: y }}>
        {items.map((item) => {
          if (item.separator) {
            return <div key={item.id} className={"separator"} />;
          }
          return (
            <button
              key={item.id}
              className={`menuItem ${item.danger ? 'menuItemDanger' : ""}`}
              onClick={() => { onSelect(item.id); onClose(); }}
            >
              <span className={"menuItemIcon"}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </div>

          <style jsx>{`
            .overlay {
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              z-index: 999;
            }
                    
            .menu {
              position: fixed;
              z-index: 1000;
              min-width: 220px;
              background: var(--color-white);
              border: 1px solid var(--color-border-light);
              border-radius: var(--radius-lg);
              box-shadow: var(--shadow-md);
              padding: 6px;
              animation: menuFadeIn 0.15s ease;
            }
                    
            .menuItem {
              display: flex;
              align-items: center;
              gap: 10px;
              width: 100%;
              padding: 9px 12px;
              border-radius: var(--radius-md);
              font-size: 13px;
              font-family: var(--font-lexend);
              font-weight: 400;
              color: var(--color-text-dark);
              transition: background var(--transition-fast);
              cursor: pointer;
            }
                    
            .menuItem:hover {
              background: var(--color-bg-hover);
            }
                    
            .menuItemIcon {
              display: flex;
              align-items: center;
              color: #888;
              width: 18px;
            }
                    
            .menuItem:hover .menuItemIcon {
              color: var(--color-primary);
            }
                    
            .separator {
              height: 1px;
              background: var(--color-border-light);
              margin: 4px 0;
            }
                    
            .menuItemDanger {
              color: var(--color-error);
            }
                    
            .menuItemDanger .menuItemIcon {
              color: var(--color-error);
            }
                    
            .menuItemDanger:hover {
              background: var(--color-error-bg);
            }
                    
            @keyframes menuFadeIn {
              from { opacity: 0; transform: translateY(-4px); }
              to { opacity: 1; transform: translateY(0); }
            }
      `}</style>
    </>
  );
}