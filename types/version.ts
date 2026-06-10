export interface FileVersion {
  id: string;
  versionNumber: number;
  fileName: string;
  fileSize: number;
  uploadedBy: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  comment: string;
  status: "draft" | "in_review" | "approved" | "rejected" | "obsolete";
  downloadUrl: string;
}

export interface Revision {
  id: string;
  revisionNumber: number;
  title: string;
  description: string;
  author: { id: string; name: string; avatar?: string };
  createdAt: string;
  filesChanged: number;
  filesAdded: number;
  filesRemoved: number;
  phase: string;
  status: "published" | "draft" | "closed";
}

export interface ValidationRequest {
  id: string;
  title: string;
  description: string;
  requestedBy: { id: string; name: string; avatar?: string };
  reviewers: {
    id: string;
    name: string;
    avatar?: string;
    status: "pending" | "approved" | "rejected";
    comment?: string;
  }[];
  files: { id: string; name: string; version: number }[];
  status: "pending" | "approved" | "rejected" | "cancelled";
  createdAt: string;
  phase: string;
}