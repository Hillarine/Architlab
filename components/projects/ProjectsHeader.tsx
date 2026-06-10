"use client";

import { Plus } from "lucide-react";


interface ProjectsHeaderProps {
  onNewProject: () => void;
}

export default function ProjectsHeader({ onNewProject }: ProjectsHeaderProps) {
  return (
    <>
    <div className={"wrapper"}>
      <div className={"textSection"}>
        <h1 className={"title"}>Mes projets</h1>
        <p className={"subtitle"}>
          Gérez et suivez l&apos;avancement de vos chantiers en temps réel.
        </p>
      </div>

      <button className={"newButton"} onClick={onNewProject}>
        <span className={"plusIcon"}>
          <Plus size={16} />
        </span>
        Nouveau projet
      </button>
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
        }

        .textSection {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .title {
          color: #00366B;
          font-size: 36px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 40px;
          letter-spacing: -0.9px;
        }

        .subtitle {
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 20px;
        }

        .newButton {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(90deg, #00366B 0%, #1B4D89 100%);
          border-radius: 8px;
          color: #FFFFFF;
          font-size: 16px;
          font-family: var(--font-lexend);
          font-weight: 600;
          line-height: 24px;
          cursor: pointer;
          transition: opacity var(--transition-fast);
          box-shadow: 0px 4px 6px -4px rgba(0, 0, 0, 0.1),
                      0px 10px 15px -3px rgba(0, 0, 0, 0.1);
          white-space: nowrap;
          position: relative;
        }

        .newButton:hover {
          opacity: 0.9;
        }

        .newButton:active {
          transform: scale(0.98);
        }

        .plusIcon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </>
  );
}