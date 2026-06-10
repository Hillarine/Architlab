"use client";

import {
  GitCommit, Download, RotateCcw, MoreHorizontal,
  Plus, FileText, FilePlus, FileMinus, Lock,
} from "lucide-react";
import { Revision } from "@/types/version";

interface Props {
  revisions: Revision[];
  onNewRevision: () => void;
  onCloseRevision: (id: string) => void;
  onDownload: (id: string) => void;
  onRestore: (id: string) => void;
  isOwner: boolean;
}

export default function RevisionTimeline({
  revisions, onNewRevision, onCloseRevision, onDownload, onRestore, isOwner,
}: Props) {
  return (
    <>
    <div className={"wrapper"}>
      <div className={"header"}>
        <h3 className={"title"}>Historique des révisions ({revisions.length})</h3>
        <button className={"newBtn"} onClick={onNewRevision}>
          <Plus size={15} /> Nouvelle révision
        </button>
      </div>

      <div className={"timeline"}>
        <div className={"line"} />

        {revisions.map((rev) => (
          <div key={rev.id} className={"item"}>
            <div className={`${"dot"} ${
              rev.status === "closed" ? "dotClosed" :
              rev.status === "published" ? "dotPublished" : "dotDraft"
            }`}>
              {rev.status === "closed" ? <Lock size={14} /> : <GitCommit size={16} />}
            </div>

            <div className={"content"}>
              <div className={"contentHeader"}>
                <div className={"contentInfo"}>
                  <div className={"contentTitle"}>
                    <span className={"revNum"}>R{String(rev.revisionNumber).padStart(3, "0")}</span>
                    <span className={"revName"}>{rev.title}</span>
                    <span className={"phaseBadge"}>{rev.phase}</span>
                    {rev.status === "closed" && (
                      <span className={"closedBadge"}>Clôturée</span>
                    )}
                  </div>
                  <div className={"contentMeta"}>
                    <span>{rev.author.name}</span>
                    <span className={"metaDot"} />
                    <span>{rev.createdAt}</span>
                  </div>
                </div>

                <div className={"contentActions"}>
                  <button className={"actionBtn"} onClick={() => onDownload(rev.id)} title="Télécharger">
                    <Download size={15} />
                  </button>
                  {rev.status !== "closed" && (
                    <button className={"actionBtn"} onClick={() => onRestore(rev.id)} title="Restaurer">
                      <RotateCcw size={15} />
                    </button>
                  )}
                  {isOwner && rev.status === "published" && (
                    <button
                      className={"closeBtn"}
                      onClick={() => onCloseRevision(rev.id)}
                      title="Clôturer cette révision"
                    >
                      <Lock size={13} /> Clôturer
                    </button>
                  )}
                </div>
              </div>

              {rev.description && (
                <p className={"description"}>{rev.description}</p>
              )}

              <div className={"stats"}>
                {rev.filesAdded > 0 && (
                  <span className={`${"stat"} ${"statAdded"}`}>
                    <FilePlus size={11} /> +{rev.filesAdded}
                  </span>
                )}
                {rev.filesChanged > 0 && (
                  <span className={`${"stat"} ${"statChanged"}`}>
                    <FileText size={11} /> {rev.filesChanged} modifiés
                  </span>
                )}
                {rev.filesRemoved > 0 && (
                  <span className={`${"stat"} ${"statRemoved"}`}>
                    <FileMinus size={11} /> -{rev.filesRemoved}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

        <style jsx>{`
        .wrapper { display: flex; flex-direction: column; gap: 20px; }
                
        .header { display: flex; align-items: center; justify-content: space-between; }
        .title { color: var(--color-primary-deep); font-size: 16px; font-weight: 600; }
                
        .newBtn {
          display: flex; align-items: center; gap: 5px;
          padding: 7px 14px; background: var(--color-primary);
          color: white; border-radius: var(--radius-lg);
          font-size: 13px; font-weight: 600;
          transition: background var(--transition-fast);
        }
        .newBtn:hover { background: var(--color-primary-deep); }
                
        .timeline { position: relative; display: flex; flex-direction: column; }
                
        .line {
          position: absolute; left: 18px; top: 36px; bottom: 0;
          width: 2px; background: var(--color-border-light);
        }
                
        .item {
          display: flex; gap: 16px; padding: 16px 0;
          position: relative;
        }
        .item + .item { border-top: 1px solid #F2F4F6; }
                
        .dot {
          width: 36px; height: 36px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; z-index: 1;
        }
                
        .dotPublished { background: var(--color-primary); color: white; }
        .dotDraft { background: #E0E3E5; color: #424750; }
        .dotClosed { background: #F59E0B; color: white; }
                
        .content { flex: 1; display: flex; flex-direction: column; gap: 8px; }
                
        .contentHeader { display: flex; align-items: flex-start; justify-content: space-between; }
        .contentInfo { display: flex; flex-direction: column; gap: 3px; }
                
        .contentTitle { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .revNum { color: var(--color-primary-deep); font-size: 14px; font-weight: 600; }
        .revName { color: var(--color-text-dark); font-size: 14px; }
                
        .phaseBadge {
          padding: 2px 8px; background: var(--color-primary-bg);
          color: var(--color-primary); border-radius: var(--radius-sm);
          font-size: 10px; font-weight: 600;
        }
                
        .closedBadge {
          padding: 2px 8px; background: #FEF3C7;
          color: #92400E; border-radius: var(--radius-sm);
          font-size: 10px; font-weight: 600;
        }
                
        .contentMeta { display: flex; align-items: center; gap: 8px; color: #888; font-size: 11px; }
        .metaDot { width: 3px; height: 3px; border-radius: 50%; background: #B0B0B0; }
                
        .description { color: var(--color-text-body); font-size: 13px; line-height: 1.5; }
                
        .contentActions { display: flex; align-items: center; gap: 6px; }
                
        .actionBtn {
          display: flex; align-items: center; justify-content: center;
          width: 30px; height: 30px; border-radius: var(--radius-md);
          color: #888; transition: all var(--transition-fast);
        }
        .actionBtn:hover { background: var(--color-bg-hover); color: var(--color-primary); }
                
        .closeBtn {
          display: flex; align-items: center; gap: 4px;
          padding: 5px 10px; background: #FEF3C7;
          color: #92400E; border-radius: var(--radius-md);
          font-size: 11px; font-weight: 600;
          transition: all var(--transition-fast);
        }
        .closeBtn:hover { background: #FDE68A; }
                
        .stats { display: flex; align-items: center; gap: 10px; }
                
        .stat {
          display: flex; align-items: center; gap: 3px;
          padding: 3px 8px; border-radius: var(--radius-sm);
          font-size: 11px; font-weight: 500;
        }
        .statAdded { background: #D1FAE5; color: #064E3B; }
        .statChanged { background: #FEF3C7; color: #92400E; }
        .statRemoved { background: #FBDBDE; color: #BA1A1A; }
      `}</style>
    </>
  );
}