export type MemberRole = "system_admin" | "project_owner" | "lead_designer" | "senior_architect" | "editor" | "viewer";

export interface ProjectMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: MemberRole;
  category: "admins" | "architects" | "clients" | "engineers";
}

export const ROLE_CONFIG: Record<MemberRole, { label: string; bg: string; text: string }> = {
  system_admin: { label: "SYSTEM ADMINISTRATOR", bg: "#D5E3FF", text: "#001B3C" },
  project_owner: { label: "PROJECT OWNER", bg: "#D5E3FF", text: "#001B3C" },
  lead_designer: { label: "LEAD DESIGNER", bg: "#D5E4F7", text: "#586676" },
  senior_architect: { label: "SENIOR ARCHITECT", bg: "#D5E4F7", text: "#586676" },
  editor: { label: "EDITOR", bg: "#D1FAE5", text: "#064E3B" },
  viewer: { label: "VIEWER", bg: "#FFDCC3", text: "#2F1500" },
};