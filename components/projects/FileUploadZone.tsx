"use client";

import { useState, useCallback, useRef } from "react";
import { Upload, X } from "lucide-react";
import {
  formatFileSize,
  getFileExtension,
  getFileTypeLabel,
  getFileIconColor,
} from "@/types/fileUtil";

interface UploadingFile {
  id: string;
  file: File;
  progress: number;
  status: "uploading" | "complete" | "error";
}

interface FileUploadZoneProps {
  onFilesSelected: (files: File[], comment: string) => void;
  maxSize?: number; // in bytes
}

export default function FileUploadZone({
  onFilesSelected,
  maxSize = 5 * 1024 * 1024 * 1024, // 5GB
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const [comment, setComment] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = (files: File[]) => {
    const newUploads: UploadingFile[] = files.map((file) => ({
      id: Math.random().toString(36).slice(2),
      file,
      progress: 0,
      status: "uploading" as const,
    }));

    setUploadingFiles((prev) => [...prev, ...newUploads]);

    // Simulate upload progress
    newUploads.forEach((upload) => {
      simulateUpload(upload.id);
    });
  };

  const simulateUpload = (fileId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setUploadingFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, progress: 100, status: "complete" } : f
          )
        );
      } else {
        setUploadingFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, progress: Math.min(progress, 99) } : f
          )
        );
      }
    }, 200);
  };

  const removeFile = (fileId: string) => {
    setUploadingFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  return (
    <>
    <div className={"wrapper"}>
      {/* Dropzone */}
      <div
        className={`dropzone ${isDragging ? "dropzoneActive" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          style={{ display: "none" }}
          onChange={handleFileInput}
        />
        <div className={'dropzoneIcon'}>
          <Upload size={28} />
        </div>
        <div className={"dropzoneText"}>
          <p className={"dropzoneTitle"}>
            Glissez vos fichiers ici ou{" "}
            <span>parcourir</span>
          </p>
          <p className={"dropzoneSubtitle"}>
            DWG, DXF, PDF, IFC, RVT, images... • Max {formatFileSize(maxSize)}
          </p>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadingFiles.length > 0 && (
        <div className={"uploadList"}>
          {uploadingFiles.map((upload) => {
            const ext = getFileExtension(upload.file.name);
            const typeLabel = getFileTypeLabel(ext);
            const iconColor = getFileIconColor(ext);

            return (
              <div key={upload.id} className={"uploadItem"}>
                <div
                  className={"uploadFileIcon"}
                  style={{ backgroundColor: iconColor }}
                >
                  {typeLabel}
                </div>

                <div className={"uploadInfo"}>
                  <span className={"uploadFileName"}>
                    {upload.file.name}
                  </span>
                  <div className={"uploadMeta"}>
                    <span className={"uploadSize"}>
                      {formatFileSize(upload.file.size)}
                    </span>
                    <span className={"uploadPercent"}>
                      {Math.round(upload.progress)}%
                    </span>
                  </div>
                  <div className={"uploadBar"}>
                    <div
                      className={"uploadBarFill"}
                      style={{ width: `${upload.progress}%` }}
                    />
                  </div>
                </div>

                <button
                  className={"uploadCancel"}
                  onClick={() => removeFile(upload.id)}
                >
                  <X size={16} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Comment */}
      <div className={"commentSection"}>
        <label className={"commentLabel"}>
          Message de révision (optionnel)
        </label>
        <textarea
          className={"commentInput"}
          placeholder="Décrivez les modifications apportées..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .dropzone {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          padding: 48px 32px;
          border: 2px dashed #B0B0B0;
          border-radius: 12px;
          background: #FAFBFF;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .dropzone:hover,
        .dropzoneActive {
          border-color: var(--color-primary);
          background: var(--color-primary-bg);
        }

        .dropzoneIcon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-primary-bg);
          border-radius: 16px;
          color: var(--color-primary);
        }

        .dropzoneText {
          text-align: center;
        }

        .dropzoneTitle {
          color: #191C1E;
          font-size: 16px;
          font-family: var(--font-lexend);
          font-weight: 500;
        }

        .dropzoneTitle span {
          color: var(--color-primary);
          font-weight: 600;
          cursor: pointer;
        }

        .dropzoneSubtitle {
          color: #888888;
          font-size: 13px;
          font-family: var(--font-lexend);
          font-weight: 400;
          margin-top: 4px;
        }

        /* Upload Progress */
        .uploadList {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .uploadItem {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: #FFFFFF;
          border: 1px solid #E7E7E7;
          border-radius: 8px;
        }

        .uploadFileIcon {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          font-size: 10px;
          font-weight: 800;
          color: #FFFFFF;
          flex-shrink: 0;
        }

        .uploadInfo {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .uploadFileName {
          color: #191C1E;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 500;
        }

        .uploadMeta {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .uploadSize {
          color: #888888;
          font-size: 12px;
          font-family: var(--font-lexend);
        }

        .uploadPercent {
          color: var(--color-primary);
          font-size: 12px;
          font-family: var(--font-lexend);
          font-weight: 600;
        }

        .uploadBar {
          width: 100%;
          height: 4px;
          background: #E7E7E7;
          border-radius: 2px;
          overflow: hidden;
        }

        .uploadBarFill {
          height: 100%;
          background: var(--color-primary);
          border-radius: 2px;
          transition: width 0.3s ease;
        }

        .uploadCancel {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 6px;
          color: #888888;
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        .uploadCancel:hover {
          background: #FBDBDE;
          color: var(--color-error);
        }

        /* Revision Comment */
        .commentSection {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .commentLabel {
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 500;
        }

        .commentInput {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #B0B0B0;
          border-radius: 8px;
          font-size: 14px;
          font-family: var(--font-lexend);
          color: #191C1E;
          resize: vertical;
          min-height: 80px;
          transition: border-color var(--transition-fast);
        }

        .commentInput:focus {
          outline: none;
          border-color: var(--color-primary);
        }

        .commentInput::placeholder {
          color: #B0B0B0;
        }
      `}</style>
    </>
  );
}