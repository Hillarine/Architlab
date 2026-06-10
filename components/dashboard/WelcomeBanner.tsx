"use client";

import { Plus } from "lucide-react";


interface WelcomeBannerProps {
  userName: string;
  date: string;
  onNewProject?: () => void;
}

export default function WelcomeBanner({
  userName,
  date,
  onNewProject,
}: WelcomeBannerProps) {
  return (
    <>
    <div className="wrapper">
      <div className="pageHeader">
        <h1 className="pageTitle">Dashboard</h1>
        <span className="breadcrumb">Dashboard</span>
      </div>

      <div className="banner">
        <div className="bannerText">
          <h2 className="welcomeTitle">Bienvenue, {userName}</h2>
          <p className="welcomeSubtitle">
            {date} • Votre atelier numérique est prêt.
          </p>
        </div>

        <button className="newProjectButton" onClick={onNewProject}>
          <div className="plusIcon">
            <Plus size={14} color="white" />
          </div>
          Nouveau projet
        </button>
      </div>
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .pageHeader {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .pageTitle {
          color: #2A2A2A;
          font-size: 24px;
          font-family: var(--font-lexend);
          font-weight: 600;
          line-height: 1.3;

        }

        .breadcrumb {
          color: #888888;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 1.5;
        }

        .banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
        }

        .bannerText {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .welcomeTitle {
          color: #00366B;
          font-size: 24px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 40px;
          letter-spacing: -0.9px;
        }

        .welcomeSubtitle {
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 300;
          line-height: 24px;
        }

        .newProjectButton {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: #00366B;
          border-radius: 8px;
          color: var(--color-white);
          font-size: 16px;
          font-family: var(--font-lexend);
          font-weight: 500;
          line-height: 24px;
          cursor: pointer;
          transition: background var(--transition-fast);
          white-space: nowrap;
        }

        .newProjectButton:hover {
          background: var(--color-primary);
        }

        .plusIcon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }
      `}</style>
    </>
  );
}