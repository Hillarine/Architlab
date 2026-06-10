"use client";

import {
  GitCommit,
  Download,
  RotateCcw,
  MoreHorizontal,
  Plus,
  FileText,
  FilePlus,
  FileMinus,
} from "lucide-react";
import { Revision } from "@/types/version";

interface VersionHistoryProps {
  revisions: Revision[];
  onNewRevision: () => void;
  onDownloadRevision: (revisionId: string) => void;
  onRestoreRevision: (revisionId: string) => void;
}

export default function VersionHistory({
  revisions,
  onNewRevision,
  onDownloadRevision,
  onRestoreRevision,
}: VersionHistoryProps) {
  return (
    <>
    <div className={"wrapper"}>
      {/* Header */}
      <div className={"header"}>
        <h3 className={"headerTitle"}>
          Historique des révisions ({revisions.length})
        </h3>
        <button className={"newRevisionButton"} onClick={onNewRevision}>
          <Plus size={16} />
          Nouvelle révision
        </button>
      </div>

      {/* Timeline */}
      <div className={"timeline"}>
        <div className={"timelineLine"} />

        {revisions.map((revision) => (
          <div key={revision.id} className={"revisionItem"}>
            {/* Dot */}
            <div
              className={`${"revisionDot"} ${
                revision.status === "published"
                  ? "revisionDotPublished"
                  : "revisionDotDraft"
              }`}
            >
              <GitCommit size={18} />
            </div>

            {/* Content */}
            <div className={"revisionContent"}>
              <div className={"revisionHeader"}>
                <div className={"revisionInfo"}>
                  <div className={"revisionTitle"}>
                    <span className={"revisionNumber"}>
                      R{String(revision.revisionNumber).padStart(3, "0")}
                    </span>
                    <span className={"revisionName"}>
                      {revision.title}
                    </span>
                    <span className={"revisionPhaseBadge"}>
                      {revision.phase}
                    </span>
                  </div>

                  <div className={"revisionMeta"}>
                    <span>{revision.author.name}</span>
                    <span className={"metaSeparator"} />
                    <span>{revision.createdAt}</span>
                  </div>
                </div>

                <div className={"revisionActions"}>
                  <button
                    className={"revisionActionBtn"}
                    onClick={() => onDownloadRevision(revision.id)}
                    title="Télécharger cette révision"
                  >
                    <Download size={16} />
                  </button>
                  <button
                    className={"revisionActionBtn"}
                    onClick={() => onRestoreRevision(revision.id)}
                    title="Restaurer cette révision"
                  >
                    <RotateCcw size={16} />
                  </button>
                  <button className={"revisionActionBtn"}>
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>

              {revision.description && (
                <p className={"revisionDescription"}>
                  {revision.description}
                </p>
              )}

              <div className={"revisionStats"}>
                {revision.filesAdded > 0 && (
                  <span className={`revisionStat statAdded`}>
                    <FilePlus size={12} />
                    +{revision.filesAdded} ajoutés
                  </span>
                )}
                {revision.filesChanged > 0 && (
                  <span className={`revisionStat statChanged`}>
                    <FileText size={12} />
                    {revision.filesChanged} modifiés
                  </span>
                )}
                {revision.filesRemoved > 0 && (
                  <span className={`revisionStat statRemoved`}>
                    <FileMinus size={12} />
                    -{revision.filesRemoved} supprimés
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .headerTitle {
          color: #00366B;
          font-size: 18px;
          font-family: var(--font-lexend);
          font-weight: 600;
        }

        .newRevisionButton {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: var(--color-primary);
          color: #FFFFFF;
          border-radius: 8px;
          font-size: 13px;
          font-family: var(--font-lexend);
          font-weight: 600;
          cursor: pointer;
          transition: background var(--transition-fast);
        }

        .newRevisionButton:hover {
          background: #00366B;
        }

        /* Timeline */
        .timeline {
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .timelineLine {
          position: absolute;
          left: 20px;
          top: 40px;
          bottom: 0;
          width: 2px;
          background: #E7E7E7;
        }

        /* Revision Item */
        .revisionItem {
          display: flex;
          gap: 20px;
          padding: 20px 0;
          position: relative;
        }

        .revisionItem + .revisionItem {
          border-top: 1px solid #F2F4F6;
        }

        .revisionDot {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          z-index: 1;
        }

        .revisionDotPublished {
          background: var(--color-primary);
          color: #FFFFFF;
        }

        .revisionDotDraft {
          background: #E0E3E5;
          color: #424750;
        }

        .revisionContent {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .revisionHeader {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .revisionInfo {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .revisionTitle {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .revisionNumber {
          color: #00366B;
          font-size: 16px;
          font-family: var(--font-lexend);
          font-weight: 600;
        }

        .revisionName {
          color: #191C1E;
          font-size: 16px;
          font-family: var(--font-lexend);
          font-weight: 400;
        }

        .revisionMeta {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #888888;
          font-size: 12px;
          font-family: var(--font-lexend);
        }

        .metaSeparator {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #B0B0B0;
        }

        .revisionDescription {
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 20px;
        }

        .revisionStats {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .revisionStat {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 12px;
          font-family: var(--font-lexend);
          font-weight: 500;
        }

        .statAdded {
          background: #D1FAE5;
          color: #064E3B;
        }

        .statChanged {
          background: #FEF3C7;
          color: #92400E;
        }

        .statRemoved {
          background: #FBDBDE;
          color: #BA1A1A;
        }

        .revisionPhaseBadge {
          padding: 4px 8px;
          border-radius: 4px;
          background: var(--color-primary-bg);
          color: var(--color-primary);
          font-size: 11px;
          font-family: var(--font-lexend);
          font-weight: 600;
        }

        .revisionActions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .revisionActionBtn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 6px;
          color: #888888;
          transition: all var(--transition-fast);
        }

        .revisionActionBtn:hover {
          background: #F2F4F6;
          color: var(--color-primary);
        }
      `}</style>
    </>
  );
}