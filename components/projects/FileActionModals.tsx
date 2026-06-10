"use client";

import { useState, useRef } from "react";
import {
  Eye, Download, FilePlus, History, GitCompare,
  RotateCcw, CheckCircle, Edit3, Move, Trash2,
  AlertTriangle, ArrowRight, Folder, File, X,
  Upload, Check, Send, MessageSquare,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { ProjectFile, FileVersion } from "@/types/file";
import {
  formatFileSize, getFileExtension, getFileTypeLabel,
  getFileIconColor, FILE_STATUS,
} from "@/types/fileUtil";
import styles from "./FileModals.module.css";

// ================================================================
// Types
// ================================================================
interface FileActionModalProps {
  file: ProjectFile | null;
  action: string | null;
  onClose: () => void;
  members: { id: string; name: string; avatar?: string }[];
}

// Mock versions
const getMockVersions = (file: ProjectFile): FileVersion[] => [
  {
    id: "v3", versionNumber: 3, fileName: file.name,
    fileSize: file.size, uploadedBy: file.uploadedBy,
    createdAt: "il y a 2h", comment: "Intégration retours MOA",
    status: "approved",
  },
  {
    id: "v2", versionNumber: 2, fileName: file.name.replace("v3", "v2"),
    fileSize: file.size - 500000, uploadedBy: { id: "2", name: "Sophie L.", avatar: "https://i.pravatar.cc/24?img=2" },
    createdAt: "3 jours", comment: "Corrections cloisons",
    status: "obsolete",
  },
  {
    id: "v1", versionNumber: 1, fileName: file.name.replace("v3", "v1"),
    fileSize: file.size - 1200000, uploadedBy: { id: "2", name: "Sophie L.", avatar: "https://i.pravatar.cc/24?img=2" },
    createdAt: "1 semaine", comment: "Version initiale",
    status: "obsolete",
  },
];

const folders = [
  "Plans", "Coupes", "Façades", "Détails",
  "Notes de calcul", "CCTP", "Devis", "Administratif",
];

// ================================================================
// Main Component
// ================================================================
export default function FileActionModals({
  file, action, onClose, members,
}: FileActionModalProps) {
  if (!file || !action) return null;

  const ext = getFileExtension(file.name);
  const typeLabel = getFileTypeLabel(ext);
  const iconColor = getFileIconColor(ext);

  const FileInfoBanner = () => (
    <div className={styles.fileInfo}>
      <div className={styles.fileInfoIcon} style={{ background: iconColor }}>
        {typeLabel}
      </div>
      <div className={styles.fileInfoText}>
        <span className={styles.fileInfoName}>{file.name}</span>
        <div className={styles.fileInfoMeta}>
          <span>{formatFileSize(file.size)}</span>
          <span className={styles.fileInfoMetaDot} />
          <span>v{file.currentVersion}</span>
          <span className={styles.fileInfoMetaDot} />
          <span>{file.uploadedBy.name}</span>
        </div>
      </div>
    </div>
  );

  switch (action) {
    case "open":
      return <PreviewModal file={file} onClose={onClose} ext={ext} typeLabel={typeLabel} iconColor={iconColor} />;
    case "new_version":
      return <NewVersionModal file={file} onClose={onClose} members={members} Banner={FileInfoBanner} />;
    case "history":
      return <VersionHistoryModal file={file} onClose={onClose} Banner={FileInfoBanner} />;
    case "compare":
      return <CompareModal file={file} onClose={onClose} Banner={FileInfoBanner} />;
    case "restore":
      return <RestoreModal file={file} onClose={onClose} Banner={FileInfoBanner} />;
    case "validate":
      return <ValidationModal file={file} onClose={onClose} members={members} Banner={FileInfoBanner} />;
    case "rename":
      return <RenameModal file={file} onClose={onClose} Banner={FileInfoBanner} />;
    case "move":
      return <MoveModal file={file} onClose={onClose} Banner={FileInfoBanner} />;
    case "delete":
      return <DeleteModal file={file} onClose={onClose} />;
    default:
      return null;
  }
}

// ================================================================
// 1. PREVIEW MODAL
// ================================================================
function PreviewModal({
  file, onClose, ext, typeLabel, iconColor,
}: {
  file: ProjectFile; onClose: () => void; ext: string; typeLabel: string; iconColor: string;
}) {
  const isImage = ["jpg", "jpeg", "png", "svg"].includes(ext);
  const isPdf = ext === "pdf";

  return (
    <Modal isOpen onClose={onClose} title={file.name} size="xlarge">
      <div className={styles.previewContainer}>
        {isImage ? (
          <img
            src={`https://picsum.photos/800/500?random=${file.id}`}
            alt={file.name}
            className={styles.previewImage}
          />
        ) : isPdf ? (
          <iframe
            src="about:blank"
            className={styles.previewPdf}
            title="PDF Preview"
          />
        ) : (
          <div className={styles.previewPlaceholder}>
            <div className={styles.previewPlaceholderIcon}>
              <File size={36} />
            </div>
            <div>
              <p className={styles.previewPlaceholderType}>{typeLabel}</p>
              <p className={styles.previewPlaceholderText}>
                Prévisualisation non disponible pour ce format.
                <br />
                Téléchargez le fichier pour le consulter.
              </p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

// ================================================================
// 2. NEW VERSION MODAL
// ================================================================
function NewVersionModal({
  file, onClose, members, Banner,
}: {
  file: ProjectFile; onClose: () => void; members: { id: string; name: string; avatar?: string }[];
  Banner: React.FC;
}) {
  const [comment, setComment] = useState("");
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleCommentChange = (value: string) => {
    setComment(value);
    const lastAt = value.lastIndexOf("@");
    if (lastAt !== -1) {
      const after = value.slice(lastAt + 1);
      if (!after.includes(" ") && after.length < 20) {
        setMentionQuery(after.toLowerCase());
        setShowMentions(true);
        return;
      }
    }
    setShowMentions(false);
  };

  const insertMention = (name: string) => {
    const lastAt = comment.lastIndexOf("@");
    setComment(comment.slice(0, lastAt) + `@${name} `);
    setShowMentions(false);
  };

  const filtered = members.filter((m) => m.name.toLowerCase().includes(mentionQuery));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      isOpen onClose={onClose}
      title={`Nouvelle version — v${file.currentVersion + 1}`}
      size="medium"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handleSubmit} loading={loading} disabled={!selectedFile}>
            <Upload size={15} /> Publier v{file.currentVersion + 1}
          </Button>
        </>
      }
    >
      <Banner />

      <div className={styles.formField}>
        <label className={styles.formLabel}>Fichier de remplacement</label>
        <input
          ref={fileRef}
          type="file"
          style={{ display: "none" }}
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
        />
        <button
          className={styles.formInput}
          style={{ cursor: "pointer", textAlign: "left", color: selectedFile ? "var(--color-text-dark)" : "#A1A1AA" }}
          onClick={() => fileRef.current?.click()}
        >
          {selectedFile ? selectedFile.name : "Cliquez pour sélectionner un fichier..."}
        </button>
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel}>Message de révision</label>
        <div className={styles.mentionWrapper}>
          {showMentions && filtered.length > 0 && (
            <div className={styles.mentionDropdown}>
              {filtered.map((m) => (
                <div key={m.id} className={styles.mentionItem} onClick={() => insertMention(m.name)}>
                  <img
                    src={m.avatar || `https://ui-avatars.com/api/?name=${m.name}&size=22`}
                    alt="" className={styles.mentionItemAvatar}
                  />
                  <span className={styles.mentionItemName}>{m.name}</span>
                </div>
              ))}
            </div>
          )}
          <textarea
            className={styles.mentionTextarea}
            placeholder="Décrivez les modifications... Tapez @ pour mentionner"
            value={comment}
            onChange={(e) => handleCommentChange(e.target.value)}
          />
          <span className={styles.mentionHint}>
            <MessageSquare size={11} style={{ display: "inline", marginRight: 4 }} />
            Tapez @ pour mentionner un membre du projet
          </span>
        </div>
      </div>
    </Modal>
  );
}

// ================================================================
// 3. VERSION HISTORY MODAL
// ================================================================
function VersionHistoryModal({
  file, onClose, Banner,
}: {
  file: ProjectFile; onClose: () => void; Banner: React.FC;
}) {
  const versions = getMockVersions(file);

  return (
    <Modal isOpen onClose={onClose} title="Historique des versions" size="large">
      <Banner />

      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {versions.map((v) => {
          const s = FILE_STATUS[v.status];
          const isCurrent = v.versionNumber === versions[0].versionNumber;

          return (
            <div
              key={v.id}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: isCurrent ? "14px 12px" : "14px 0",
                borderBottom: "1px solid #F2F4F6",
                background: isCurrent ? "rgba(27,77,137,0.03)" : "transparent",
                borderRadius: isCurrent ? "var(--radius-lg)" : 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: isCurrent ? "var(--color-primary)" : "#E0E3E5",
                  color: isCurrent ? "white" : "#424750",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700, flexShrink: 0,
                }}>
                  {isCurrent ? <Check size={12} /> : v.versionNumber}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>
                      v{v.versionNumber} {isCurrent && "— Actuelle"}
                    </span>
                    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 4, background: s.bg, color: s.text }}>
                      {s.label}
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: "#424750" }}>{v.comment}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#888" }}>
                    <img src={v.uploadedBy.avatar} alt="" style={{ width: 18, height: 18, borderRadius: "50%", objectFit: "cover" }} />
                    <span>{v.uploadedBy.name}</span>
                    <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#B0B0B0" }} />
                    <span>{v.createdAt}</span>
                    <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#B0B0B0" }} />
                    <span>{formatFileSize(v.fileSize)}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 6 }}>
                <button style={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, color: "#888" }} title="Prévisualiser">
                  <Eye size={15} />
                </button>
                <button style={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, color: "#888" }} title="Télécharger">
                  <Download size={15} />
                </button>
                {!isCurrent && (
                  <button style={{
                    display: "flex", alignItems: "center", gap: 4,
                    padding: "5px 10px", background: "var(--color-primary-bg)",
                    color: "var(--color-primary)", borderRadius: 6,
                    fontSize: 11, fontWeight: 600,
                  }}>
                    <RotateCcw size={12} /> Restaurer
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

// ================================================================
// 4. COMPARE MODAL
// ================================================================
function CompareModal({
  file, onClose, Banner,
}: {
  file: ProjectFile; onClose: () => void; Banner: React.FC;
}) {
  const versions = getMockVersions(file);
  const [vLeft, setVLeft] = useState(versions[1]?.id || "");
  const [vRight, setVRight] = useState(versions[0]?.id || "");

  return (
    <Modal
      isOpen onClose={onClose}
      title="Comparer les versions"
      size="large"
      footer={
        <Button variant="outline" onClick={onClose}>Fermer</Button>
      }
    >
      <Banner />

      <div className={styles.compareColumns}>
        <div className={styles.compareColumn}>
          <span className={styles.formLabel}>Version de référence</span>
          {versions.map((v) => (
            <div
              key={v.id}
              className={`${styles.compareVersionCard} ${vLeft === v.id ? styles.selected : ""}`}
              onClick={() => setVLeft(v.id)}
            >
              <span className={styles.compareVersionLabel}>v{v.versionNumber}</span>
              <span className={styles.compareVersionMeta}>{v.comment} — {v.createdAt}</span>
            </div>
          ))}
        </div>

        <div className={styles.compareArrow}>
          <ArrowRight size={24} />
        </div>

        <div className={styles.compareColumn}>
          <span className={styles.formLabel}>Version à comparer</span>
          {versions.map((v) => (
            <div
              key={v.id}
              className={`${styles.compareVersionCard} ${vRight === v.id ? styles.selected : ""}`}
              onClick={() => setVRight(v.id)}
            >
              <span className={styles.compareVersionLabel}>v{v.versionNumber}</span>
              <span className={styles.compareVersionMeta}>{v.comment} — {v.createdAt}</span>
            </div>
          ))}
        </div>
      </div>

      {vLeft && vRight && vLeft !== vRight && (
        <div className={styles.diffResult} style={{ marginTop: 20 }}>
          <span style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Différences détectées</span>
          <div className={`${styles.diffItem} ${styles.diffChanged}`}>
            <Edit3 size={14} /> Taille : {formatFileSize(versions.find((v) => v.id === vLeft)?.fileSize || 0)} → {formatFileSize(versions.find((v) => v.id === vRight)?.fileSize || 0)}
          </div>
          <div className={`${styles.diffItem} ${styles.diffChanged}`}>
            <Edit3 size={14} /> Auteur modifié
          </div>
          <div className={`${styles.diffItem} ${styles.diffAdded}`}>
            <FilePlus size={14} /> Commentaire ajouté
          </div>
        </div>
      )}
    </Modal>
  );
}

// ================================================================
// 5. RESTORE MODAL
// ================================================================
function RestoreModal({
  file, onClose, Banner,
}: {
  file: ProjectFile; onClose: () => void; Banner: React.FC;
}) {
  const versions = getMockVersions(file).filter((v) => v.versionNumber < file.currentVersion);
  const [selected, setSelected] = useState(versions[0]?.id || "");
  const [loading, setLoading] = useState(false);

  const handleRestore = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      isOpen onClose={onClose}
      title="Restaurer une version"
      size="medium"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handleRestore} loading={loading}>
            <RotateCcw size={14} /> Restaurer cette version
          </Button>
        </>
      }
    >
      <Banner />

      <div className={styles.warningBox}>
        <AlertTriangle size={18} className={styles.warningIcon} />
        <div className={styles.warningText}>
          <span className={styles.warningTitle}>Attention</span>
          <span className={styles.warningDesc}>
            La restauration créera une nouvelle version (v{file.currentVersion + 1}) avec le contenu de la version sélectionnée. La version actuelle ne sera pas supprimée.
          </span>
        </div>
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel}>Sélectionnez la version à restaurer</label>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {versions.map((v) => (
            <div
              key={v.id}
              className={`${styles.compareVersionCard} ${selected === v.id ? styles.selected : ""}`}
              onClick={() => setSelected(v.id)}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className={styles.compareVersionLabel}>v{v.versionNumber} — {v.comment}</span>
                {selected === v.id && <Check size={16} color="var(--color-primary)" />}
              </div>
              <span className={styles.compareVersionMeta}>
                {v.uploadedBy.name} • {v.createdAt} • {formatFileSize(v.fileSize)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}

// ================================================================
// 6. VALIDATION MODAL
// ================================================================
function ValidationModal({
  file, onClose, members, Banner,
}: {
  file: ProjectFile; onClose: () => void;
  members: { id: string; name: string; avatar?: string }[];
  Banner: React.FC;
}) {
  const [title, setTitle] = useState(`Validation ${file.name}`);
  const [description, setDescription] = useState("");
  const [reviewers, setReviewers] = useState<string[]>([]);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDescChange = (value: string) => {
    setDescription(value);
    const lastAt = value.lastIndexOf("@");
    if (lastAt !== -1) {
      const after = value.slice(lastAt + 1);
      if (!after.includes(" ") && after.length < 20) {
        setMentionQuery(after.toLowerCase());
        setShowMentions(true);
        return;
      }
    }
    setShowMentions(false);
  };

  const insertMention = (name: string) => {
    const lastAt = description.lastIndexOf("@");
    setDescription(description.slice(0, lastAt) + `@${name} `);
    setShowMentions(false);
  };

  const filtered = members.filter((m) =>
    m.name.toLowerCase().includes(mentionQuery) && !reviewers.includes(m.id)
  );

  const addReviewer = (id: string) => {
    if (!reviewers.includes(id)) setReviewers([...reviewers, id]);
  };

  const removeReviewer = (id: string) => {
    setReviewers(reviewers.filter((r) => r !== id));
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      isOpen onClose={onClose}
      title="Soumettre à validation"
      size="medium"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handleSubmit} loading={loading} disabled={reviewers.length === 0}>
            <Send size={14} /> Soumettre
          </Button>
        </>
      }
    >
      <Banner />

      <div className={styles.formField}>
        <label className={styles.formLabel}>Titre de la demande</label>
        <input
          className={styles.formInput}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel}>Description & instructions</label>
        <div className={styles.mentionWrapper}>
          {showMentions && filtered.length > 0 && (
            <div className={styles.mentionDropdown}>
              {filtered.map((m) => (
                <div key={m.id} className={styles.mentionItem} onClick={() => insertMention(m.name)}>
                  <img src={m.avatar || `https://ui-avatars.com/api/?name=${m.name}&size=22`} alt="" className={styles.mentionItemAvatar} />
                  <span className={styles.mentionItemName}>{m.name}</span>
                </div>
              ))}
            </div>
          )}
          <textarea
            className={styles.mentionTextarea}
            placeholder="Décrivez ce qui doit être validé... Tapez @ pour mentionner"
            value={description}
            onChange={(e) => handleDescChange(e.target.value)}
          />
          <span className={styles.mentionHint}>Tapez @ pour mentionner</span>
        </div>
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel}>Validateurs</label>
        <select
          className={styles.formSelect}
          onChange={(e) => { if (e.target.value) addReviewer(e.target.value); e.target.value = ""; }}
        >
          <option value="">Ajouter un validateur...</option>
          {members.filter((m) => !reviewers.includes(m.id)).map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>

        {reviewers.length > 0 && (
          <div className={styles.reviewersList}>
            {reviewers.map((rId) => {
              const member = members.find((m) => m.id === rId);
              if (!member) return null;
              return (
                <div key={rId} className={styles.reviewerItem}>
                  <div className={styles.reviewerInfo}>
                    <img
                      src={member.avatar || `https://ui-avatars.com/api/?name=${member.name}&size=28`}
                      alt="" className={styles.reviewerAvatar}
                    />
                    <span className={styles.reviewerName}>{member.name}</span>
                  </div>
                  <button className={styles.reviewerRemove} onClick={() => removeReviewer(rId)}>
                    <X size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
}

// ================================================================
// 7. RENAME MODAL
// ================================================================
function RenameModal({
  file, onClose, Banner,
}: {
  file: ProjectFile; onClose: () => void; Banner: React.FC;
}) {
  const ext = getFileExtension(file.name);
  const nameWithoutExt = file.name.replace(`.${ext}`, "");
  const [name, setName] = useState(nameWithoutExt);
  const [loading, setLoading] = useState(false);

  const handleRename = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      isOpen onClose={onClose}
      title="Renommer le fichier"
      size="small"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handleRename} loading={loading} disabled={!name.trim()}>
            Renommer
          </Button>
        </>
      }
    >
      <Banner />

      <div className={styles.formField}>
        <label className={styles.formLabel}>Nouveau nom</label>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <input
            className={styles.formInput}
            style={{ flex: 1 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
          <span style={{ fontSize: 13, color: "#888", fontWeight: 500 }}>.{ext}</span>
        </div>
      </div>
    </Modal>
  );
}

// ================================================================
// 8. MOVE MODAL
// ================================================================
function MoveModal({
  file, onClose, Banner,
}: {
  file: ProjectFile; onClose: () => void; Banner: React.FC;
}) {
  const [selectedFolder, setSelectedFolder] = useState(file.folder);
  const [loading, setLoading] = useState(false);

  const handleMove = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      isOpen onClose={onClose}
      title="Déplacer le fichier"
      size="small"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handleMove} loading={loading} disabled={selectedFolder === file.folder}>
            <Move size={14} /> Déplacer
          </Button>
        </>
      }
    >
      <Banner />

      <div className={styles.formField}>
        <label className={styles.formLabel}>
          Dossier actuel : <strong>{file.folder}</strong>
        </label>
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel}>Déplacer vers</label>
        <div className={styles.folderTree}>
          {folders.map((f) => (
            <div
              key={f}
              className={`${styles.folderTreeItem} ${selectedFolder === f ? styles.selected : ""}`}
              onClick={() => setSelectedFolder(f)}
            >
              <span className={styles.folderTreeIcon}>
                <Folder size={16} />
              </span>
              {f}
              {selectedFolder === f && <Check size={14} style={{ marginLeft: "auto" }} />}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}

// ================================================================
// 9. DELETE MODAL
// ================================================================
function DeleteModal({
  file, onClose,
}: {
  file: ProjectFile; onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      isOpen onClose={onClose}
      title="Supprimer le fichier"
      size="small"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button
            onClick={handleDelete}
            loading={loading}
            disabled={confirmText !== file.name}
          >
            <Trash2 size={14} /> Supprimer définitivement
          </Button>
        </>
      }
    >
      <div className={styles.deleteBox}>
        <div className={styles.deleteIcon}>
          <Trash2 size={28} />
        </div>
        <h3 className={styles.deleteTitle}>Êtes-vous sûr ?</h3>
        <p className={styles.deleteDesc}>
          Cette action est irréversible. Le fichier et toutes ses versions ({file.totalVersions}) seront définitivement supprimés.
        </p>
        <span className={styles.deleteFileName}>{file.name}</span>
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel}>
          Tapez <strong>{file.name}</strong> pour confirmer
        </label>
        <input
          className={styles.formInput}
          placeholder={file.name}
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          style={{
            borderColor: confirmText && confirmText !== file.name ? "var(--color-error)" : undefined,
          }}
        />
      </div>
    </Modal>
    
  );
}