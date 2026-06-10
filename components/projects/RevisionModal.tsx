"use client";

import { useState, useRef } from "react";
import { Upload, MessageSquare, X } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import {
  formatFileSize, getFileExtension, getFileTypeLabel, getFileIconColor,
} from "@/types/fileUtil";
import modalStyles from "./FileModals.module.css";


interface RevisionModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  currentPhase: string;
  members: { id: string; name: string; avatar?: string }[];
}

interface UploadingFile {
  id: string;
  file: File;
  progress: number;
}

export default function RevisionModal({
  isOpen, onClose, projectName, currentPhase, members,
}: RevisionModalProps) {
  const [files, setFiles] = useState<UploadingFile[]>([]);
  const [comment, setComment] = useState("");
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = (fileList: FileList | File[]) => {
    const arr = Array.from(fileList);
    const newUploads: UploadingFile[] = arr.map((f) => ({
      id: Math.random().toString(36).slice(2),
      file: f,
      progress: 0,
    }));
    setFiles((prev) => [...prev, ...newUploads]);

    // Simulate progress
    newUploads.forEach((u) => {
      let p = 0;
      const iv = setInterval(() => {
        p += Math.random() * 20;
        if (p >= 100) {
          p = 100;
          clearInterval(iv);
        }
        setFiles((prev) =>
          prev.map((f) => (f.id === u.id ? { ...f, progress: Math.min(p, 100) } : f))
        );
      }, 150);
    });
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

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

  const handlePublish = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setFiles([]);
    setComment("");
    onClose();
  };

  return (
    <>
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nouvelle révision"
      size="large"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handlePublish} loading={loading} disabled={files.length === 0}>
            Publier la révision
          </Button>
        </>
      }
    >
      {/* Project info */}
      <div className={'info'}>
        <div className={'infoRow'}>
          <span className={'infoLabel'}>Projet</span>
          <span className={'infoValue'}>{projectName}</span>
        </div>
        <div className={'infoRow'}>
          <span className={'infoLabel'}>Phase</span>
          <span className={'infoBadge'}>{currentPhase}</span>
        </div>
      </div>

      {/* Dropzone */}
      <div
        className={`dropzone ${isDragging ? 'dropzoneActive' : ""}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileRef.current?.click()}
      >
        <input
          ref={fileRef}
          type="file"
          multiple
          style={{ display: "none" }}
          onChange={(e) => { if (e.target.files) handleFiles(e.target.files); }}
        />
        <div className={'dropzoneIcon'}><Upload size={24} /></div>
        <div className={'dropzoneText'}>
          <p className={'dropzoneTitle'}>
            Glissez vos fichiers ou <span>parcourir</span>
          </p>
          <p className={'dropzoneSub'}>DWG, PDF, IFC, images... • Max 5GB</p>
        </div>
      </div>

      {/* Uploaded files */}
      {files.length > 0 && (
        <div className={'uploadList'}>
          {files.map((u) => {
            const ext = getFileExtension(u.file.name);
            const typeLabel = getFileTypeLabel(ext);
            const iconColor = getFileIconColor(ext);
            const done = u.progress >= 100;

            return (
              <div key={u.id} className={'uploadItem'}>
                <div className={'uploadIcon'} style={{ background: iconColor }}>
                  {typeLabel}
                </div>
                <div className={'uploadInfo'}>
                  <div className={'uploadHeader'}>
                    <span className={'uploadName'}>{u.file.name}</span>
                    <span className={'uploadPercent'}>
                      {done ? "✓" : `${Math.round(u.progress)}%`}
                    </span>
                  </div>
                  <div className={'uploadBar'}>
                    <div
                      className={'uploadBarFill'}
                      style={{
                        width: `${u.progress}%`,
                        background: done ? "var(--color-success)" : "var(--color-primary)",
                      }}
                    />
                  </div>
                  <span className={'uploadSize'}>{formatFileSize(u.file.size)}</span>
                </div>
                <button className={'uploadRemove'} onClick={() => removeFile(u.id)}>
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Comment with mentions */}
      <div className={modalStyles.formField} style={{ marginTop: 16 }}>
        <label className={modalStyles.formLabel}>
          Message de révision (équivalent commit message)
        </label>
        <div className={modalStyles.mentionWrapper}>
          {showMentions && filtered.length > 0 && (
            <div className={modalStyles.mentionDropdown}>
              {filtered.map((m) => (
                <div key={m.id} className={modalStyles.mentionItem} onClick={() => insertMention(m.name)}>
                  <img
                    src={m.avatar || `https://ui-avatars.com/api/?name=${m.name}&size=22`}
                    alt="" className={modalStyles.mentionItemAvatar}
                  />
                  <span className={modalStyles.mentionItemName}>{m.name}</span>
                </div>
              ))}
            </div>
          )}
          <textarea
            className={modalStyles.mentionTextarea}
            placeholder="Décrivez les modifications... Tapez @ pour notifier un membre"
            value={comment}
            onChange={(e) => handleCommentChange(e.target.value)}
          />
          <span className={modalStyles.mentionHint}>
            <MessageSquare size={11} style={{ display: "inline", marginRight: 4 }} />
            Tapez @ pour mentionner — les membres mentionnés recevront une notification
          </span>
        </div>
      </div>
    </Modal>

    <style jsx>{`
.info {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  background: var(--color-bg-hover);
  border-radius: var(--radius-lg);
  margin-bottom: 20px;
}

.infoRow {
  display: flex;
  align-items: center;
  gap: 16px;
}

.infoLabel {
  color: #888;
  font-size: 12px;
  min-width: 50px;
}

.infoValue {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-dark);
}

.infoBadge {
  display: inline-flex;
  padding: 2px 10px;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 600;
}

/* Dropzone */
.dropzone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 36px 24px;
  border: 2px dashed #B0B0B0;
  border-radius: var(--radius-xl);
  background: #FAFBFF;
  cursor: pointer;
  transition: all var(--transition-fast);
  margin-bottom: 16px;
}

.dropzone:hover,
.dropzoneActive {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}

.dropzoneIcon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-bg);
  border-radius: 14px;
  color: var(--color-primary);
}

.dropzoneText {
  text-align: center;
}

.dropzoneTitle {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-dark);
}

.dropzoneTitle span {
  color: var(--color-primary);
  font-weight: 600;
}

.dropzoneSub {
  font-size: 12px;
  color: #888;
  margin-top: 3px;
}

/* Upload list */
.uploadList {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 8px;
}

.uploadItem {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: white;
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-lg);
}

.uploadIcon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  font-size: 9px;
  font-weight: 800;
  color: white;
  flex-shrink: 0;
}

.uploadInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.uploadHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.uploadName {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-dark);
}

.uploadPercent {
  font-size: 11px;
  font-weight: 600;
  color: var(--color-primary);
}

.uploadBar {
  width: 100%;
  height: 3px;
  background: #E7E7E7;
  border-radius: 2px;
  overflow: hidden;
}

.uploadBarFill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.3s ease;
}

.uploadSize {
  font-size: 10px;
  color: #888;
}

.uploadRemove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-sm);
  color: #888;
  flex-shrink: 0;
  transition: all var(--transition-fast);
}

.uploadRemove:hover {
  background: var(--color-error-bg);
  color: var(--color-error);
}
      `}</style>
    </>
  );
}