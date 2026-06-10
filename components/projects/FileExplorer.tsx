"use client";

import { useState } from "react";
import {
  Upload, FolderPlus, Download, MoreHorizontal, Folder,
  GitBranch, Eye, FilePlus, History, GitCompare,
  MessageSquare, CheckCircle, Edit3, Move, Trash2,
  RotateCcw,
} from "lucide-react";
import { ProjectFile, FileStatus } from "@/types/file";
import {
  formatFileSize, getFileExtension, getFileTypeLabel,
  getFileIconColor, FILE_STATUS,
} from "@/types/fileUtil";
import DropdownMenu, { MenuItem } from "@/components/ui/DropdownMenu";
import { useContextMenu } from "@/hooks/useContextMenu";
import FileActionModals from "./FileActionModals";

const FILE_ACTIONS: MenuItem[] = [
  { id: "open", label: "Ouvrir", icon: <Eye size={16} /> },
  { id: "download", label: "Télécharger", icon: <Download size={16} /> },
  { id: "sep1", label: "", icon: null, separator: true },
  { id: "new_version", label: "Nouvelle version", icon: <FilePlus size={16} /> },
  { id: "history", label: "Historique des versions", icon: <History size={16} /> },
  { id: "compare", label: "Comparer les versions", icon: <GitCompare size={16} /> },
  { id: "restore", label: "Restaurer une version", icon: <RotateCcw size={16} /> },
  { id: "sep2", label: "", icon: null, separator: true },
  { id: "validate", label: "Soumettre à validation", icon: <CheckCircle size={16} /> },
  { id: "sep3", label: "", icon: null, separator: true },
  { id: "rename", label: "Renommer", icon: <Edit3 size={16} /> },
  { id: "move", label: "Déplacer", icon: <Move size={16} /> },
  { id: "sep4", label: "", icon: null, separator: true },
  { id: "delete", label: "Supprimer", icon: <Trash2 size={16} />, danger: true },
];

const STATUS_OPTIONS: FileStatus[] = ["draft", "in_review", "approved", "rejected", "obsolete"];

const defaultFolders = [
  { id: "plans", name: "Plans", count: 24 },
  { id: "coupes", name: "Coupes", count: 12 },
  { id: "facades", name: "Façades", count: 8 },
  { id: "details", name: "Détails", count: 15 },
  { id: "calculs", name: "Notes de calcul", count: 6 },
  { id: "cctp", name: "CCTP", count: 3 },
  { id: "devis", name: "Devis", count: 4 },
  { id: "admin", name: "Administratif", count: 9 },
];

interface FileExplorerProps {
  files: ProjectFile[];
  currentFolder: string;
  members: { id: string; name: string; avatar?: string }[];
  onUpload: () => void;
  onFolderClick: (folder: string) => void;
}

export default function FileExplorer({
  files, currentFolder, members, onUpload, onFolderClick,
}: FileExplorerProps) {
  const { menu, openMenu, closeMenu } = useContextMenu();
  const [changingStatus, setChangingStatus] = useState<string | null>(null);

  // Modal state
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [activeFile, setActiveFile] = useState<ProjectFile | null>(null);

  const handleMenuSelect = (actionId: string) => {
    const file = files.find((f) => f.id === menu.targetId);
    if (!file) return;

    // Download is direct, no modal
    if (actionId === "download") {
      console.log("Downloading:", file.name);
      return;
    }

    setActiveFile(file);
    setActiveAction(actionId);
  };

  const handleStatusChange = (fileId: string, newStatus: FileStatus) => {
    console.log(`Change status: ${fileId} → ${newStatus}`);
    setChangingStatus(null);
  };

  const closeModal = () => {
    setActiveAction(null);
    setActiveFile(null);
  };

  return (
    <>
  <div className={'wrapper'}>
      {/* Actions Bar */}
      <div className={'actionsBar'}>
        <div className={'folderPath'}>
          <span
            className={`pathItem ${!currentFolder ? 'pathActive' : ""}`}
            onClick={() => onFolderClick("")}
          >
            Racine
          </span>
          {currentFolder && (
            <>
              <span className={`pathSep`}>/</span>
              <span className={`pathItem pathActive`}>
                {currentFolder}
              </span>
            </>
          )}
        </div>

        <div className={'actionBtns'}>
          <button className={'btnSecondary'} onClick={() => console.log("New folder")}>
            <FolderPlus size={15} /> Nouveau dossier
          </button>
          <button className={'btnPrimary'} onClick={onUpload}>
            <Upload size={15} /> Uploader
          </button>
        </div>
      </div>

      {/* Folders */}
      {!currentFolder && (
        <div className={'foldersGrid'}>
          {defaultFolders.map((f) => (
            <div key={f.id} className={'folderCard'} onClick={() => onFolderClick(f.name)}>
              <div className={'folderIcon'}><Folder size={18} /></div>
              <div className={'folderInfo'}>
                <span className={'folderName'}>{f.name}</span>
                <span className={'folderCount'}>{f.count} fichiers</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Files Table */}
      <div className={'table'}>
        <div className={'thead'}>
          <span>Nom</span>
          <span>Version</span>
          <span>Statut</span>
          <span>Auteur</span>
          <span>Modifié</span>
          <span></span>
        </div>

        {files.map((file) => {
          const ext = getFileExtension(file.name);
          const typeLabel = getFileTypeLabel(ext);
          const iconColor = getFileIconColor(ext);
          const status = FILE_STATUS[file.status];

          return (
            <div key={file.id} className={'trow'}>
              {/* Name */}
              <div className={'nameCell'}>
                <div className={'fileIcon'} style={{ background: iconColor }}>
                  {typeLabel}
                </div>
                <div className={'nameInfo'}>
                  <span className={'fileName'}>{file.name}</span>
                  <span className={'fileMeta'}>{formatFileSize(file.size)}</span>
                </div>
              </div>

              {/* Version */}
              <div className={'versionCell'}>
                <GitBranch size={13} color="#888" />
                <span className={'versionNum'}>v{file.currentVersion}</span>
                <span className={'versionTotal'}>({file.totalVersions})</span>
              </div>

              {/* Status */}
              <div className={'statusCell'}>
                <button
                  className={'statusBadge'}
                  style={{ background: status.bg, color: status.text }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setChangingStatus(changingStatus === file.id ? null : file.id);
                  }}
                >
                  <span className={'statusDot'} style={{ background: status.dot }} />
                  {status.label}
                </button>

                {changingStatus === file.id && (
                  <div className={'statusDropdown'}>
                    {STATUS_OPTIONS.map((s) => {
                      const cfg = FILE_STATUS[s];
                      return (
                        <button
                          key={s}
                          className={'statusOption'}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusChange(file.id, s);
                          }}
                        >
                          <span className={'statusDot'} style={{ background: cfg.dot }} />
                          {cfg.label}
                          {file.status === s && (
                            <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--color-primary)" }}>✓</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Author */}
              <div className={'authorCell'}>
                <img
                  src={file.uploadedBy.avatar || `https://ui-avatars.com/api/?name=${file.uploadedBy.name}&size=22`}
                  alt="" className={'authorAvatar'}
                />
                <span className={'authorName'}>{file.uploadedBy.name}</span>
              </div>

              {/* Modified */}
              <span className={'modifiedText'}>{file.lastModified}</span>

              {/* Actions */}
              <div className={'rowActions'}>
                <button
                  className={'rowBtn'}
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log("Download:", file.name);
                  }}
                >
                  <Download size={15} />
                </button>
                <button
                  className={'rowBtn'}
                  onClick={(e) => openMenu(e, file.id)}
                >
                  <MoreHorizontal size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Context Menu */}
      <DropdownMenu
        isOpen={menu.isOpen}
        x={menu.x}
        y={menu.y}
        items={FILE_ACTIONS}
        onSelect={handleMenuSelect}
        onClose={closeMenu}
      />

      {/* Action Modals */}
      <FileActionModals
        file={activeFile}
        action={activeAction}
        onClose={closeModal}
        members={members}
      />
    </div>

        <style jsx>{`
            .wrapper { display: flex; flex-direction: column; gap: 20px; }
                    
            .actionsBar { display: flex; align-items: center; justify-content: space-between; }
                    
            .folderPath { display: flex; align-items: center; gap: 6px; }
            .pathItem { color: #888; font-size: 13px; cursor: pointer; }
            .pathItem:hover { color: var(--color-primary); }
            .pathActive { color: var(--color-primary); font-weight: 600; }
            .pathSep { color: #B0B0B0; font-size: 13px; }
                    
            .actionBtns { display: flex; gap: 8px; }
                    
            .btnPrimary, .btnSecondary {
              display: flex; align-items: center; gap: 6px;
              padding: 7px 14px; border-radius: var(--radius-lg);
              font-size: 13px; font-weight: 500; cursor: pointer;
              transition: all var(--transition-fast);
            }
                    
            .btnPrimary { background: var(--color-primary); color: white; }
            .btnPrimary:hover { background: var(--color-primary-deep); }
            .btnSecondary { background: var(--color-bg-hover); color: var(--color-text-body); border: 1px solid var(--color-border-light); }
            .btnSecondary:hover { background: #E7E7E7; }
                    
            /* Folders */
            .foldersGrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
                    
            .folderCard {
              display: flex; align-items: center; gap: 10px;
              padding: 10px 14px; background: white;
              border: 1px solid var(--color-border-light); border-radius: var(--radius-lg);
              cursor: pointer; transition: all var(--transition-fast);
            }
            .folderCard:hover { border-color: var(--color-primary-light); background: #FAFBFF; }
                    
            .folderIcon {
              width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
              background: var(--color-primary-bg); border-radius: var(--radius-lg); color: var(--color-primary);
            }
                    
            .folderInfo { display: flex; flex-direction: column; gap: 1px; }
            .folderName { color: var(--color-text-dark); font-size: 13px; font-weight: 500; }
            .folderCount { color: #888; font-size: 11px; }
                    
            /* Table */
            .table {
              background: white; border-radius: var(--radius-lg);
              border: 1px solid var(--color-border-light); overflow: hidden;
            }
                    
            .thead {
              display: grid;
              grid-template-columns: 2.5fr 0.8fr 1fr 1fr 0.7fr 70px;
              padding: 10px 18px; background: var(--color-bg-hover);
              font-size: 10px; font-weight: 700; color: var(--color-text-body);
              letter-spacing: 0.5px; text-transform: uppercase; gap: 8px;
            }
                    
            .trow {
              display: grid;
              grid-template-columns: 2.5fr 0.8fr 1fr 1fr 0.7fr 70px;
              padding: 12px 18px; gap: 8px; align-items: center;
              border-top: 1px solid #F2F4F6;
              transition: background var(--transition-fast);
            }
            .trow:hover { background: #FAFBFF; }
                    
            /* Name */
            .nameCell { display: flex; align-items: center; gap: 10px; min-width: 0; }
                    
            .fileIcon {
              width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;
              border-radius: var(--radius-md); font-size: 9px; font-weight: 800; color: white; flex-shrink: 0;
            }
                    
            .nameInfo { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
            .fileName {
              color: var(--color-text-dark); font-size: 13px; font-weight: 500;
              white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .fileMeta { color: #888; font-size: 11px; }
                    
            /* Version */
            .versionCell { display: flex; align-items: center; gap: 4px; }
            .versionNum { color: var(--color-text-body); font-size: 13px; font-weight: 500; }
            .versionTotal { color: #B0B0B0; font-size: 11px; }
                    
            /* Status */
            .statusCell { position: relative; }
                    
            .statusBadge {
              display: inline-flex; align-items: center; gap: 4px;
              padding: 3px 8px; border-radius: var(--radius-sm);
              font-size: 11px; font-weight: 600; cursor: pointer;
              border: none; font-family: var(--font-lexend);
              transition: opacity var(--transition-fast);
            }
            .statusBadge:hover { opacity: 0.85; }
                    
            .statusDot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
                    
            .statusDropdown {
              position: absolute; top: 100%; left: 0; z-index: 100;
              margin-top: 4px; padding: 4px;
              background: white; border: 1px solid var(--color-border-light);
              border-radius: var(--radius-lg); box-shadow: var(--shadow-md);
              min-width: 160px;
            }
                    
            .statusOption {
              display: flex; align-items: center; gap: 8px;
              width: 100%; padding: 7px 10px; border-radius: var(--radius-md);
              font-size: 12px; font-weight: 500; color: var(--color-text-dark);
              transition: background var(--transition-fast);
              cursor: pointer; font-family: var(--font-lexend);
            }
            .statusOption:hover { background: var(--color-bg-hover); }
                    
            /* Author */
            .authorCell { display: flex; align-items: center; gap: 6px; }
            .authorAvatar { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; }
            .authorName {
              color: var(--color-text-body); font-size: 12px;
              white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
                    
            .modifiedText { color: #888; font-size: 12px; }
                    
            /* Row actions */
            .rowActions { display: flex; align-items: center; gap: 2px; justify-content: flex-end; }
                    
            .rowBtn {
              display: flex; align-items: center; justify-content: center;
              width: 28px; height: 28px; border-radius: var(--radius-md);
              color: #888; transition: all var(--transition-fast);
            }
            .rowBtn:hover { background: var(--color-bg-hover); color: var(--color-primary); }
                    
            @media (max-width: 1100px) {
              .foldersGrid { grid-template-columns: repeat(2, 1fr); }
            }
      `}</style>
    </>
  );
}