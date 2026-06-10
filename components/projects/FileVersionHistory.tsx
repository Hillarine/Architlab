"use client";

import { Download, RotateCcw, Eye, Check } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { FileVersion } from "@/types/file";
import { FILE_STATUS, formatFileSize } from "@/types/fileUtil";

const mockVersions: FileVersion[] = [
  { id: "v3", versionNumber: 3, fileName: "Plan_RDC_v3.dwg", fileSize: 15400000, uploadedBy: { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/24?img=1" }, createdAt: "il y a 2h", comment: "Intégration retours MOA", status: "approved" },
  { id: "v2", versionNumber: 2, fileName: "Plan_RDC_v2.dwg", fileSize: 14800000, uploadedBy: { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/24?img=1" }, createdAt: "3 jours", comment: "Corrections cloisons", status: "obsolete" },
  { id: "v1", versionNumber: 1, fileName: "Plan_RDC_v1.dwg", fileSize: 13200000, uploadedBy: { id: "2", name: "Sophie L.", avatar: "https://i.pravatar.cc/24?img=2" }, createdAt: "1 semaine", comment: "Version initiale", status: "obsolete" },
];

interface Props {
  fileId: string;
  onClose: () => void;
  onRestore: (versionId: string) => void;
}

export default function FileVersionHistory({ fileId, onClose, onRestore }: Props) {
  return (
    <>
    <Modal isOpen={true} onClose={onClose} title="Historique des versions" size="large">
      <div className={"list"}>
        {mockVersions.map((v) => {
          const statusCfg = FILE_STATUS[v.status];
          const isCurrent = v.versionNumber === mockVersions[0].versionNumber;

          return (
            <div key={v.id} className={`versionItem ${isCurrent ? "current" : ""}`}>
              <div className={"versionLeft"}>
                <div className={`versionDot ${isCurrent ? "dotCurrent" : "dotOld"}`}>
                  {isCurrent ? <Check size={12} /> : <span>{v.versionNumber}</span>}
                </div>
                <div className={"versionInfo"}>
                  <div className={"versionHeader"}>
                    <span className={"versionLabel"}>
                      v{v.versionNumber} {isCurrent && "— Actuelle"}
                    </span>
                    <span className={"statusBadge"} style={{ background: statusCfg.bg, color: statusCfg.text }}>
                      {statusCfg.label}
                    </span>
                  </div>
                  <p className={"versionComment"}>{v.comment}</p>
                  <div className={"versionMeta"}>
                    <img src={v.uploadedBy.avatar} alt="" className={"versionAvatar"} />
                    <span>{v.uploadedBy.name}</span>
                    <span className={"metaDot"} />
                    <span>{v.createdAt}</span>
                    <span className={"metaDot"} />
                    <span>{formatFileSize(v.fileSize)}</span>
                  </div>
                </div>
              </div>

              <div className={"versionActions"}>
                <button className={"vBtn"} title="Prévisualiser"><Eye size={15} /></button>
                <button className={"vBtn"} title="Télécharger"><Download size={15} /></button>
                {!isCurrent && (
                  <button
                    className={"restoreBtn"}
                    onClick={() => onRestore(v.id)}
                  >
                    <RotateCcw size={13} /> Restaurer
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>

        <style jsx>{`
        .list { display: flex; flex-direction: column; gap: 0; }

        .versionItem {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 0; border-bottom: 1px solid #F2F4F6;
        }

        .versionItem.current { background: rgba(27, 77, 137, 0.03); padding: 16px 12px; border-radius: var(--radius-lg); margin: -4px -12px; }

        .versionLeft { display: flex; align-items: flex-start; gap: 14px; }

        .versionDot {
          width: 28px; height: 28px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; font-size: 11px; font-weight: 700;
        }
        .dotCurrent { background: var(--color-primary); color: white; }
        .dotOld { background: #E0E3E5; color: #424750; }

        .versionInfo { display: flex; flex-direction: column; gap: 4px; }

        .versionHeader { display: flex; align-items: center; gap: 8px; }
        .versionLabel { font-size: 13px; font-weight: 600; color: var(--color-text-dark); }

        .statusBadge {
          display: inline-flex; align-items: center;
          padding: 2px 7px; border-radius: var(--radius-sm);
          font-size: 10px; font-weight: 600;
        }

        .versionComment { font-size: 12px; color: var(--color-text-body); }

        .versionMeta {
          display: flex; align-items: center; gap: 6px;
          font-size: 11px; color: #888;
        }

        .versionAvatar { width: 18px; height: 18px; border-radius: 50%; object-fit: cover; }
        .metaDot { width: 3px; height: 3px; border-radius: 50%; background: #B0B0B0; }

        .versionActions { display: flex; align-items: center; gap: 6px; }

        .vBtn {
          display: flex; align-items: center; justify-content: center;
          width: 30px; height: 30px; border-radius: var(--radius-md);
          color: #888; transition: all var(--transition-fast);
        }
        .vBtn:hover { background: var(--color-bg-hover); color: var(--color-primary); }

        .restoreBtn {
          display: flex; align-items: center; gap: 4px;
          padding: 5px 10px; background: var(--color-primary-bg);
          color: var(--color-primary); border-radius: var(--radius-md);
          font-size: 11px; font-weight: 600;
          transition: all var(--transition-fast);
        }
        .restoreBtn:hover { background: #D5E4F7; }
      `}</style>
    </>
  );
}