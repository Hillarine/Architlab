export type FileStatus = "draft" | "in_review" | "approved" | "rejected" | "obsolete";

export type FileType =
  | "dwg" | "dxf" | "rvt" | "ifc" | "skp"  // CAO/BIM
  | "pdf" | "docx" | "xlsx"                   // Documents
  | "jpg" | "png" | "svg"                     // Images
  | "zip" | "rar"                              // Archives
  | "other";

export interface ProjectFile {
  id: string;
  name: string;
  type: FileType;
  extension: string;
  size: number;
  status: FileStatus;
  currentVersion: number;
  totalVersions: number;
  uploadedBy: { id: string; name: string; avatar?: string };
  lastModified: string;
  folder: string;
}

export interface FileVersion {
  id: string;
  versionNumber: number;
  fileName: string;
  fileSize: number;
  uploadedBy: { id: string; name: string; avatar?: string };
  createdAt: string;
  comment: string;
  status: FileStatus;
}

export interface FileComment {
  id: string;
  author: { id: string; name: string; avatar?: string };
  content: string;
  mentions: string[];
  createdAt: string;
  replies: FileComment[];
}


export interface FileFolder {
  id: string;
  name: string;
  filesCount: number;
  icon: string;
}

export const DEFAULT_FOLDERS: FileFolder[] = [
  { id: "plans", name: "Plans", filesCount: 0, icon: "map" },
  { id: "coupes", name: "Coupes", filesCount: 0, icon: "scissors" },
  { id: "facades", name: "Façades", filesCount: 0, icon: "building" },
  { id: "details", name: "Détails", filesCount: 0, icon: "zoomIn" },
  { id: "calculs", name: "Notes de calcul", filesCount: 0, icon: "calculator" },
  { id: "cctp", name: "CCTP", filesCount: 0, icon: "fileText" },
  { id: "devis", name: "Devis", filesCount: 0, icon: "receipt" },
  { id: "admin", name: "Administratif", filesCount: 0, icon: "folder" },
];