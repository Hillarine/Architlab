"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FolderOpen, GitBranch, CheckCircle, Settings,
  Users, Calendar, FileText, Lock,
} from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Tabs from "@/components/ui/Tabs";
import Badge from "@/components/ui/Badge";
import FileExplorer from "./FileExplorer";
import CommentThread from "./CommentThread";
import MembersPanel from "./MembersPanel";
import SettingsPanel from "./SettingsPanel";
import RevisionModal from "./RevisionModal";
import { ProjectFile, FileComment } from "@/types/file";
import { Revision } from "@/types/version";
import { ProjectMember } from "@/types/member";
import RevisionTimeline from "./RevisionTimeline";
import FileVersionHistory from "./FileVersionHistory";

// Mock Data
const mockFiles: ProjectFile[] = [
  { id: "1", name: "Plan_RDC_v3.dwg", type: "dwg", extension: "dwg", size: 15400000, status: "approved", currentVersion: 3, totalVersions: 3, uploadedBy: { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/24?img=1" }, lastModified: "il y a 2h", folder: "Plans" },
  { id: "2", name: "Coupe_AA.pdf", type: "pdf", extension: "pdf", size: 4200000, status: "in_review", currentVersion: 2, totalVersions: 5, uploadedBy: { id: "2", name: "Sophie L.", avatar: "https://i.pravatar.cc/24?img=2" }, lastModified: "Hier", folder: "Coupes" },
  { id: "3", name: "Facade_Nord.png", type: "png", extension: "png", size: 8900000, status: "draft", currentVersion: 1, totalVersions: 1, uploadedBy: { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/24?img=1" }, lastModified: "3 jours", folder: "Façades" },
  { id: "4", name: "CCTP_Gros_Oeuvre.docx", type: "docx", extension: "docx", size: 2100000, status: "approved", currentVersion: 4, totalVersions: 4, uploadedBy: { id: "3", name: "Julie P.", avatar: "https://i.pravatar.cc/24?img=3" }, lastModified: "1 semaine", folder: "CCTP" },
  { id: "5", name: "Maquette_BIM.ifc", type: "ifc", extension: "ifc", size: 125000000, status: "in_review", currentVersion: 2, totalVersions: 2, uploadedBy: { id: "2", name: "Sophie L.", avatar: "https://i.pravatar.cc/24?img=2" }, lastModified: "il y a 5h", folder: "Plans" },
];

const mockRevisions: Revision[] = [
  { id: "1", revisionNumber: 12, title: "Mise à jour plans RDC", description: "Intégration retours MOA sur cloisons et PMR.", author: { id: "1", name: "Marc Antoine", avatar: "https://i.pravatar.cc/28?img=1" }, createdAt: "il y a 2h", filesChanged: 3, filesAdded: 1, filesRemoved: 0, phase: "PRO", status: "published" },
  { id: "2", revisionNumber: 11, title: "Ajout coupes longitudinales", description: "Nouvelles coupes AA et BB.", author: { id: "2", name: "Sophie Lemaire", avatar: "https://i.pravatar.cc/28?img=2" }, createdAt: "Hier", filesChanged: 0, filesAdded: 2, filesRemoved: 0, phase: "PRO", status: "published" },
  { id: "3", revisionNumber: 10, title: "Correction structure R+2", description: "Modification poteaux/poutres suite BET structure.", author: { id: "1", name: "Marc Antoine", avatar: "https://i.pravatar.cc/28?img=1" }, createdAt: "3 jours", filesChanged: 5, filesAdded: 0, filesRemoved: 1, phase: "PRO", status: "published" },
  { id: "4", revisionNumber: 9, title: "Passage APD → PRO", description: "Validation complète phase APD. Transition PRO.", author: { id: "1", name: "Marc Antoine", avatar: "https://i.pravatar.cc/28?img=1" }, createdAt: "1 semaine", filesChanged: 12, filesAdded: 8, filesRemoved: 2, phase: "APD → PRO", status: "closed" },
];

const mockMembers: ProjectMember[] = [
  { id: "1", name: "Marcus Sterling", email: "m.sterling@architlab.pro", avatar: "https://i.pravatar.cc/48?img=11", role: "system_admin", category: "admins" },
  { id: "2", name: "Elena Rodriguez", email: "e.rodriguez@architlab.pro", avatar: "https://i.pravatar.cc/48?img=12", role: "project_owner", category: "admins" },
  { id: "3", name: "Julian Rossi", email: "j.rossi@studio-j.com", avatar: "https://i.pravatar.cc/48?img=13", role: "lead_designer", category: "architects" },
  { id: "4", name: "Sarah Connor", email: "s.connor@arch-vision.com", avatar: "https://i.pravatar.cc/48?img=14", role: "senior_architect", category: "architects" },
  { id: "5", name: "Skyline Management Ltd.", email: "contact@skylinemgmt.com", role: "viewer", category: "clients" },
];

const projectMembers = mockMembers.map((m) => ({
  id: m.id,
  name: m.name,
  avatar: m.avatar,
}));

export default function ProjectDetailContent({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("files");
  const [currentFolder, setCurrentFolder] = useState("");
  const [revisionModalOpen, setRevisionModalOpen] = useState(false);

  const tabs = [
    { id: "files", label: "Fichiers", icon: <FolderOpen size={15} />, count: mockFiles.length },
    { id: "versions", label: "Révisions", icon: <GitBranch size={15} />, count: mockRevisions.length },
    { id: "members", label: "Membres", icon: <Users size={15} />, count: mockMembers.length },
    { id: "settings", label: "Paramètres", icon: <Settings size={15} /> },
  ];

  return (
    <>
    <div className={'wrapper'}>
      <Breadcrumb
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Projets", href: "/projects" },
          { label: "Résidence Horizon - Bloc A" },
        ]}
        onNavigate={(href) => router.push(href)}
      />

      {/* Header */}
      <div className={'projectHeader'}>
        <div className={'projectInfo'}>
          <div className={'titleRow'}>
            <h1 className={'projectName'}>Résidence Horizon - Bloc A</h1>
            <Badge label="PHASE PRO" bgColor="#D5E4F7" textColor="#00366B" />
            <Badge label="PRIVÉ" bgColor="rgba(0,54,107,0.9)" textColor="#FFF" />
          </div>
          <p className={'projectDesc'}>
            Construction d&apos;un ensemble résidentiel de 45 logements avec parking souterrain.
          </p>
          <div className={'meta'}>
            <span className={'metaItem'}><Users size={13} color="#B0B0B0" /> 14 membres</span>
            <span className={'metaItem'}><FileText size={13} color="#B0B0B0" /> 124 fichiers</span>
            <span className={'metaItem'}><GitBranch size={13} color="#B0B0B0" /> 12 révisions</span>
            <span className={'metaItem'}><Calendar size={13} color="#B0B0B0" /> Modifié il y a 2h</span>
          </div>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <div className={'tabContent'}>
        {activeTab === "files" && (
          <FileExplorer
            files={mockFiles}
            currentFolder={currentFolder}
            members={projectMembers}
            onUpload={() => setRevisionModalOpen(true)}
            onFolderClick={setCurrentFolder}
          />
        )}

        {activeTab === "versions" && (
          <RevisionTimeline
            revisions={mockRevisions}
            onNewRevision={() => setRevisionModalOpen(true)}
            onCloseRevision={(id) => console.log("Close:", id)}
            onDownload={(id) => console.log("Download:", id)}
            onRestore={(id) => console.log("Restore:", id)}
            isOwner={true}
          />
        )}

        {activeTab === "members" && (
          <MembersPanel
            members={mockMembers}
            onInvite={() => console.log("Invite")}
            onRemove={(id) => console.log("Remove:", id)}
          />
        )}

        {activeTab === "settings" && <SettingsPanel />}
      </div>

      {/* Revision Modal (équivalent commit) */}
      <RevisionModal
        isOpen={revisionModalOpen}
        onClose={() => setRevisionModalOpen(false)}
        projectName="Résidence Horizon - Bloc A"
        currentPhase="PRO"
        members={projectMembers}
      />
    </div>

        <style jsx>{`
        .wrapper { display: flex; flex-direction: column; gap: 20px; }

        .projectHeader {
          display: flex; align-items: flex-start; justify-content: space-between;
          padding: 22px; background: white;
          border-radius: var(--radius-xl); border: 1px solid var(--color-border-light);
        }

        .projectInfo { display: flex; flex-direction: column; gap: 6px; }

        .titleRow { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

        .projectName {
          color: var(--color-primary-deep); font-size: 24px; font-weight: 700;
        }

        .projectDesc {
          color: var(--color-text-body); font-size: 13px; line-height: 1.5;
          max-width: 600px;
        }

        .meta { display: flex; align-items: center; gap: 18px; margin-top: 2px; }

        .metaItem {
          display: flex; align-items: center; gap: 5px;
          color: #888; font-size: 12px;
        }

        .tabContent {
          padding: 22px; background: white;
          border-radius: var(--radius-xl); border: 1px solid var(--color-border-light);
          min-height: 400px;
        }
      `}</style>
    </>
  );
}