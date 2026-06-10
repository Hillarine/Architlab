import { ProjectPhase } from "@/types/project";

export const PHASE_COLORS: Record<ProjectPhase, { bg: string; text: string }> = {
  concept: { bg: "#D5E4F7", text: "#0E1D2A" },
  design: { bg: "#FFDCC3", text: "#2F1500" },
  review: { bg: "#E0E3E5", text: "#424750" },
  execution: { bg: "#D1FAE5", text: "#064E3B" },
  delivery: { bg: "#FCE7F3", text: "#831843" },
};

export const PHASE_LABELS: Record<ProjectPhase, string> = {
  concept: "Concept",
  design: "Design",
  review: "Review",
  execution: "Exécution",
  delivery: "Livraison",
};

export const STATUS_COLORS: Record<string, string> = {
  active: "#10B981",
  paused: "#F59E0B",
  completed: "#3B82F6",
  archived: "#9CA3AF",
};

export const SIDEBAR_ITEMS = {
  personal: {
    general: [
      { id: "dashboard", label: "Dashboard", icon: "home" },
      { id: "projects", label: "Projet", count: 441, icon: "folder" },
      { id: "statistics", label: "Statistiques", icon: "stats" },
    ],
    tools: [
      { id: "settings", label: "Compte & Paramètres", icon: "settings" },
      { id: "help", label: "Aide", icon: "help" },
    ],
  },
  organization: {
    general: [
      { id: "dashboard", label: "Dashboard", icon: "home" },
      { id: "projects", label: "Projets", count: 441, icon: "folder" },
      { id: "members", label: "Membres", icon: "users" },
      { id: "teams", label: "Équipes", icon: "team" },
      { id: "statistics", label: "Statistiques", icon: "stats" },
    ],
    tools: [
      { id: "admin", label: "Administration", icon: "settings" },
      { id: "help", label: "Aide", icon: "help" },
    ],
  },
};

export const BTP_PHASES = [
  { id: "ESQ", label: "Esquisse", color: "#E8D5F5" },
  { id: "APS", label: "Avant-Projet Sommaire", color: "#D5E4F7" },
  { id: "APD", label: "Avant-Projet Définitif", color: "#D1FAE5" },
  { id: "PRO", label: "Projet", color: "#FFDCC3" },
  { id: "EXE", label: "Exécution", color: "#FEF3C7" },
  { id: "DET", label: "Direction Travaux", color: "#FCE7F3" },
  { id: "AOR", label: "Réception", color: "#E0E3E5" },
];

export const VISIBILITY_OPTIONS = [
  { id: "private", label: "PRIVÉ", bgColor: "rgba(0,54,107,0.9)", textColor: "#FFFFFF" },
  { id: "internal", label: "INTERNE", bgColor: "rgba(245,158,11,0.9)", textColor: "#FFFFFF" },
  { id: "public", label: "PUBLIC", bgColor: "rgba(224,227,229,0.9)", textColor: "#191C1E" },
];

export const allDisciplines = [
  'Architecture',
  'Structural',
  'HVAC',
  'MEP',
  'Geotechnical',
  'Sustainable Design',
  'Bridge Design',
  'Transportation',
  'Heritage Conservation',
];

export const allPhases = ['concept', 'design', 'construction'] as const;

export const allTags = [
  'Sustainable',
  'Urban Design',
  'BIM',
  'Residential',
  'Steel',
  'Retrofit',
  'Infrastructure',
  'Net-Zero',
  'UHPC',
  'Heritage',
];