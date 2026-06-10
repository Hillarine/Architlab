export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatar?: string;
  role: "personal" | "organization";
  organizationName?: string;
}

export interface DashboardStats {
  activeProjects: number;
  uploadedFiles: number;
  storageUsed: number;
  storageTotal: number;
  collaborators: number;
}

export interface Collaborator {
  id: string;
  name: string;
  avatar: string;
}

export interface StatCardData {
  label: string;
  value: string | number;
  icon: string;
  type: "number" | "storage" | "collaborators";
  storageUsed?: number;
  storageTotal?: number;
  storagePercentage?: number;
  collaboratorsList?: Collaborator[];
}