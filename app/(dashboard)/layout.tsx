"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <>
        <div className="wrapper">
          <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

          <div className="main">
            <TopBar />
            <div className="content">
              {children}
            </div>
          </div>
        </div>

        <style jsx>{`
        .wrapper {
          display: flex;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          background: var(--color-bg);
        }
                
        .main {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
          height: 100vh;
          overflow: hidden;
        }
                
        .content {
          flex: 1;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
          overflow-x: hidden;
        }
                
        /* Quand sidebar collapsed */
        .main.expanded {
          max-width: calc(100vw - 72px);
        }
      `}</style>
    </>
  );
}